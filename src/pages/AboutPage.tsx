import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";
import { boardMembers, technicalStaff } from "../data/board";
import { DRIVE_DOCS, buildDriveViewUrl } from "../data/driveDocs";

const directories = [
  { title: "Board of Directors", members: boardMembers },
  { title: "Technical Leadership", members: technicalStaff },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Our Club"
        description="A community-driven club dedicated to player development, competitive soccer, and building lasting connections in West Sacramento."
      />

      <section className="page-section" aria-labelledby="who-heading">
        <h2 id="who-heading" className="section-heading">Who We Are</h2>
        <div className="grid gap-3 max-w-prose leading-relaxed">
          <p>
            West Sacramento Futbol Club runs competitive soccer teams for girls
            and boys U9 through U19. Players train close to home alongside
            teammates from their community, and our teams are affiliated with US
            Club Soccer and NorCal Premier Soccer.
          </p>
          <p>
            Our core values are respect, accountability, dedication, integrity
            and passion. They guide the{" "}
            <Link to="/code-of-conduct" className="font-semibold underline">Code of Conduct</Link>{" "}
            that every player, coach and family follows.
          </p>
        </div>
      </section>

      <div className="page-section grid gap-8 md:grid-cols-2">
        {directories.map(({ title, members }) => (
          <section key={title} aria-label={title}>
            <h2 className="section-heading">{title}</h2>
            <dl className="panel divide-y divide-outline-variant">
              {members.map((member) => (
                <div key={member.role} className="py-4">
                  <dt className="text-sm text-on-surface-variant">{member.role}</dt>
                  <dd className="font-bold mt-1">{member.name}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}

        <section aria-label="Bylaws">
          <h2 className="section-heading">Bylaws</h2>
          <a
            href={buildDriveViewUrl(DRIVE_DOCS.bylaws.id)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex gap-2 items-center min-h-11 font-semibold hover:underline"
          >
            West Sacramento Futbol Club Bylaws
            <Icon name="open_in_new" />
          </a>
        </section>

        <section aria-label="Contact">
          <h2 className="section-heading">Contact</h2>
          <a href="mailto:info@westsacramentofc.org" className="inline-flex items-center min-h-11 font-semibold hover:underline">
            info@westsacramentofc.org
          </a>
        </section>
      </div>
    </>
  );
}
