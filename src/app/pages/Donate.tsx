import { Icon } from "../components/cip/Sprite";
import { ACNC_REGISTER_URL, CONTACT_EMAIL } from "../components/cip/site";

const SUPPORTS = [
  "Events at churches, campuses and in the community",
  "Resources that help Christians understand and take part in public life",
  "Introductions and personal support for members taking a next step",
  "The Christians in Politics app, kept free and free of advertising",
];

// Online giving is not set up yet, so this page says how to give by getting in touch. (The earlier
// "Donate via Stripe" button led nowhere.)
export default function Donate() {
  return (
    <div className="cip">
      <section className="page-hero">
        <div className="bg" style={{ backgroundImage: "url('/img/talk-wide.jpg')", backgroundPosition: "center 30%" }} />
        <div className="wrap">
          <h1>Support CiP</h1>
          <p className="sub">Your giving helps Christians be faithfully present in public life, with friends beside them.</p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 48 }}>
        <div className="wrap two-col">
          <div>
            <h2 style={{ fontSize: 26, marginBottom: 14 }}>What your gift supports</h2>
            <ul className="ticks">
              {SUPPORTS.map((s) => (
                <li key={s}><Icon name="check" /><span>{s}</span></li>
              ))}
            </ul>
            <p style={{ marginTop: 20, color: "var(--ink-soft)" }}>
              Christians in Politics Australia Ltd is a registered charity.{" "}
              <a href={ACNC_REGISTER_URL} target="_blank" rel="noopener" style={{ color: "var(--copper-dark)", fontWeight: 600 }}>View us on the ACNC Charity Register</a>.
            </p>
          </div>
          <div className="notice">
            <b>How to give</b>
            <p>We are setting up online giving. In the meantime, email us and we’ll let you know how you can give.</p>
            <p style={{ marginTop: 10 }}>
              <a className="btn btn-primary" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Giving to CiP")}`}><Icon name="mail" />Email us about giving</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
