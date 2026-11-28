import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Icon } from "../components/cip/Sprite";
import { AndroidNote, AppStoreBadge, CONTACT_EMAIL, PORTAL_URL, SUPPORT_PATHWAYS, VALUES } from "../components/cip/site";
import { sendEnquiry } from "../lib/enquiries";

type HostKind = "church" | "uni" | "other";

const HOST_KIND_LABEL: Record<HostKind, string> = {
  church: "A church",
  uni: "A university or campus group",
  other: "Somewhere else",
};

// Screens from CiP Network 2.0, made with sample members (no real people).
const SCREENSHOTS = [
  { src: "/img/app-home.jpg", alt: "The Home feed, with posts and a poll from members" },
  { src: "/img/app-chat.jpg", alt: "A group chat between members planning an evening" },
  { src: "/img/app-network.jpg", alt: "The Network screen, with invitations, people you may know and your connections" },
  { src: "/img/app-jobs.jpg", alt: "Jobs posted by organisations in the network" },
];

export default function Home() {
  return (
    <div className="cip">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-img" role="img" aria-label="A full church hall listening to a speaker" />
        <div className="wrap">
          <div className="hero-panel">
            <h1 id="hero-title">
              Engaging relationally in <em>public life.</em>
            </h1>
            <p>To see a society blessed by the overflow of Christ’s love.</p>
            <div className="store-row">
              <Link className="btn btn-primary" to="/get-involved">Pick the support you need</Link>
              <AppStoreBadge />
            </div>
          </div>
        </div>
      </section>

      <div className="quick">
        <div className="wrap">
          <nav className="quick-grid" aria-label="Ways to take part">
            <Link to="/events">
              <span className="ico" aria-hidden="true"><Icon name="cal" /></span>
              <h2>Come to an event</h2>
              <p>Talks, breakfasts and campus nights where you’ll meet others like you.</p>
              <span className="go">See events <span aria-hidden="true">→</span></span>
            </Link>
            <a href="#host">
              <span className="ico" aria-hidden="true"><Icon name="church" /></span>
              <h2>Invite CiP to your church</h2>
              <p>A talk, an honest Q&amp;A and clear next steps, at no cost.</p>
              <span className="go">Invite CiP <span aria-hidden="true">→</span></span>
            </a>
            <Link to="/resources">
              <span className="ico" aria-hidden="true"><Icon name="book" /></span>
              <h2>Understand how it works</h2>
              <p>Plain guides to Parliament, parties, elections and having your say.</p>
              <span className="go">Browse resources <span aria-hidden="true">→</span></span>
            </Link>
          </nav>
        </div>
      </div>

      <section className="band" id="about">
        <div className="wrap why-grid">
          <div>
            <div className="sec-head">
              <p className="eyebrow">Why Christians should care</p>
              <h2>Christ calls us to love our neighbour.</h2>
              <p>This means being relationally present in public life.</p>
            </div>
            <div className="pillars">
              <div className="pillar"><span className="n" aria-hidden="true"><Icon name="users" /></span><div><h3>Relationally engaged</h3><p>Decisions are made by those who show up.</p></div></div>
              <div className="pillar"><span className="n" aria-hidden="true"><Icon name="hand" /></span><div><h3>Loving our neighbour</h3><p>Public life is a practical way to serve the common good.</p></div></div>
              <div className="pillar"><span className="n" aria-hidden="true"><Icon name="light" /></span><div><h3>Faithfully present</h3><p>Showing up with integrity, humility and hope.</p></div></div>
            </div>
          </div>
          <div className="why-img">
            <img src="/img/church.jpg" alt="A man standing alone in the aisle of a large church" width={1200} height={801} />
            <span className="tag">You don’t have to do this alone.</span>
          </div>
        </div>
      </section>

      <section className="band support-band" id="support" aria-labelledby="support-title">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">Get involved</p>
            <h2 id="support-title">Pick the support you need.</h2>
            <p>Wherever you are starting from, the CiP team will help you take your next step. Choose what fits and ask for it in the Christians in Politics app. A real person replies.</p>
          </div>
          <div className="paths">
            {SUPPORT_PATHWAYS.map((s) => (
              <div className="path" key={s.title}>
                <span className="ico" aria-hidden="true"><Icon name={s.icon} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
            <Link className="path path-more" to="/get-involved">
              <span className="ico" aria-hidden="true"><Icon name="arrow" /></span>
              <h3>Not sure where you fit?</h3>
              <p>See every way to get involved, from coming to an event to joining a party.</p>
            </Link>
          </div>
          <div className="paths-foot">
            <a className="btn btn-primary" href={PORTAL_URL} target="_blank" rel="noopener">Ask for support in the app</a>
            <span>Membership is free. Requests go to the CiP team, never to the public feed.</span>
          </div>
        </div>
      </section>

      <section className="band app-band" id="app" aria-labelledby="app-title">
        <div className="wrap">
          <div className="app-top">
            <div className="app-title">
              <img className="app-icon" src="/img/app-icon.png" alt="" width={56} height={56} />
              <p className="eyebrow">The Christians in Politics app</p>
            </div>
            <h2 id="app-title">A community, not a comment section.</h2>
            <p className="lead">The Christians in Politics app is our private member network. Connect with members, message one to one or in group chats, join groups for your context, register for events, find jobs in public life and ask the CiP team for support with your next step.</p>
            <div className="app-meta">
              <span><Icon name="star" />Free</span>
              <span><Icon name="lock" />You control what your profile shares</span>
              <span><Icon name="chat" />No advertising, no algorithmic outrage</span>
              <span><Icon name="users" />Open to Christians who affirm the Nicene Creed</span>
            </div>
            <div className="store-row">
              <AppStoreBadge onDark />
              <a className="btn btn-ghost-light" href={PORTAL_URL} target="_blank" rel="noopener">Log in on the web</a>
              <AndroidNote className="android-note" />
            </div>
          </div>
          <ul className="shots" aria-label="App screenshots" tabIndex={0}>
            {SCREENSHOTS.map((s) => (
              <li key={s.src}><img src={s.src} alt={s.alt} width={600} height={1304} loading="lazy" /></li>
            ))}
          </ul>
          <p className="shots-note">The Christians in Politics app on iPhone, shown with sample members.<span className="swipe-hint"> Swipe to see all four.</span></p>
        </div>
      </section>

      <HostSection />

      <section className="band commit" id="values" aria-labelledby="values-title">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">Our values</p>
            <h2 id="values-title">What holds us together.</h2>
            <p>CiP doesn’t endorse parties, candidates or policies. We welcome Christians from across the political spectrum, and we celebrate the disagreements that come with it.</p>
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
          <p className="values-more"><Link className="textlink" to="/about">Read our vision and mission <span aria-hidden="true">→</span></Link></p>
        </div>
      </section>
    </div>
  );
}

// "Invite CiP" request form. Sending saves the request for the CiP team (who are emailed about it). If the
// server cannot be reached, the visitor's own email app opens with the request filled in instead.
function HostSection() {
  const [kind, setKind] = useState<HostKind | null>(null);
  const [sentName, setSentName] = useState<string | null>(null);
  const [viaEmailApp, setViaEmailApp] = useState(false);
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState("");
  const nameInput = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLDivElement>(null);

  const open = (k: HostKind) => {
    setKind(k);
    setSentName(null);
  };

  // Links elsewhere on the site (e.g. the Events page) deep-link to #invite-church.
  useEffect(() => {
    const m = window.location.hash.match(/^#invite-(church|uni)$/);
    if (m) {
      // Not a smooth scroll: the browser drops one that starts while the page is still loading.
      document.getElementById("host")?.scrollIntoView({ behavior: "instant" });
      open(m[1] as HostKind);
    }
  }, []);

  useEffect(() => {
    if (kind && sentName === null) nameInput.current?.focus();
  }, [kind, sentName]);

  useEffect(() => {
    if (sentName !== null) done.current?.focus();
  }, [sentName]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity() || sending) return;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const type = get("type") as HostKind;
    setSending(true);
    setProblem("");
    const result = await sendEnquiry({
      source: "home_host", type: HOST_KIND_LABEL[type], name: get("name"), email: get("email"), message: get("msg"),
      organisation: get("org"), location: get("place"), when: get("when"), website: get("website"),
    });
    setSending(false);
    if (result.status === "refused") { setProblem(result.message); return; }
    if (result.status === "unreachable") {
      const body = [
        `Name: ${get("name")}`,
        `Email: ${get("email")}`,
        `Where: ${HOST_KIND_LABEL[type]}`,
        `Church or group: ${get("org")}`,
        `Suburb and state: ${get("place")}`,
        `Preferred month: ${get("when") || "Not specified"}`,
        "",
        get("msg"),
      ].join("\n");
      const subject = `Event request: ${get("org")}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setViaEmailApp(true);
    }
    setSentName(get("name").split(" ")[0]);
  };

  const showForm = kind !== null && sentName === null;

  return (
    <section className="band host" id="host" aria-labelledby="host-title">
      <div className="wrap">
        <div className="host-grid">
          <div className="img" role="img" aria-label="A speaker addressing a full church hall" />
          <div className="host-copy">
            <p className="eyebrow">Host an event</p>
            <h2 id="host-title">We’ll come to your church or campus.</h2>
            <p>An engaging talk on why public life matters to Christians, an honest Q&amp;A and clear next steps for anyone who wants to get involved. There’s no cost.</p>
            <ol className="steps">
              <li>Tell us about your church or group</li>
              <li>We agree a date and a topic together</li>
              <li>We bring the speaker, you bring the people</li>
            </ol>
            <div className="host-actions" hidden={sentName !== null}>
              <button className="btn btn-primary" type="button" onClick={() => open("church")}>
                <Icon name="church" />
                Invite CiP to your church
              </button>
              <button className="btn btn-outline" type="button" onClick={() => open("uni")}>
                Invite CiP to your uni
              </button>
            </div>
            {showForm && (
              <form className="form" id="host-form" noValidate onSubmit={submit}>
                <div className="row">
                  <div className="field"><label htmlFor="hf-name">Your name</label><input ref={nameInput} id="hf-name" name="name" autoComplete="name" required /></div>
                  <div className="field"><label htmlFor="hf-email">Email</label><input id="hf-email" name="email" type="email" autoComplete="email" required /></div>
                </div>
                <div className="row">
                  <div className="field">
                    <label htmlFor="hf-type">Where</label>
                    <select id="hf-type" name="type" value={kind} onChange={(e) => setKind(e.target.value as HostKind)}>
                      {(Object.keys(HOST_KIND_LABEL) as HostKind[]).map((k) => (
                        <option key={k} value={k}>{HOST_KIND_LABEL[k]}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field"><label htmlFor="hf-org">Church or group name</label><input id="hf-org" name="org" required /></div>
                </div>
                <div className="row">
                  <div className="field"><label htmlFor="hf-place">Suburb and state</label><input id="hf-place" name="place" placeholder="e.g. Menai, NSW" required /></div>
                  <div className="field"><label htmlFor="hf-when">Preferred month</label><input id="hf-when" name="when" placeholder="e.g. March 2027" /></div>
                </div>
                <div className="field"><label htmlFor="hf-msg">Anything else we should know? (optional)</label><textarea id="hf-msg" name="msg" /></div>
                <div className="hp" aria-hidden="true">
                  <label htmlFor="hf-website">Leave this empty</label>
                  <input id="hf-website" name="website" tabIndex={-1} autoComplete="off" />
                </div>
                {problem && <p className="form-problem" role="alert">{problem}</p>}
                <div className="store-row">
                  <button className="btn btn-primary" type="submit" disabled={sending}>{sending ? "Sending…" : "Send request"}</button>
                  <span className="note">We keep these details so we can reply. <Link to="/privacy">Privacy Policy</Link></span>
                </div>
              </form>
            )}
            {sentName !== null && (
              <div className="form-done" id="host-done" tabIndex={-1} role="status" ref={done}>
                <b>{sentName ? `Thanks, ${sentName}.` : "Thanks."}</b>{" "}
                {viaEmailApp ? (
                  <>
                    We couldn’t send that from here, so your email app should now have your request ready to send to us. If it didn’t open, email{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                  </>
                ) : (
                  <>Your request has reached us. We’ll reply within two business days to agree a date and a topic.</>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
