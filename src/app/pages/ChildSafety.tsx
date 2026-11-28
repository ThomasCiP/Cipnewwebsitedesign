import { Link } from "react-router";
import { LegalPage, H2, P, UL, LI } from "../components/LegalPage";

const EMAIL = "contact@christiansinpolitics.com";

export default function ChildSafety() {
  return (
    <LegalPage
      title="Child Safety Standards"
      intro="Our standards against child sexual abuse and exploitation on the CiP Network."
      updated="23 November 2026"
    >
      <H2>Who this applies to</H2>
      <P>
        These standards apply to the <strong>CiP Network</strong>, the member network of Christians
        in Politics: the app for iPhone and Android (listed on the App Store as Christians in
        Politics and on Google Play as CiP Network) and the member web portal at
        network.christiansinpolitics.com. The CiP Network
        is operated by <strong>Christians in Politics Australia Ltd</strong> (ABN{" "}
        <strong>93 697 747 630</strong>), a charity registered with the Australian Charities and
        Not-for-profits Commission.
      </P>
      <P>
        The CiP Network is a private network for Christians involved in politics and public life. It
        is not designed for children. Members must be at least 16 years old, as set out in our{" "}
        <Link to="/terms" className="font-semibold text-copper-600 hover:text-copper-500">
          Terms of Service
        </Link>
        .
      </P>

      <H2>Our standard</H2>
      <P>
        We have zero tolerance for child sexual abuse and exploitation. A child is anyone under 18.
        The following are prohibited everywhere on the CiP Network, including posts, comments,
        profiles, groups, events and private messages:
      </P>
      <UL>
        <LI>
          Creating, sharing, requesting or linking to child sexual abuse material of any kind,
          including images, video, text, drawings and computer-generated material.
        </LI>
        <LI>Sexualising a child in any way, or sexual comments or conversations directed at a child.</LI>
        <LI>
          Grooming: building a relationship with a child, or with a child's family, in order to
          abuse or exploit the child.
        </LI>
        <LI>
          Sexual extortion: threatening or pressuring a child to provide sexual images, money or
          anything else.
        </LI>
        <LI>Arranging, advertising or encouraging the abuse, exploitation or trafficking of a child.</LI>
        <LI>Praising, justifying or making light of the sexual abuse of children.</LI>
      </UL>

      <H2>How to report a concern</H2>
      <P>Any member can report a child safety concern from inside the CiP Network:</P>
      <UL>
        <LI>
          <strong>A post, comment or message</strong>: open the <strong>…</strong> menu on it and
          choose <strong>Report</strong>.
        </LI>
        <LI>
          <strong>A member</strong>: open their profile, then the <strong>…</strong> menu, and choose{" "}
          <strong>Report</strong>.
        </LI>
      </UL>
      <P>
        Reports go to the CiP moderators, not to the person you are reporting. You can also email us
        at{" "}
        <a href={`mailto:${EMAIL}`} className="font-semibold text-copper-600 hover:text-copper-500">
          {EMAIL}
        </a>
        , whether or not you are a member.
      </P>
      <P>
        <strong>If a child is in immediate danger, call 000 (in Australia) or your local emergency
        number first.</strong>
      </P>

      <H2>What we do when we receive a report</H2>
      <UL>
        <LI>A CiP moderator reviews every child safety report as a priority.</LI>
        <LI>
          We remove content that breaks these standards and suspend or permanently close the
          accounts responsible.
        </LI>
        <LI>
          We report child sexual abuse material and suspected abuse or exploitation to the relevant
          authorities, including the Australian Centre to Counter Child Exploitation (led by the
          Australian Federal Police), the eSafety Commissioner and state or territory police, and
          to the equivalent authorities overseas where that applies.
        </LI>
        <LI>
          We keep the relevant records for as long as the authorities need them, and we cooperate
          with lawful requests from law enforcement.
        </LI>
        <LI>We do not tell the person reported who made the report.</LI>
      </UL>
      <P>
        We do not routinely read members' private messages. Messages are reviewed when they are
        reported to us, or when the law requires it.
      </P>

      <H2>The law</H2>
      <P>
        We comply with the child safety laws that apply to us, including the{" "}
        <em>Online Safety Act 2021</em> (Cth) and the Commonwealth, state and territory laws on child
        abuse material and the reporting of child abuse.
      </P>

      <H2>Contact</H2>
      <P>
        Our point of contact for child safety and for these standards is{" "}
        <a href={`mailto:${EMAIL}`} className="font-semibold text-copper-600 hover:text-copper-500">
          {EMAIL}
        </a>
        .
      </P>
    </LegalPage>
  );
}
