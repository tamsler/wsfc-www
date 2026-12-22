import Icon from "../components/Icon";
import PageHero from "../components/PageHero";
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
    <div className="document-page">
      <PageHero title={title} description={description} />
      <div className="page-width document-actions">
        <p>
          If the preview does not load, open the document in a new tab.
        </p>
        <a className="btn-surface" href={viewUrl} target="_blank" rel="noopener noreferrer">
          <span>Open <span className="max-[960px]:sr-only">Document in New Tab</span></span>
          <Icon name="open_in_new" />
        </a>
      </div>
      <iframe
        src={previewUrl}
        title={`${title} document preview`}
        className="page-width panel"
        loading="lazy"
        allow="autoplay"
      />
    </div>
  );
}
