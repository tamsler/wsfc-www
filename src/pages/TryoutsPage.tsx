import { Link } from "react-router-dom";
import DetailList, { type Detail } from "../components/DetailList";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";

// Keep this content in code for next year, but toggle showDetails to false to hide it
const showDetails = true;

// The schedule and its age group chart are still the 2026 versions.
// Replace both with the 2027/2028 versions before setting this to true.
const showSchedule = false;

const sessions = [
  {
    ages: "U8 – U14",
    dates: "May 11 – 13, 2027",
    time: "Times announced two weeks before tryouts",
  },
  {
    ages: "U15 – U19",
    dates: "May 25 – 27, 2027",
    time: "Times announced two weeks before tryouts",
  },
];

const schedule = [
  { ages: "U9 – U12", players: "Girls & Boys", dates: "May 12 – 14", time: "5:30 – 6:45 PM" },
  { ages: "U13 – U14", players: "Girls & Boys", dates: "May 12 – 14", time: "6:45 – 8:00 PM" },
  { ages: "U15 – U19", players: "Girls", dates: "May 19 – 21", time: "5:30 – 7:00 PM" },
  { ages: "U15 – U19", players: "Boys", dates: "May 19 – 21", time: "6:30 – 8:00 PM" },
];

const location: Detail[] = [
  { term: "Summerfield Park", body: "2950 Linden Rd, West Sacramento, CA 95691" },
];

const preparation: Detail[] = [
  {
    term: "Mandatory gear",
    body: "Shin guards and appropriate soccer cleats are required for all participants.",
  },
  {
    term: "Hydration",
    body: "Bring a labeled water bottle. Arrive at least 20 minutes early for check-in and warm-ups.",
  },
  {
    term: "Registration",
    body: "Ensure your registration is completed online prior to arrival.",
  },
  {
    term: "What to wear",
    body: "Wear a light-colored training shirt. Label all personal gear.",
  },
];

export default function TryoutsPage() {
  return (
    <>
      <PageHero
        title="Join Our Club"
        description={showDetails
          ? "Girls and boys from U8 through U19. Two tryout windows for the 2027/2028 season — register early and come prepared to compete."
          : "Competitive soccer program for boys and girls U9 through U19. Follow our coaching roster and team details for the active season."
        }
      >
        {showDetails && (
          <div className="hero-actions">
            <a
              className="btn-hero-primary"
              href="https://westsacramentofc.byga.net/tryouts/bkoco2x930/signup"
              target="_blank"
              rel="noopener noreferrer"
            >
              2027/2028 Tryouts Registration
            </a>
            <a className="btn-hero-ghost" href="mailto:doc@westsacramentofc.org">
              Questions? Email Us
            </a>
          </div>
        )}
      </PageHero>

      {/* Tryouts status section */}
      {!showDetails && (
        <section aria-label="Tryouts status" className="page-section">
          <h2 className="section-heading">Tryouts Concluded</h2>
          <p className="max-w-prose leading-relaxed">
            Tryouts for the 2026/2027 competitive season have concluded. Thank you to all the players and families who participated!
          </p>
          <p className="mt-3 max-w-prose text-on-surface-variant leading-relaxed">
            If you have questions about coach contacts, late placements, or team availability, please reach out to our Director of Coaching.
          </p>
          <a className="btn-solid mt-5" href="mailto:doc@westsacramentofc.org">
            Email Director of Coaching
          </a>
        </section>
      )}

      {showDetails && (
        <section aria-labelledby="windows-heading" className="page-section">
          <h2 id="windows-heading" className="section-heading">Tryout Windows</h2>
          <dl className="panel divide-y divide-outline-variant">
            {sessions.map(({ ages, dates, time }) => (
              <div key={ages} className="py-6 grid gap-3 sm:grid-cols-[1fr_2fr] sm:gap-6 items-center">
                <dt className="font-display text-4xl">{ages}</dt>
                <dd>
                  <p className="font-bold text-xl">{dates}</p>
                  <p className="mt-1 text-on-surface-variant">{time}</p>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {showDetails && showSchedule && (
        <section aria-labelledby="schedule-heading" className="page-section">
          <h2 id="schedule-heading" className="section-heading">Schedule</h2>
          <div className="panel overflow-hidden">
            <table className="roster" aria-labelledby="schedule-heading">
              <thead>
                <tr>
                  <th scope="col">Age</th>
                  <th scope="col">Players</th>
                  <th scope="col">Dates</th>
                  <th scope="col">Time</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map(({ ages, players, dates, time }) => (
                  <tr key={`${ages} ${players}`}>
                    <th scope="row">{ages}</th>
                    <td>{players}</td>
                    <td>{dates}</td>
                    <td>{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <a
            href="/age-group-chart-2026-27.webp"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex gap-2 items-center min-h-11 font-semibold hover:underline"
          >
            US Club Soccer age group chart (2026–27)
            <Icon name="open_in_new" />
          </a>
        </section>
      )}

      <section aria-labelledby="location-heading" className="page-section">
        <h2 id="location-heading" className="section-heading">Location</h2>
        <DetailList items={location} />
      </section>

      {showDetails && (
        <section aria-labelledby="preparation-heading" className="page-section">
          <h2 id="preparation-heading" className="section-heading">Preparation</h2>
          <DetailList items={preparation} />
        </section>
      )}

      {/* Coaching staff link */}
      <section aria-label="Coaching staff" className="page-section">
        <h2 className="section-heading">Meet the Coaches</h2>
        <Link to="/coaches" className="inline-flex items-center min-h-11 font-semibold hover:underline">View the full 2026/2027 coaching roster →</Link>
      </section>
    </>
  );
}
