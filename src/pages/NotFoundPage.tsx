import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="page-section" aria-labelledby="not-found-title">
      <p className="mb-2 font-bold uppercase text-on-surface-variant">404 Error</p>
      <h1 id="not-found-title" className="section-heading">This page does not exist.</h1>
      <p className="mb-6 max-w-prose leading-relaxed">
        Return to the homepage to access tryouts, fees, coaches, and other
        club information.
      </p>
      <Link className="btn-solid" to="/">Go to Home</Link>
    </section>
  );
}
