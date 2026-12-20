import PageHero from "../components/PageHero";
import PageMeta from "../components/PageMeta";

const included = [
  { icon: "badge", text: "US Club Soccer player and coach membership fee" },
  { icon: "park", text: "City field access" },
  { icon: "sports_soccer", text: "NorCal fall and spring league home game referee fees" },
  { icon: "inventory_2", text: "Club equipment" },
  { icon: "receipt_long", text: "Registration transaction and admin fees" },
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
        description="Transparent pricing for the competitive season — registration, payment plans, team costs, and uniform details."
      />

      {/* Registration fee */}
      <section aria-label="Registration fee" className="page-section">
        <h2 className="section-heading">Club Registration</h2>
        <div className="panel grid md:grid-cols-[1fr_2fr] items-center overflow-hidden">
          <div className="bg-surface-high p-6 md:p-8 md:self-stretch grid content-center">
            <p className="text-sm font-bold text-secondary">2026 / 2027 Season</p>
            <p className="font-display text-6xl my-3">$335</p>
            <p className="font-semibold">Per Player</p>
          </div>
          <ul className="grid gap-4 p-6 md:p-8">
            {included.map((item) => (
              <li key={item.text} className="flex items-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary" aria-hidden="true">{item.icon}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Payment options */}
      <section aria-label="Payment options" className="page-section">
        <h2 className="section-heading">Payment Options</h2>
        <div className="panel grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-outline-variant">
          <div className="p-6">
            <p className="text-sm font-bold text-secondary">Option 1</p>
            <h3 className="font-bold text-xl mt-1 mb-4">Pay in Full</h3>
            <p className="text-on-surface-variant">One payment of <strong>$335</strong> at registration</p>
          </div>
          <div className="p-6">
            <p className="text-sm font-bold text-secondary">Option 2</p>
            <h3 className="font-bold text-xl mt-1 mb-4">Payment Plan ({paymentPlan.length} payments)</h3>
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
        <div className="panel p-5 md:p-7">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 bg-surface-highest rounded-xl flex items-center justify-center shrink-0 border border-outline-variant">
              <span className="material-symbols-outlined text-secondary" aria-hidden="true">paid</span>
            </div>
            <div>
              <h3 className="mb-1 font-bold text-lg">$350 – $550 per year</h3>
              <p className="text-on-surface-variant leading-relaxed">
                In addition to club registration, each team typically collects a
                team fee to cover league entries, State Cup referees,
                tournaments, team equipment, and other team-specific costs.
                Exact amount is set by each team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Uniform */}
      <section aria-label="Uniform" className="page-section">
        <h2 className="section-heading">Uniform Kit</h2>
        <div className="panel p-5 md:p-7">
          <div className="grid gap-5">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-surface-highest rounded-xl flex items-center justify-center shrink-0 border border-outline-variant">
                <span className="material-symbols-outlined text-secondary" aria-hidden="true">apparel</span>
              </div>
              <div>
                <h3 className="mb-1 font-bold text-lg">Purchased Separately: $190 + shipping</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  The uniform kit is not included in the registration fee.
                  Typical kit includes three jerseys, two shorts, and two pairs
                  of socks.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-surface-highest rounded-xl flex items-center justify-center shrink-0 border border-outline-variant">
                <span className="material-symbols-outlined text-secondary" aria-hidden="true">info</span>
              </div>
              <div>
                <h3 className="mb-1 font-bold text-lg">Ordering Details</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Uniform ordering instructions will be communicated to
                  registered families before the season begins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
