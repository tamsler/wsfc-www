import PageHero from "../components/PageHero";
import PageMeta from "../components/PageMeta";
import { boardMembers, technicalStaff } from "../data/board";
import { DRIVE_DOCS, buildDriveViewUrl } from "../data/driveDocs";

const directories = [
  { title: "Board of Directors", members: boardMembers },
  { title: "Technical Leadership", members: technicalStaff },
];

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About"
        description="Learn about West Sacramento FC — our mission, values, and Board of Directors."
      />
      <PageHero
        title="About Our Club"
        description="A community-driven club dedicated to player development, competitive soccer, and building lasting connections in West Sacramento."
      />

      <div className="page-section grid gap-8 md:grid-cols-2">
        {directories.map(({ title, members }) => (
          <section key={title} aria-label={title}>
            <h2 className="section-heading">{title}</h2>
            <dl className="panel divide-y divide-outline-variant">
              {members.map((member) => (
                <div key={member.role} className="px-5 py-4">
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
            className="flex gap-2 items-center font-semibold hover:underline"
          >
            West Sacramento Futbol Club Bylaws
            <span className="material-symbols-outlined" aria-hidden="true">open_in_new</span>
          </a>
        </section>

        <section aria-label="Contact">
          <h2 className="section-heading">Contact</h2>
          <a href="mailto:info@westsacramentofc.org" className="font-semibold hover:underline">
            info@westsacramentofc.org
          </a>
        </section>
      </div>
    </>
  );
}
