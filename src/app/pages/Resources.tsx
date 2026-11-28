import { useState } from "react";
import { Link } from "react-router";
import { Icon } from "../components/cip/Sprite";

// Every guide here is published by the Parliamentary Education Office (PEO) at Parliament House, an
// impartial public service. We link to the originals and do not copy them: the PEO's material is licensed
// CC BY-NC-ND 4.0, which allows sharing unchanged with credit but not adapting. The titles and one-line
// descriptions below are CiP's own words. Each address was checked on 28 Nov 2026.
const PEO = "https://peo.gov.au";
const U = `${PEO}/understand-our-parliament`;

type Topic = "start" | "works" | "people" | "say";

type Guide = { topic: Topic; href: string; title: string; summary: string; kind?: string };

const TOPICS: { key: Topic; label: string; intro: string }[] = [
  { key: "start", label: "Start here", intro: "New to all this? Begin with the big picture." },
  { key: "works", label: "How Parliament works", intro: "The Constitution, the three levels of government and how a law is made." },
  { key: "people", label: "People and parties", intro: "Who does what in Parliament, and where political parties fit." },
  { key: "say", label: "Having your say", intro: "Elections, voting and the ways any Australian can take part between them." },
];

const GUIDES: Guide[] = [
  { topic: "start", href: `${U}/introducing-our-parliament`, title: "An introduction to our Parliament", summary: "The best first read: what the Australian Parliament is and what it does." },
  { topic: "start", href: `${U}/how-parliament-works/three-levels-of-government`, title: "Three levels of government", summary: "Who looks after what: federal, state and territory, and local councils." },
  { topic: "start", href: `${U}/your-questions-on-notice`, title: "Your questions on notice", summary: "Short answers to questions people have actually asked about Parliament.", kind: "Q&A" },
  { topic: "start", href: `${U}/history-of-parliament/history-milestones/australian-parliament-history-timeline`, title: "A timeline of Australia’s Parliament", summary: "How our democracy came to be, from Federation to today.", kind: "Timeline" },

  { topic: "works", href: `${U}/how-parliament-works/system-of-government`, title: "Our system of government", summary: "Representative democracy, the separation of powers and responsible government." },
  { topic: "works", href: `${U}/how-parliament-works/the-australian-constitution`, title: "The Australian Constitution", summary: "The rule book for how Australia is governed, and how it can be changed." },
  { topic: "works", href: `${U}/how-parliament-works/bills-and-laws/making-a-law`, title: "Making a law", summary: "How an idea becomes a bill, and a bill becomes a law." },
  { topic: "works", href: `${U}/how-parliament-works/bills-and-laws/pass-the-bill`, title: "Pass the bill", summary: "Follow a bill through both houses of Parliament, step by step.", kind: "Interactive" },
  { topic: "works", href: `${U}/how-parliament-works/parliament-at-work`, title: "Parliament at work", summary: "What happens on a sitting day, in the chambers and in committees." },

  { topic: "people", href: `${U}/parliament-and-its-people/people-in-parliament/political-parties`, title: "Political parties", summary: "What a party is, what it does in Parliament and how its members work together." },
  { topic: "people", href: `${U}/parliament-and-its-people/people-in-parliament/how-to-form-a-political-party`, title: "How a political party is formed", summary: "What it takes to start and register a party in Australia." },
  { topic: "people", href: `${U}/parliament-and-its-people/house-of-representatives`, title: "The House of Representatives", summary: "The house where government is formed, and how its members represent their electorates." },
  { topic: "people", href: `${U}/parliament-and-its-people/senate`, title: "The Senate", summary: "The house of review, where each state has an equal voice." },
  { topic: "people", href: `${U}/parliament-and-its-people/government`, title: "Government", summary: "How a government is formed and what the Prime Minister and ministers do." },
  { topic: "people", href: `${U}/parliament-and-its-people/opposition`, title: "Opposition", summary: "The role of the opposition in questioning and testing the government." },
  { topic: "people", href: `${U}/parliament-and-its-people/crossbench`, title: "The crossbench", summary: "Minor parties and independents, and the part they play." },
  { topic: "people", href: `${U}/parliament-and-its-people/people-in-parliament/whos-who-in-the-current-parliament`, title: "Who’s who in the current Parliament", summary: "The people holding the main roles right now." },

  { topic: "say", href: `${U}/having-your-say/getting-involved/getting-involved-in-parliament`, title: "Getting involved in Parliament", summary: "Contacting your member or senator, committee inquiries and more ways to be heard." },
  { topic: "say", href: `${U}/having-your-say/getting-involved/petitions`, title: "Petitions", summary: "How to ask Parliament to act, and what happens to a petition once it is lodged." },
  { topic: "say", href: `${U}/having-your-say/elections-and-voting/federal-elections`, title: "Federal elections", summary: "How members and senators are chosen, and how often." },
  { topic: "say", href: `${U}/having-your-say/elections-and-voting/preferential-voting`, title: "Preferential voting", summary: "Why you number the boxes, and how your vote is counted." },
  { topic: "say", href: `${U}/having-your-say/elections-and-voting/referendums-and-plebiscites`, title: "Referendums and plebiscites", summary: "How Australians vote on changing the Constitution and on other national questions." },
];

const FILTERS: { key: Topic | "all"; label: string }[] = [{ key: "all", label: "All" }, ...TOPICS.map((t) => ({ key: t.key, label: t.label }))];

export default function Resources() {
  const [filter, setFilter] = useState<Topic | "all">("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const matches = (g: Guide) => (filter === "all" || g.topic === filter) && (!q || `${g.title} ${g.summary}`.toLowerCase().includes(q));
  const count = GUIDES.filter(matches).length;

  return (
    <div className="cip">
      <section className="page-hero">
        <div className="bg" style={{ backgroundImage: "url('/img/church.jpg')", backgroundPosition: "center 40%" }} />
        <div className="wrap">
          <h1>Resources</h1>
          <p className="sub">Clear, impartial guides to how Australia’s Parliament, parties and elections work, so you can take part with confidence.</p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 48 }}>
        <div className="wrap" style={{ display: "grid", gap: 24 }}>
          <div className="attrib">
            <span className="src-mark" aria-hidden="true">PEO</span>
            <p>
              <b>These guides are by the Parliamentary Education Office,</b> the impartial education service at Parliament House. Each card opens the original on peo.gov.au. CiP wrote only the short descriptions here.
            </p>
            <a className="btn btn-outline" href={PEO} target="_blank" rel="noopener">
              Visit peo.gov.au <Icon name="ext" />
            </a>
          </div>

          <div className="toolbar">
            <div className="chips" role="group" aria-label="Filter by topic">
              {FILTERS.map((f) => (
                <button key={f.key} className="chip-btn" type="button" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
                  {f.label}
                </button>
              ))}
            </div>
            <div className="toolbar-end">
              <label className="search" htmlFor="filter-search">
                <Icon name="search" />
                <input id="filter-search" type="search" placeholder="Search guides" aria-label="Search guides" value={query} onChange={(e) => setQuery(e.target.value)} />
              </label>
              <span className="count" aria-live="polite">
                {count} {count === 1 ? "guide" : "guides"}
              </span>
            </div>
          </div>

          {TOPICS.filter((t) => filter === "all" || filter === t.key).map((t) => {
            const shown = GUIDES.filter((g) => g.topic === t.key && matches(g));
            if (shown.length === 0) return null;
            return (
              <div key={t.key} style={{ display: "grid", gap: 18, marginTop: 12 }}>
                <div className="sec-head">
                  <h2 style={{ fontSize: 26 }}>{t.label}</h2>
                  <p style={{ fontSize: 17 }}>{t.intro}</p>
                </div>
                <div className="cards3">
                  {shown.map((g) => (
                    <a className="card res guide" key={g.href} href={g.href} target="_blank" rel="noopener">
                      <div className="top">
                        <span className="type">{g.kind ?? "Guide"}</span>
                        <span className="date">peo.gov.au</span>
                      </div>
                      <div className="body">
                        <h3>{g.title}</h3>
                        <p>{g.summary}</p>
                        <p className="source" style={{ minHeight: 0 }}>
                          <span>By the <b>Parliamentary Education Office</b> <Icon name="ext" /><span className="sr-only"> (opens peo.gov.au in a new tab)</span></span>
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
          {count === 0 && <p className="empty">No guides match that search. Try another word, or choose All.</p>}

          <p style={{ color: "var(--ink-soft)", fontSize: 14.5, borderTop: "1px solid var(--line)", paddingTop: 18 }}>
            Parliamentary Education Office material is published at peo.gov.au under a{" "}
            <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener" style={{ color: "var(--copper-dark)" }}>Creative Commons BY-NC-ND 4.0 licence</a>.
            CiP links to it and does not reproduce or change it. The PEO does not endorse CiP, and listing these guides is not an endorsement by the Australian Parliament.
          </p>
        </div>
      </section>

      <section className="band host">
        <div className="wrap">
          <div className="callout" style={{ gridTemplateColumns: "1fr auto" }}>
            <div>
              <b>Ready to do more than read?</b>
              <span>Pick the support you need, from choosing a party to working or volunteering in politics.</span>
            </div>
            <Link className="btn btn-ghost-light" to="/get-involved">Get involved</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
