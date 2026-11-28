import { Link } from "react-router";
import { Icon } from "../components/cip/Sprite";

type Party = {
  name: string;
  link: string;
  youth?: { name: string; link: string; age: string };
};

// Listed alphabetically, with each party's own joining page. CiP writes nothing about what a party stands
// for: that is for each party to say, and for each Christian to weigh.
const PARTIES: Party[] = [
  {
    name: "Greens",
    link: "https://greens.org.au/join",
    youth: { name: "Australian Young Greens", link: "https://greens.org.au/young-greens", age: "under 30" },
  },
  {
    name: "Labor",
    link: "https://www.alp.org.au/join",
    youth: { name: "Australian Young Labor", link: "https://www.alp.org.au/get-involved/young-labor", age: "14 to 26" },
  },
  {
    name: "Liberal",
    link: "https://www.liberal.org.au/join",
    youth: { name: "Young Liberals", link: "https://www.youngliberal.org.au/", age: "16 to 30" },
  },
  {
    name: "Nationals",
    link: "https://nationals.org.au/join/",
    youth: { name: "Young Nationals", link: "https://nationals.org.au/young-nationals/", age: "under 35" },
  },
  {
    name: "One Nation",
    link: "https://www.onenation.org.au/join",
  },
];

const PEO_PARTIES = "https://peo.gov.au/understand-our-parliament/parliament-and-its-people/people-in-parliament/political-parties";

export default function JoinParty() {
  return (
    <div className="cip">
      <section className="page-hero">
        <div className="bg" style={{ backgroundImage: "url('/img/church.jpg')", backgroundPosition: "center 40%" }} />
        <div className="wrap">
          <h1>Join a political party</h1>
          <p className="sub">Decisions are made by those who show up. Joining a party is one of the most practical ways to be present where they are made.</p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 48 }}>
        <div className="wrap" style={{ display: "grid", gap: 28 }}>
          <div className="notice">
            <b>CiP does not endorse any party.</b>
            <p>The parties below are listed alphabetically, each with its own official joining page, to help you find them. We believe Christians can serve faithfully in any of them, and we encourage you to join the one that best fits your convictions.</p>
          </div>

          <div className="cards3">
            {PARTIES.map((p) => (
              <article className="party" key={p.name}>
                <h3>{p.name}</h3>
                {p.youth ? (
                  <p className="youth">
                    Younger? <a href={p.youth.link} target="_blank" rel="noopener">{p.youth.name}</a> ({p.youth.age}).
                  </p>
                ) : (
                  <p className="youth">Ask your local branch about groups for younger members.</p>
                )}
                <a className="btn btn-outline" href={p.link} target="_blank" rel="noopener">
                  Join on the official site <Icon name="ext" /><span className="sr-only"> for {p.name} (opens in a new tab)</span>
                </a>
              </article>
            ))}
            <article className="party" style={{ background: "var(--paper-warm)" }}>
              <h3>Another party, or none yet?</h3>
              <p className="youth">
                There are many more registered parties, and independents too. The Parliamentary Education Office explains{" "}
                <a href={PEO_PARTIES} target="_blank" rel="noopener">what political parties are and how they work</a>.
              </p>
            </article>
          </div>

          <div className="two-col" style={{ marginTop: 20 }}>
            <div>
              <h2 style={{ fontSize: 26, marginBottom: 12 }}>What to expect</h2>
              <ul className="ticks">
                <li><Icon name="check" /><span>A local branch that meets regularly, usually monthly.</span></li>
                <li><Icon name="check" /><span>Discussion of policy, and a say in what your branch puts forward.</span></li>
                <li><Icon name="check" /><span>A vote in choosing candidates, once you have been a member for a time.</span></li>
                <li><Icon name="check" /><span>People who are glad you came. Most branches are small and welcome new members.</span></li>
              </ul>
            </div>
            <div className="notice" style={{ background: "var(--copper-tint)", borderColor: "var(--line)" }}>
              <b>Would you like help choosing, or an introduction?</b>
              <p>The CiP team can help you explore the parties, or introduce you to members of a branch near you.</p>
              <p style={{ marginTop: 8 }}><Link className="textlink" to="/get-involved">Pick the support you need <span aria-hidden="true">→</span></Link></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
