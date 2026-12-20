import PageHero from "../components/PageHero";
import PageMeta from "../components/PageMeta";
import { buildDrivePreviewUrl, buildDriveViewUrl } from "../data/driveDocs";

type DriveEmbedPageProps = {
  title: string;
  description: string;
  docId: string;
};

export default function DriveEmbedPage({
  title,
  description,
  docId,
}: DriveEmbedPageProps) {
  const previewUrl = buildDrivePreviewUrl(docId);
  const viewUrl = buildDriveViewUrl(docId);

  return (
    <>
      <PageMeta title={title} description={description} />
      <PageHero title={title} description={description} />
      <section className="page-section" aria-label={`${title} document`}>
        <div className="flex flex-wrap justify-between items-center gap-4 mb-5">
          <p className="text-on-surface-variant">
            If the preview does not load, open the document in a new tab.
          </p>
          <a className="btn-surface" href={viewUrl} target="_blank" rel="noopener noreferrer">
            Open Document in New Tab
            <span className="material-symbols-outlined" aria-hidden="true">open_in_new</span>
          </a>
        </div>
        <iframe
          src={previewUrl}
          title={`${title} document preview`}
          className="panel w-full min-h-[72vh]"
          loading="lazy"
          allow="autoplay"
        />
      </section>
    </>
  );
}
