import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The page you are looking for does not exist on the West Sacramento Futbol Club site."
      />
      <section className="page-section" aria-labelledby="not-found-title">
        <div className="bg-surface-lowest rounded-2xl p-6 sm:p-8 border border-outline-variant/60">
          <header>
            <p className="mb-2 font-bold uppercase text-on-surface-variant">404 Error</p>
            <h1 id="not-found-title" className="section-heading">This page does not exist.</h1>
            <p className="m-0 text-[0.9rem] text-on-surface-variant mb-6 leading-relaxed max-w-lg">
              Return to the homepage to access tryouts, fees, coaches, and other
              club information.
            </p>
            <Link className="btn-solid" to="/">
              Go to Home
            </Link>
          </header>
        </div>
      </section>
    </>
  );
}
