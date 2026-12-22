import { useEffect, useRef, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./Icon";

const clubLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Our Club" },
  { to: "/coaches", label: "Coaches" },
  { to: "/agm", label: "AGM", footerLabel: "AGM & Election" },
];

const familyLinks = [
  { to: "/tryouts", label: "Tryouts" },
  { to: "/fees", label: "Fees", footerLabel: "Program Fees" },
  { to: "/fields", label: "Fields", footerLabel: "Field Locations" },
  { to: "/code-of-conduct", label: "Code of Conduct" },
];

const navItems = [...clubLinks, ...familyLinks];

function ClubMark() {
  return (
    <Link to="/" className="club-mark">
      <img src="/wsfc-192.webp" alt="" width="172" height="192" />
      <span>West Sacramento <span>Futbol Club</span></span>
    </Link>
  );
}

type SiteLayoutProps = {
  children: ReactNode;
};

export default function SiteLayout({ children }: SiteLayoutProps) {
  const { pathname } = useLocation();
  const menuRef = useRef<HTMLElement>(null);

  // Browser Back and Forward change the page without a click inside the menu
  useEffect(() => {
    menuRef.current?.hidePopover();
  }, [pathname]);

  const links = (
    <>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          {item.label}
        </NavLink>
      ))}
      <a className="nav-link contact-link" href="mailto:info@westsacramentofc.org">
        Email Us <Icon name="mail" />
      </a>
    </>
  );

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <header className="site-header">
        <div className="wrap header-row">
          <ClubMark />
          <nav aria-label="Main navigation" className="desktop-nav">{links}</nav>
          <button className="menu-toggle" popoverTarget="site-menu">
            Menu <span aria-hidden="true" />
          </button>
          <nav
            ref={menuRef}
            id="site-menu"
            aria-label="Mobile navigation"
            popover="auto"
            onClick={(event) => event.currentTarget.hidePopover()}
          >
            <div className="menu-panel">{links}</div>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>{children}</main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-columns">
            <ClubMark />
            <nav aria-label="Club">
              <h2>Club</h2>
              {clubLinks.map((item) => (
                <Link key={item.to} to={item.to}>{item.footerLabel ?? item.label}</Link>
              ))}
            </nav>
            <nav aria-label="For families">
              <h2>For families</h2>
              {familyLinks.map((item) => (
                <Link key={item.to} to={item.to}>{item.footerLabel ?? item.label}</Link>
              ))}
            </nav>
            <div>
              <h2>Contact Us</h2>
              <a href="mailto:info@westsacramentofc.org">info@westsacramentofc.org</a>
              <a href="mailto:doc@westsacramentofc.org">Email our Director of Coaching</a>
            </div>
          </div>
          <p>&copy; {new Date().getFullYear()} West Sacramento Futbol Club</p>
        </div>
      </footer>
    </>
  );
}
