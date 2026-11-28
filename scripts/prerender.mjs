// Post-build prerender step.
//
// Vite builds a client-only SPA whose raw HTML is an empty <div id="root">.
// This script boots the built site with `vite preview`, opens each route in a
// headless Chrome (via puppeteer-core + the system Chrome install), waits for
// React to render, injects per-route SEO metadata, and writes the fully
// rendered HTML back to dist/<route>/index.html.
//
// The client bundle still ships, so the app hydrates/re-renders normally in the
// browser — crawlers and social scrapers just now receive real content and a
// unique <title>/description per page instead of an empty shell.

import { preview } from 'vite'
import puppeteer from 'puppeteer-core'
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DIST = resolve(__dirname, '..', 'dist')
const ORIGIN = 'https://www.christiansinpolitics.com'

// Locate a Chrome/Chromium executable.
//
// Locally that's the system Chrome. On Vercel's Linux build container there is
// none, so we fall back to @sparticuz/chromium, a Chromium build packaged for
// serverless/Amazon Linux that unpacks itself to /tmp on first use.
//
// Set PRERENDER_NO_SYSTEM_CHROME=1 to skip the system paths — useful for testing
// the Vercel code path on a Mac that has Chrome installed.
async function findChrome() {
  if (!process.env.PRERENDER_NO_SYSTEM_CHROME) {
    const candidates = [
      process.env.PUPPETEER_EXECUTABLE_PATH,
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/usr/bin/google-chrome',
      '/usr/bin/google-chrome-stable',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser',
    ].filter(Boolean)
    const found = candidates.find((p) => existsSync(p))
    if (found) return { executablePath: found, args: ['--no-sandbox', '--disable-setuid-sandbox'] }
  }

  try {
    const { default: chromium } = await import('@sparticuz/chromium')
    const executablePath = await chromium.executablePath()
    if (executablePath && existsSync(executablePath)) {
      console.log('  · using @sparticuz/chromium (no system Chrome found)')
      return { executablePath, args: chromium.args }
    }
  } catch (err) {
    console.warn(`  · @sparticuz/chromium unavailable: ${err.message}`)
  }
  return null
}

// One entry per route. `title` and `description` are the SEO metadata baked into
// that page's static HTML. Edit these freely — this is the single source of
// truth for per-page titles/descriptions.
const ROUTES = [
  {
    path: '/',
    out: 'index.html',
    title: 'Christians in Politics Australia | Faith in Public Life',
    description:
      'Engaging relationally in public life: a non-partisan network encouraging Christians to love their neighbours through faithful presence. Pick the support you need, come to an event or get the Christians in Politics app.',
  },
  {
    path: '/get-involved',
    out: 'get-involved/index.html',
    title: 'Get Involved | Christians in Politics Australia',
    description:
      'Pick the support you need: choosing a party, meeting a local branch, working or volunteering in politics, standing for council or exploring pre-selection.',
  },
  // The same page at its earlier address, pointing search engines at the new one.
  {
    path: '/start-here',
    out: 'start-here/index.html',
    title: 'Get Involved | Christians in Politics Australia',
    description:
      'Pick the support you need: choosing a party, meeting a local branch, working or volunteering in politics, standing for council or exploring pre-selection.',
    canonicalPath: '/get-involved',
  },
  {
    path: '/join',
    out: 'join/index.html',
    title: 'Join a Political Party | Christians in Politics Australia',
    description:
      'A non-partisan guide for Christians on joining an Australian political party, with links to each party’s official membership page and youth wing.',
  },
  {
    path: '/events',
    out: 'events/index.html',
    title: 'Events | Christians in Politics Australia',
    description:
      'Talks, breakfasts and campus nights where Christians in public life meet, learn and encourage one another. Find upcoming events in the Christians in Politics app.',
  },
  {
    path: '/resources',
    out: 'resources/index.html',
    title: 'Resources | Christians in Politics Australia',
    description:
      'Clear, impartial guides to how Australia’s Parliament, parties and elections work, from the Parliamentary Education Office, gathered in one place.',
  },
  {
    path: '/about',
    out: 'about/index.html',
    title: 'About Us | Christians in Politics Australia',
    description:
      'Our vision is a society blessed by the overflow of Christ’s love as Christians are present in public life. Read the vision, mission and values of Christians in Politics.',
  },
  {
    path: '/contact',
    out: 'contact/index.html',
    title: 'Contact Us | Christians in Politics Australia',
    description:
      'Get in touch with Christians in Politics: ask a question or invite us to speak at your church. We would love to hear from you.',
  },
  {
    path: '/support',
    out: 'support/index.html',
    title: 'App Help | Christians in Politics Australia',
    description:
      'Help with the Christians in Politics app and member portal — signing in, confirmation emails, resetting your password, deleting your account, reporting content and privacy settings.',
  },
  {
    path: '/privacy',
    out: 'privacy/index.html',
    title: 'Privacy Policy | Christians in Politics Australia',
    description:
      'How Christians in Politics Australia collects, uses, stores and protects your personal information, including sensitive information such as party affiliation and church tradition.',
  },
  {
    path: '/terms',
    out: 'terms/index.html',
    title: 'Terms of Service | Christians in Politics Australia',
    description:
      'The terms on which you use the CiP Network — eligibility, account responsibilities, how we expect members to behave, content ownership and moderation.',
  },
  {
    path: '/child-safety',
    out: 'child-safety/index.html',
    title: 'Child Safety Standards | Christians in Politics Australia',
    description:
      'The CiP Network standards against child sexual abuse and exploitation: what is prohibited, how to report a concern, and what we do when we receive a report.',
  },
  // Any path the router doesn't recognise renders NotFound, so this writes the
  // 404 page Vercel serves (with a real 404 status) for unmatched URLs.
  {
    path: '/__not-found',
    out: '404.html',
    title: 'Page not found | Christians in Politics Australia',
    description: 'The page you were looking for could not be found.',
    noindex: true,
  },
  {
    path: '/donate',
    out: 'donate/index.html',
    title: 'Support Our Work | Christians in Politics Australia',
    description:
      'Support Christians in Politics. Your giving helps us run events, share resources and support Christians to be faithfully present in public life.',
  },
]

// Runs inside the page. Rewrites the SEO-relevant tags to this route's values
// so each prerendered file has a unique title/description/canonical.
function applyMeta({ title, description, canonical, noindex }) {
  document.title = title

  const set = (selector, attr, value) => {
    const el = document.head.querySelector(selector)
    if (el) el.setAttribute(attr, value)
  }

  if (noindex) set('meta[name="robots"]', 'content', 'noindex, follow')
  set('meta[name="description"]', 'content', description)
  set('meta[property="og:title"]', 'content', title)
  set('meta[property="og:description"]', 'content', description)
  set('meta[property="og:url"]', 'content', canonical)
  set('meta[name="twitter:title"]', 'content', title)
  set('meta[name="twitter:description"]', 'content', description)
  set('link[rel="canonical"]', 'href', canonical)
}

// Fallback used when no browser is available at all. Rewrites the SEO tags in
// the built index.html by string substitution and writes one file per route.
//
// This gets us unique titles/descriptions/canonicals without a browser — which
// is the part that actually matters for search. What it can't do is bake the
// rendered React content into the HTML, so crawlers that don't execute JS see
// an empty shell. Strictly worse than a real prerender, strictly better than
// nine pages sharing the homepage's title.
function rewriteMeta(html, { title, description, canonical, noindex }) {
  const esc = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

  let out = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`)

  const setMeta = (attr, name, value) => {
    // content after the identifying attribute…
    const after = new RegExp(`(<meta[^>]*\\b${attr}=["']${name}["'][^>]*\\bcontent=["'])[^"']*(["'])`, 'i')
    if (after.test(out)) {
      out = out.replace(after, `$1${esc(value)}$2`)
      return
    }
    // …or before it.
    const before = new RegExp(`(<meta[^>]*\\bcontent=["'])[^"']*(["'][^>]*\\b${attr}=["']${name}["'])`, 'i')
    if (before.test(out)) out = out.replace(before, `$1${esc(value)}$2`)
  }

  if (noindex) setMeta('name', 'robots', 'noindex, follow')
  setMeta('name', 'description', description)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  setMeta('property', 'og:url', canonical)
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', description)
  out = out.replace(
    /(<link[^>]*\brel=["']canonical["'][^>]*\bhref=["'])[^"']*(["'])/i,
    `$1${esc(canonical)}$2`
  )
  return out
}

async function metaOnlyFallback() {
  const shell = await readFile(resolve(DIST, 'index.html'), 'utf8')
  for (const route of ROUTES) {
    const canonical = route.path === '/' ? `${ORIGIN}/` : `${ORIGIN}${route.canonicalPath ?? route.path}`
    const html = rewriteMeta(shell, {
      title: route.title,
      description: route.description,
      canonical,
      noindex: route.noindex,
    })
    const outPath = resolve(DIST, route.out)
    await mkdir(dirname(outPath), { recursive: true })
    await writeFile(outPath, html, 'utf8')
    console.log(`  ~ meta-only  ${route.path.padEnd(14)} -> dist/${route.out}`)
  }
}

// vercel.json no longer has a catch-all rewrite — Vercel serves these files
// straight off the filesystem so unmatched URLs can return a real 404. That
// makes ROUTES load-bearing: a router path with no entry here would 404 in
// production. Fail the build rather than find out from a member.
async function assertRoutesCovered() {
  const routesFile = resolve(__dirname, '..', 'src', 'app', 'routes.tsx')
  if (!existsSync(routesFile)) return
  const src = await readFile(routesFile, 'utf8')

  const declared = new Set()
  for (const m of src.matchAll(/path:\s*"([^"]*)"/g)) {
    const p = m[1]
    if (p === '*' || p === '/') continue
    declared.add('/' + p.replace(/^\//, ''))
  }
  const covered = new Set(ROUTES.map((r) => r.path))
  const missing = [...declared].filter((p) => !covered.has(p))

  if (missing.length) {
    throw new Error(
      `Routes declared in routes.tsx but missing from prerender ROUTES: ${missing.join(', ')}\n` +
        `Without an entry they have no HTML file and will 404 in production.`
    )
  }
}

async function run() {
  await assertRoutesCovered()
  const CHROME = await findChrome()
  if (!CHROME) {
    console.warn('\n⚠  No Chrome/Chromium found — falling back to meta-only prerender.\n')
    await metaOnlyFallback()
    return
  }

  const server = await preview({
    preview: { port: 4183, strictPort: true },
    logLevel: 'warn',
  })
  const base = server.resolvedUrls?.local?.[0]?.replace(/\/$/, '') || 'http://localhost:4183'

  // Launching can fail even when the binary exists — e.g. @sparticuz/chromium
  // is a Linux x64 build, so it unpacks fine on a Mac and then dies with
  // ENOEXEC. Never let that fail the build: shipping the site with weaker SEO
  // beats not shipping it at all.
  let browser
  try {
    browser = await puppeteer.launch({
      executablePath: CHROME.executablePath,
      headless: true,
      args: CHROME.args,
    })
  } catch (err) {
    console.warn(`\n⚠  Chrome failed to launch (${err.code || err.message}) — falling back to meta-only.\n`)
    await server.httpServer.close()
    await metaOnlyFallback()
    return
  }

  try {
    for (const route of ROUTES) {
      const page = await browser.newPage()
      const url = base + route.path
      await page.goto(url, { waitUntil: 'load', timeout: 30000 })
      // Wait for React to mount real content into #root, then let it settle.
      await page.waitForSelector('#root > *', { timeout: 15000 })
      await new Promise((r) => setTimeout(r, 500))

      const canonical = route.path === '/' ? `${ORIGIN}/` : `${ORIGIN}${route.canonicalPath ?? route.path}`
      await page.evaluate(applyMeta, {
        title: route.title,
        description: route.description,
        canonical,
        noindex: route.noindex,
      })

      const html = '<!DOCTYPE html>\n' + (await page.evaluate(() => document.documentElement.outerHTML))
      const outPath = resolve(DIST, route.out)
      await mkdir(dirname(outPath), { recursive: true })
      await writeFile(outPath, html, 'utf8')
      console.log(`  ✓ prerendered ${route.path.padEnd(14)} -> dist/${route.out}`)
      await page.close()
    }
  } finally {
    await browser.close()
    await server.httpServer.close()
  }
}

run().catch((err) => {
  console.error('\nPrerender failed:', err)
  process.exit(1)
})
