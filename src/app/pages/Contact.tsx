import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { CONTACT_EMAIL } from "../components/cip/site";

// There is no form backend on this site, so sending opens the visitor's email app with the message
// addressed to CiP and filled in. (The earlier form only pretended to send.)
export default function Contact() {
  const [sentName, setSentName] = useState<string | null>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const body = [`Name: ${get("name")}`, `Email: ${get("email")}`, "", get("msg")].join("\n");
    const subject = get("topic") || "Enquiry";
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSentName(get("name").split(" ")[0]);
  };

  return (
    <div className="cip">
      <section className="page-hero">
        <div className="bg" style={{ backgroundImage: "url('/img/church.jpg')", backgroundPosition: "center 40%" }} />
        <div className="wrap">
          <h1>Contact us</h1>
          <p className="sub">Questions, ideas or a word of encouragement: we would love to hear from you. A real person replies, usually within two business days.</p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 48 }}>
        <div className="wrap two-col">
          <div style={{ display: "grid", gap: 18 }}>
            <h2 style={{ fontSize: 26 }}>Send us a message</h2>
            {sentName === null ? (
              <form className="form" style={{ borderTop: 0, paddingTop: 0 }} noValidate onSubmit={submit}>
                <div className="row">
                  <div className="field"><label htmlFor="cf-name">Your name</label><input id="cf-name" name="name" autoComplete="name" required /></div>
                  <div className="field"><label htmlFor="cf-email">Email</label><input id="cf-email" name="email" type="email" autoComplete="email" required /></div>
                </div>
                <div className="field">
                  <label htmlFor="cf-topic">What is it about?</label>
                  <select id="cf-topic" name="topic" defaultValue="General enquiry">
                    <option>General enquiry</option>
                    <option>Getting involved</option>
                    <option>The CiP Network app</option>
                    <option>Media</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div className="field"><label htmlFor="cf-msg">Your message</label><textarea id="cf-msg" name="msg" style={{ minHeight: 140 }} required /></div>
                <div className="store-row">
                  <button className="btn btn-primary" type="submit">Send message</button>
                  <span className="note">This opens your email app with your message ready to send.</span>
                </div>
              </form>
            ) : (
              <div className="form-done" role="status">
                <b>{sentName ? `Thanks, ${sentName}.` : "Thanks."}</b> Your email app should now have your message ready to send to us. If it didn’t open, email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </div>
            )}
          </div>

          <div style={{ display: "grid", gap: 16 }}>
            <div className="notice" style={{ background: "var(--paper-warm)", borderColor: "var(--line)" }}>
              <b>Email</b>
              <p><a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--copper-dark)", fontWeight: 600 }}>{CONTACT_EMAIL}</a></p>
            </div>
            <div className="notice" style={{ background: "var(--paper-warm)", borderColor: "var(--line)" }}>
              <b>Want CiP at your church or campus?</b>
              <p>Tell us about your group and we’ll agree a date and a topic together.</p>
              <p style={{ marginTop: 6 }}><a className="textlink" href="/#invite-church">Invite CiP <span aria-hidden="true">→</span></a></p>
            </div>
            <div className="notice" style={{ background: "var(--paper-warm)", borderColor: "var(--line)" }}>
              <b>Looking for support with a next step?</b>
              <p>Choosing a party, meeting a branch, or working or volunteering in politics.</p>
              <p style={{ marginTop: 6 }}><Link className="textlink" to="/get-involved">Pick the support you need <span aria-hidden="true">→</span></Link></p>
            </div>
            <div className="notice" style={{ background: "var(--paper-warm)", borderColor: "var(--line)" }}>
              <b>Help with the app</b>
              <p>Signing in, passwords, deleting your account and reporting.</p>
              <p style={{ marginTop: 6 }}><Link className="textlink" to="/support">App help <span aria-hidden="true">→</span></Link></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
