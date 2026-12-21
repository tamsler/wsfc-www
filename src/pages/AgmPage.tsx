import type { ReactNode } from "react";
import PageHero from "../components/PageHero";
import PageMeta from "../components/PageMeta";
import { DRIVE_DOCS, buildDriveViewUrl } from "../data/driveDocs";

type Detail = {
  term: string;
  body: ReactNode;
};

// Replace the "To be announced" entries once the venue and Zoom link are confirmed
const meetingDetails: Detail[] = [
  { term: "Date", body: "Friday, February 26, 2027" },
  { term: "Time", body: "7:00 PM (Pacific Time)" },
  { term: "Format", body: "Hybrid: in person and live on Zoom" },
  { term: "In-person location", body: "To be announced" },
  { term: "Zoom link", body: "To be announced" },
  {
    term: "Governing bylaws",
    body: (
      <a
        href={buildDriveViewUrl(DRIVE_DOCS.bylaws.id)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex gap-2 items-center hover:underline"
      >
        WSFC Bylaws (adopted January 31, 2026)
        <span className="material-symbols-outlined" aria-hidden="true">open_in_new</span>
      </a>
    ),
  },
];

const agenda = [
  "Annual financial summary for fiscal year 2026",
  "2026–27 club operations and technical program update",
  "Member Q&A and club direction",
  "Certification and announcement of the 2027 Board of Directors election results",
];

const openSeats: Detail[] = [
  {
    term: "President",
    body: "Oversees Club operations and Officers, chairs Board and AGM meetings, enforces policy, signs authorized contracts, and appoints committees.",
  },
  {
    term: "Secretary",
    body: "Keeps written minutes, administers Club elections and vote tabulation, issues meeting notices, and manages annual state and charitable filings.",
  },
  {
    term: "Registrar",
    body: "Coordinates player and staff registration, transfers, and compliance with California youth-safety requirements (LiveScan, SafeSport, concussion protocols).",
  },
];

const keyDates: Detail[] = [
  { term: "Wednesday, January 27", body: "Nominations open in Byga" },
  { term: "Friday, February 5", body: "Nominations close at 11:59 PM" },
  { term: "Wednesday, February 10", body: "Candidate slate published on this website" },
  { term: "Friday, February 12", body: "Electronic voting opens in Byga" },
  { term: "Friday, February 26", body: "AGM at 7:00 PM. Voting closes during the meeting" },
];

const votingRules: Detail[] = [
  {
    term: "One vote per family unit",
    body: "Each registered family unit in good standing receives one vote, regardless of the number of players or volunteer roles. The Primary Account Holder listed in Byga casts it.",
  },
  {
    term: "Volunteers without a registered player",
    body: "Volunteer coaches, team managers, and Board members without a registered player receive one vote each.",
  },
  {
    term: "Split households",
    body: "The vote belongs to the Primary Account Holder who completed registration, unless a mutual written agreement is submitted to the Secretary before voting.",
  },
  {
    term: "No double voting and no proxies",
    body: "Members who qualify under more than one category still have only one vote. Proxy voting is prohibited.",
  },
];

type DetailListProps = {
  items: Detail[];
};

function DetailList({ items }: DetailListProps) {
  return (
    <dl className="panel divide-y divide-outline-variant">
      {items.map(({ term, body }) => (
        <div key={term} className="py-4 grid gap-1 sm:grid-cols-[1fr_2fr] sm:gap-6">
          <dt className="font-bold">{term}</dt>
          <dd className="leading-relaxed">{body}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function AgmPage() {
  return (
    <>
      <PageMeta
        title="2027 AGM & Board Election"
        description="West Sacramento FC 2027 Annual General Meeting and first Board of Directors election: meeting details, open seats, key dates, and who can vote."
      />
      <PageHero
        title="2027 AGM & Board Election"
        description="Registered families, volunteer coaches, team managers, and supporters are invited to our 2027 Annual General Meeting and the Club's first Board of Directors election on Friday, February 26, 2027 at 7:00 PM."
      />

      <section aria-labelledby="meeting-heading" className="page-section">
        <h2 id="meeting-heading" className="section-heading">Meeting Details</h2>
        <DetailList items={meetingDetails} />
      </section>

      <section aria-labelledby="agenda-heading" className="page-section">
        <h2 id="agenda-heading" className="section-heading">Agenda Highlights</h2>
        <ul className="grid gap-2 list-disc pl-5 marker:text-primary">
          {agenda.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="seats-heading" className="page-section">
        <h2 id="seats-heading" className="section-heading">Open Board Seats</h2>
        <p className="mb-5 max-w-prose leading-relaxed">
          Under Article IV (Section 4.04) of the WSFC Bylaws, three Director
          seats are open for two-year terms (2027–2029).
        </p>
        <DetailList items={openSeats} />
      </section>

      <section aria-labelledby="dates-heading" className="page-section">
        <h2 id="dates-heading" className="section-heading">Key Dates in 2027</h2>
        <DetailList items={keyDates} />
        <h3 className="mt-6 mb-2 font-bold text-xl">How to Participate</h3>
        <p className="max-w-prose leading-relaxed">
          Candidate nominations and voting both take place in Byga and require
          an active WSFC Byga login. Links to the nomination form and the ballot
          will be posted here.
        </p>
        <a
          className="btn-solid mt-5"
          href="https://westsaccompsoccer.byga.net/dashboard"
          target="_blank"
          rel="noopener noreferrer"
        >
          Log In to Byga
        </a>
      </section>

      <section aria-labelledby="voting-heading" className="page-section">
        <h2 id="voting-heading" className="section-heading">Who Can Vote</h2>
        <DetailList items={votingRules} />
      </section>

      <section aria-labelledby="questions-heading" className="page-section">
        <h2 id="questions-heading" className="section-heading">Questions?</h2>
        <p className="max-w-prose leading-relaxed">
          For questions about voter eligibility, nominations, or split-household
          agreements, contact the WSFC Secretary at{" "}
          <a href="mailto:secretary@westsacramentofc.org" className="font-semibold hover:underline">
            secretary@westsacramentofc.org
          </a>.
        </p>
      </section>
    </>
  );
}
