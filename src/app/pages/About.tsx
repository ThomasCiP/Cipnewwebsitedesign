import { Link } from "react-router";
import { Icon } from "../components/cip/Sprite";
import { MISSION, VALUES, VISION } from "../components/cip/site";

const WE_DO_THIS_BY = [
  {
    icon: "chat",
    title: "Communicating the value",
    text: "Showing why taking part in the political process matters and is worth a Christian’s time, especially through joining a political party.",
  },
  {
    icon: "book",
    title: "Equipping",
    text: "Helping Christians join political parties, and be both faithful and effective within them, through resources and events.",
  },
  {
    icon: "users",
    title: "Connecting",
    text: "Helping Christians network and have fellowship with other Christians engaged in politics, within their own party and across parties.",
  },
];

export default function About() {
  return (
    <div className="cip">
      <section className="page-hero">
        <div className="bg" style={{ backgroundImage: "url('/img/talk-wide.jpg')", backgroundPosition: "center 30%" }} />
        <div className="wrap">
          <h1>About CiP</h1>
          <p className="sub">Christians from every tradition and across the political spectrum, encouraging one another to be faithfully present in public life.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap two-col">
          <div className="statement">
            <p className="eyebrow">Our vision</p>
            <p className="big">{VISION}</p>
          </div>
          <div className="statement">
            <p className="eyebrow">Our mission</p>
            <p className="big">{MISSION}</p>
          </div>
        </div>
      </section>

      <section className="band support-band" aria-labelledby="how-title">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">We do this by</p>
            <h2 id="how-title">Communicating, equipping and connecting.</h2>
            <p>We want Christians to know that taking part in public life is good, and to have friends beside them when they do.</p>
          </div>
          <div className="paths">
            {WE_DO_THIS_BY.map((w) => (
              <div className="path" key={w.title}>
                <span className="ico" aria-hidden="true"><Icon name={w.icon} /></span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="values-title">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">Our values</p>
            <h2 id="values-title">What holds us together.</h2>
          </div>
          <div className="value-grid">
            {VALUES.map((v) => (
              <div className="value" key={v.name}>
                <span className="ico" aria-hidden="true"><Icon name={v.icon} /></span>
                <h3>{v.name}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band commit" aria-labelledby="np-title">
        <div className="wrap two-col">
          <div className="sec-head">
            <p className="eyebrow">Non-partisan</p>
            <h2 id="np-title">Christians from across the political spectrum.</h2>
            <p>CiP does not promote any party, policy or candidate. Membership is open to those who affirm the Nicene Creed, the shared statement of faith across Catholic, Orthodox and Protestant Christianity.</p>
            <p>United in key Christian principles, we celebrate the different ways those principles are worked out in policy and party.</p>
          </div>
          <div>
            <h3 style={{ fontSize: 19, marginBottom: 14 }}>What we hope to see</h3>
            <ul className="ticks">
              <li><Icon name="check" /><span><b>Participation.</b> More Christians who are members of political parties and active in the political process.</span></li>
              <li><Icon name="check" /><span><b>Service.</b> More Christians serving in elected and official roles within their parties.</span></li>
              <li><Icon name="check" /><span><b>Friendship.</b> Christians in every party who know and encourage one another.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band host">
        <div className="wrap">
          <div className="callout" style={{ gridTemplateColumns: "1fr auto" }}>
            <div>
              <b>Ready to take a next step?</b>
              <span>Pick the support you need, from choosing a party to working or volunteering in politics.</span>
            </div>
            <Link className="btn btn-ghost-light" to="/get-involved">Get involved</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
