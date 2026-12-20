import PageHero from "../components/PageHero";
import PageMeta from "../components/PageMeta";
import { coaches } from "../data/coaches";

export default function CoachesPage() {
  return (
    <>
      <PageMeta
        title="Coaches"
        description="2026/2027 season coaching roster for West Sacramento FC competitive teams."
      />
      <PageHero
        title="Coaching Staff"
        description="Experienced coaches across girls and boys teams from U09 through U19 — committed to development, competition, and community."
      />

      <section className="page-section" aria-labelledby="roster-heading">
        <h2 id="roster-heading" className="section-heading">2026/2027 Coaching Roster</h2>
        <div className="panel overflow-hidden">
          <table className="roster" aria-labelledby="roster-heading">
            <thead>
              <tr>
                <th scope="col">Age</th>
                <th scope="col">Boys Coach</th>
                <th scope="col">Girls Coach</th>
              </tr>
            </thead>
            <tbody>
              {coaches.map((row) => (
                <tr key={row.ageGroup}>
                  <th scope="row">{row.ageGroup}</th>
                  <td>{row.boys}</td>
                  <td>{row.girls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-on-surface-variant">
          Coaching assignments may be adjusted before the season begins.
          Updated team placement and coaching information will be communicated
          directly to families.
        </p>
      </section>
    </>
  );
}
