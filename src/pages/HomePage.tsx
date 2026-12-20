import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";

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
          <p className="hero-eyebrow">West Sacramento, California</p>
          <h1 id="hero-title">
            Develop.<br />
            Compete.<br />
            <span>Represent.</span>
          </h1>
          <p>Competitive youth soccer for girls and boys U09 through U19.</p>
          <div className="hero-actions">
            <a className="btn-hero-primary" href="mailto:doc@westsacramentofc.org">
              Join the Club <span aria-hidden="true">→</span>
            </a>
            <Link className="btn-hero-ghost" to="/tryouts">
              Tryout Info
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap club-story" aria-labelledby="why-heading">
        <div className="story-photo">
          <img src="/boys-action.webp" alt="A boy in a red West Sac uniform dribbles past a defender" width="1200" height="675" loading="lazy" />
        </div>
        <div className="story-copy">
          <h2 className="section-heading" id="why-heading">Why Families Choose WSFC</h2>
          <p>
            At West Sacramento Futbol Club, players train close to home and
            compete alongside teammates from their community.
          </p>
          <p>
            From U09 through U19, <Link to="/coaches">our coaches</Link> help
            players sharpen their technique, read the game and build character
            on and off the pitch.
          </p>
          <Link to="/about" className="story-link">About our club <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="wrap affiliations" aria-label="League affiliations">
        <h2>League affiliations</h2>
        <img src="/us-club-soccer.webp" alt="US Club Soccer" loading="lazy" />
        <img src="/norcal.webp" alt="NorCal Premier Soccer" loading="lazy" />
      </section>
    </>
  );
}
