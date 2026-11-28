import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Icon } from "./Sprite";

// The app's own address on the App Store (the listing is named "Christians in Politics").
export const APP_STORE_URL = "https://apps.apple.com/au/app/christians-in-politics/id6794986936";
// The member network's web app. Android users go here until the Play Store app is live.
export const PORTAL_URL = "https://network.christiansinpolitics.com/";
export const CONTACT_EMAIL = "contact@christiansinpolitics.com";

// Christians in Politics Australia Ltd's entry on the ACNC Charity Register.
export const ACNC_REGISTER_URL = "https://www.acnc.gov.au/charity/charities?search=93697747630";

// CiP's vision, mission and values, in the words agreed in November 2026. Pages quote these rather than
// rewording them, so the site says one thing everywhere.
export const VISION =
  "To see a society blessed by the overflow of Christ’s love as Christians are present in public life.";
export const MISSION =
  "To encourage Christians to engage relationally in the political process, loving their neighbours through faithful presence in public life.";
export const TAGLINE = MISSION;

export const VALUES = [
  {
    icon: "light",
    name: "Faithful, Not Fearful",
    text: "We are not driven by anxiety about cultural change or political outcomes, but by confidence in the reign of Christ.",
  },
  {
    icon: "chat",
    name: "Celebrating Disagreement",
    text: "United in key Christian principles and uncompromising on truth, we celebrate differences in policy and party as those principles are worked out in practice.",
  },
  {
    icon: "users",
    name: "Relational",
    text: "We prioritise presence and relationships, because real change happens through people and decisions are made by those who turn up.",
  },
] as const;

// The support CiP offers a member who wants to take a next step. The same five, in the same words, as in the
// CiP Network apps, where a request is actually made.
export const SUPPORT_PATHWAYS = [
  {
    icon: "flag",
    title: "Pick a political party",
    text: "We’ll help you explore the major parties, understand how each one works, and discern which best fits your convictions.",
  },
  {
    icon: "pin",
    title: "Connect to a local branch",
    text: "Be introduced to members of a party branch near you, so you can go to a meeting and see how it works.",
  },
  {
    icon: "brief",
    title: "Work or volunteer in politics",
    text: "Interested in working for a politician or a Christian political group, or in giving your time as a volunteer? Tell us what you’re looking for and we’ll point you to people and openings.",
  },
  {
    icon: "users",
    title: "Stand for local council",
    text: "We’ll connect you with someone who has run for council, and walk you through the steps, timing and costs involved.",
  },
  {
    icon: "star",
    title: "Explore pre-selection",
    text: "If you’re considering pre-selection at state or federal level, our team can talk you through what’s involved and connect you with someone who’s done it.",
  },
] as const;

export function AppStoreBadge({ onDark = false }: { onDark?: boolean }) {
  return (
    <a className={onDark ? "store on-dark" : "store"} href={APP_STORE_URL} rel="noopener">
      <Icon name="apple" />
      <span>
        <small>Download on the</small>App Store
      </span>
    </a>
  );
}

// "Get the app" opens the App Store. An Android phone goes to the app section of the home page instead,
// which points to the web app. The first render is always the App Store link, so the prerendered page matches.
function useGetAppHref() {
  const [href, setHref] = useState(APP_STORE_URL);
  useEffect(() => {
    if (/Android/i.test(navigator.userAgent)) setHref("/#app");
  }, []);
  return href;
}

export function AndroidNote({ className }: { className?: string }) {
  return (
    <p className={className}>
      On Android?{" "}
      <a href={PORTAL_URL} target="_blank" rel="noopener">
        Use the CiP Network web app.
      </a>
    </p>
  );
}

function NavItems() {
  return (
    <>
      <NavLink to="/get-involved">Get involved</NavLink>
      <NavLink to="/events">Events</NavLink>
      <a href="/#host">Host an event</a>
      <NavLink to="/resources">Resources</NavLink>
      <NavLink to="/about">About</NavLink>
    </>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const location = useLocation();
  const getAppHref = useGetAppHref();

  // Close the mobile menu whenever the page or section changes.
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const hadFocus = menu.current?.contains(document.activeElement);
      setOpen(false);
      if (hadFocus) button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="cip site-head">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="header site-head-inner">
        <div className="wrap">
          <Link className="logo" to="/" aria-label="Christians in Politics home">
            <img src="/img/logo.png" alt="Christians in Politics" width={118} height={52} />
          </Link>
          <nav className="nav" aria-label="Main">
            <NavItems />
          </nav>
          <div className="head-actions">
            <a className="btn btn-outline" href={PORTAL_URL} target="_blank" rel="noopener">
              <Icon name="user" />
              Log in
            </a>
            <a className="btn btn-primary" href={getAppHref} rel="noopener">
              Get the app
            </a>
          </div>
          <button
            ref={button}
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name="menu" width={26} height={26} />
          </button>
        </div>
        <nav
          ref={menu}
          className={open ? "mobile-nav open" : "mobile-nav"}
          id="mobile-nav"
          aria-label="Mobile"
          onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        >
          <NavItems />
          <a href={getAppHref} rel="noopener">Get the app</a>
        </nav>
      </header>
    </div>
  );
}

export function SiteFooter() {
  return (
    <div className="cip">
      <footer>
        <div className="wrap foot-top">
          <div className="foot-about">
            <img className="flogo" src="/img/logo.png" alt="Christians in Politics" width={118} height={52} />
            <p>{TAGLINE}</p>
          </div>
          <div>
            <h2>Get involved</h2>
            <ul>
              <li><Link to="/get-involved">Pick the support you need</Link></li>
              <li><Link to="/join">Join a party</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><a href="/#host">Host an event</a></li>
              <li><a href="/#app">The app</a></li>
            </ul>
          </div>
          <div>
            <h2>About CiP</h2>
            <ul>
              <li><Link to="/about">Vision, mission and values</Link></li>
              <li><Link to="/resources">Resources</Link></li>
              <li><Link to="/contact">Contact us</Link></li>
              <li><a href={PORTAL_URL} target="_blank" rel="noopener">Log in</a></li>
            </ul>
          </div>
          <div className="foot-app">
            <h2>Get the app</h2>
            <AppStoreBadge onDark />
            <AndroidNote />
            <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
          </div>
        </div>
        <div className="wrap foot-bottom">
          <div className="charity">
            <a className="tick" href={ACNC_REGISTER_URL} target="_blank" rel="noopener">
              <img
                src="/img/acnc-registered-charity-tick.png"
                alt="Registered Charity: view Christians in Politics Australia on the ACNC Charity Register"
                width={88}
                height={88}
              />
            </a>
            <p>
              <b>Christians in Politics Australia Ltd · ABN 93 697 747 630</b>
              <span>
                A registered charity with the Australian Charities and Not-for-profits Commission.{" "}
                <a href={ACNC_REGISTER_URL} target="_blank" rel="noopener">View us on the ACNC Charity Register</a>
              </span>
              <span>© {new Date().getFullYear()} Christians in Politics Australia Ltd</span>
            </p>
          </div>
          <nav aria-label="Legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/child-safety">Child safety</Link>
            <Link to="/support">App help</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
