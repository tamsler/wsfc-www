import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";

const quickLinks = [
  { to: "/coaches", icon: "groups", title: "Coaching Staff", detail: "Find your team's coach" },
  { to: "/fees", icon: "payments", title: "Program Fees", detail: "View payment plans" },
  { to: "/fields", icon: "location_on", title: "Field Locations", detail: "Find your field" },
];

const whyItems = [
  {
    icon: "emoji_events",
    title: "Competitive Pathway",
    body: "U09 through U19 — structured development from youth through pre-collegiate.",
  },
  {
    icon: "groups",
    title: "Community Roots",
    body: "Local training environment with deep West Sacramento ties and strong team culture.",
  },
  {
    icon: "trending_up",
    title: "Player Development",
    body: "Focus on technical growth, game understanding, and character on and off the pitch.",
  },
];

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="Home"
        description="West Sacramento Futbol Club competitive program overview, coaching roster, fees, and club information."
      />

      <section className="hero home-hero" aria-labelledby="hero-title">
        <img className="hero-photo" src="/girls-huddle.webp" alt="Girls in red West Sac uniforms link arms in a team huddle" fetchPriority="high" />
        <div className="wrap">
          <p className="hero-eyebrow">West Sacramento Futbol Club</p>
          <h1 id="hero-title">
            Develop.<br />
            Compete.<br />
            <span>Represent.</span>
          </h1>
          <p>
            Join one of the region&apos;s most community-driven competitive
            soccer programs for boys and girls U09 through U19.
          </p>
          <div className="hero-actions">
            <a className="btn-hero-primary" href="mailto:doc@westsacramentofc.org">
              Join the Club
              <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </a>
            <Link className="btn-hero-ghost" to="/tryouts">
              <span className="material-symbols-outlined" aria-hidden="true">calendar_month</span>
              Tryout Info
            </Link>
          </div>
        </div>
      </section>

      <nav className="quick-links" aria-label="Club quick links">
        <div className="wrap">
          {quickLinks.map((item) => (
            <Link key={item.to} to={item.to}>
              <span className="material-symbols-outlined quick-icon" aria-hidden="true">{item.icon}</span>
              <span>
                <strong>{item.title}</strong>
                {item.detail}
              </span>
              <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </Link>
          ))}
        </div>
      </nav>

      <section className="wrap club-story" aria-labelledby="why-heading">
        <div className="story-photo">
          <img src="/boys-action.webp" alt="A boy in a red West Sac uniform dribbles past a defender" width="1200" height="675" loading="lazy" />
        </div>
        <div>
          <h2 className="section-heading" id="why-heading">Why Families Choose WSFC</h2>
          {whyItems.map((item) => (
            <div key={item.title} className="story-item">
              <span className="material-symbols-outlined" aria-hidden="true">{item.icon}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </div>
          ))}
          <Link to="/about" className="story-link">
            About our club
            <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
          </Link>
        </div>
      </section>

      <section className="affiliations" aria-label="League affiliations">
        <h2>Affiliations</h2>
        <img src="/us-club-soccer.webp" alt="US Club Soccer" loading="lazy" />
        <img src="/norcal.webp" alt="NorCal Premier Soccer" loading="lazy" />
      </section>
    </>
  );
}
