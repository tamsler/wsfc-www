import PageHero from "../components/PageHero";
import PageMeta from "../components/PageMeta";

const included = [
  "US Club Soccer player and coach membership fee",
  "City field access",
  "NorCal fall and spring league home game referee fees",
  "Club equipment",
  "Registration transaction and admin fees",
];

const paymentPlan = [
  { due: "At registration", amount: "$85" },
  { due: "July 1", amount: "$50" },
  { due: "August 1", amount: "$50" },
  { due: "September 1", amount: "$50" },
  { due: "October 1", amount: "$50" },
  { due: "November 1", amount: "$50" },
];

export default function FeesPage() {
  return (
    <>
      <PageMeta
        title="Fees"
        description="Registration fee, payment plan, team fee expectations, and uniform kit details for the 2026/2027 season."
      />
      <PageHero
        title="Program Fees"
        description="Registration, payment options, team costs and uniforms for the 2026/2027 competitive season."
      />

      {/* Registration fee */}
      <section aria-label="Registration fee" className="page-section">
        <h2 className="section-heading">Club Registration</h2>
        <div className="panel grid md:grid-cols-[1fr_2fr] items-center gap-6 py-6">
          <div>
            <p className="font-display text-6xl mb-2">$335</p>
            <p className="font-semibold">Per player</p>
          </div>
          <ul className="grid gap-2 list-disc pl-5 marker:text-primary">
            {included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Payment options */}
      <section aria-label="Payment options" className="page-section">
        <h2 className="section-heading">Payment Options</h2>
        <div className="grid sm:grid-cols-2 gap-8">
          <div>
            <h3 className="font-bold text-xl mb-3">Pay in Full</h3>
            <p>One payment of <strong>$335</strong> at registration</p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-3">Payment Plan ({paymentPlan.length} payments)</h3>
            <dl className="grid gap-2">
              {paymentPlan.map((p) => (
                <div key={p.due} className="flex justify-between border-b border-outline-variant last:border-0 pb-2">
                  <dt className="text-on-surface-variant">{p.due}</dt>
                  <dd className="font-bold">{p.amount}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Team fee */}
      <section aria-label="Team fee" className="page-section">
        <h2 className="section-heading">Team Fee</h2>
        <h3 className="mb-2 font-bold text-xl">$350 – $550 per year</h3>
        <p className="max-w-prose leading-relaxed">
          In addition to club registration, each team typically collects a
          team fee to cover league entries, State Cup referees,
          tournaments, team equipment, and other team-specific costs.
          Exact amount is set by each team.
        </p>
      </section>

      {/* Uniform */}
      <section aria-label="Uniform" className="page-section">
        <h2 className="section-heading">Uniform Kit</h2>
        <h3 className="mb-2 font-bold text-xl">Purchased Separately: $190 + shipping</h3>
        <p className="max-w-prose leading-relaxed">
          The uniform kit is not included in the registration fee.
          Typical kit includes three jerseys, two shorts, and two pairs
          of socks.
        </p>
        <h3 className="mt-5 mb-2 font-bold text-xl">Ordering Details</h3>
        <p className="max-w-prose leading-relaxed">
          Uniform ordering instructions will be communicated to
          registered families before the season begins.
        </p>
      </section>
    </>
  );
}
