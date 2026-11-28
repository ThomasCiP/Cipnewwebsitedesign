import { Link } from "react-router";
import { Icon } from "../components/cip/Sprite";
import { AndroidNote, AppStoreBadge, PORTAL_URL, SUPPORT_PATHWAYS } from "../components/cip/site";

// "Get involved": where someone is starting from, and the support CiP offers for a next step.
const STARTING_POINTS = [
  {
    icon: "book",
    title: "I’m new to all this",
    text: "Start with how Parliament, parties and elections work, in plain language.",
    to: "/resources",
    go: "Browse the guides",
  },
  {
    icon: "flag",
    title: "I’d like to join a party",
    text: "Find the official joining pages for the parties, and their youth wings.",
    to: "/join",
    go: "See the parties",
  },
  {
    icon: "cal",
    title: "I want to meet others",
    text: "Come to a talk, a breakfast or a campus night and meet Christians in public life.",
    to: "/events",
    go: "See events",
  },
  {
    icon: "church",
    title: "I’d like CiP at my church",
    text: "We bring a speaker, an honest Q&A and clear next steps, at no cost.",
    to: "/#host",
    go: "Invite CiP",
  },
];

export default function StartHere() {
  return (
    <div className="cip">
      <section className="page-hero">
        <div className="bg" style={{ backgroundImage: "url('/img/talk-wide.jpg')", backgroundPosition: "center 30%" }} />
        <div className="wrap">
          <h1>Get involved</h1>
          <p className="sub">Decisions are made by those who show up. Wherever you are starting from, here is a next step, and someone to take it with.</p>
        </div>
      </section>

      <section className="band support-band" id="support" aria-labelledby="support-title" style={{ borderTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">Support from the CiP team</p>
            <h2 id="support-title">Pick the support you need.</h2>
            <p>Choose what fits and ask for it in the Christians in Politics app. Your request goes to the CiP team, not to the public feed, and a real person replies.</p>
          </div>
          <div className="paths">
            {SUPPORT_PATHWAYS.map((s) => (
              <a className="path" key={s.title} href={PORTAL_URL} target="_blank" rel="noopener">
                <span className="ico" aria-hidden="true"><Icon name={s.icon} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="step">Ask in the app <span aria-hidden="true">→</span><span className="sr-only"> (opens the member network)</span></span>
              </a>
            ))}
            <Link className="path path-more" to="/contact">
              <span className="ico" aria-hidden="true"><Icon name="mail" /></span>
              <h3>Something else?</h3>
              <p>If none of these fits, tell us what you’re looking for and we’ll do our best to help.</p>
            </Link>
          </div>
          <div className="callout" style={{ marginTop: 32 }}>
            <img src="/img/app-icon.png" alt="" width={56} height={56} />
            <div>
              <b>Requests are made in the Christians in Politics app.</b>
              <span>
                Membership is free and open to Christians who affirm the Nicene Creed. In the app, open <b style={{ display: "inline", fontSize: "inherit" }}>Support</b> and choose what you need.{" "}
                <a href={PORTAL_URL} target="_blank" rel="noopener" style={{ color: "#fff" }}>Or use the web app</a>.
              </span>
            </div>
            <AppStoreBadge onDark />
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="start-title">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">Other ways in</p>
            <h2 id="start-title">Where are you starting from?</h2>
          </div>
          <div className="paths" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {STARTING_POINTS.map((s) => {
              const inner = (
                <>
                  <span className="ico" aria-hidden="true"><Icon name={s.icon} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="step">{s.go} <span aria-hidden="true">→</span></span>
                </>
              );
              return s.to.startsWith("/#")
                ? <a className="path" key={s.title} href={s.to}>{inner}</a>
                : <Link className="path" key={s.title} to={s.to}>{inner}</Link>;
            })}
          </div>
          <p className="values-more">
            Not sure yet? <Link className="textlink" to="/about">Read our vision and mission <span aria-hidden="true">→</span></Link>
          </p>
          <AndroidNote className="host-note" />
        </div>
      </section>
    </div>
  );
}
