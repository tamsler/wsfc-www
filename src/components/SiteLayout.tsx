import { type ReactNode, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const primaryItems = [
  { to: "/", label: "Home", icon: "home" },
  { to: "/coaches", label: "Coaches", icon: "groups" },
  { to: "/fees", label: "Fees", icon: "payments" },
  { to: "/fields", label: "Fields", icon: "location_on" },
];

const moreItems = [
  { to: "/tryouts", label: "Tryouts", icon: "sports_soccer" },
  { to: "/about", label: "About", icon: "info" },
  { to: "/code-of-conduct", label: "Code of Conduct", icon: "gavel" },
];

const navItems = [...primaryItems, ...moreItems];

function navClass({ isActive }: { isActive: boolean }) {
  return isActive ? "nav-link active" : "nav-link";
}

function ClubMark() {
  return (
    <Link to="/" className="club-mark">
      <img src="/wsfc.webp" alt="" />
      <span>West Sacramento <span>Futbol Club</span></span>
    </Link>
  );
}

type SiteLayoutProps = {
  children: ReactNode;
};

export default function SiteLayout({ children }: SiteLayoutProps) {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <header className="site-header">
        <div className="wrap header-row">
          <ClubMark />
          <nav aria-label="Main navigation" className="desktop-nav">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end className={navClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="theme-toggle"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <span aria-hidden="true" className="material-symbols-outlined">
                {theme === "dark" ? "light_mode" : "dark_mode"}
              </span>
            </button>
            <a className="btn-solid" href="mailto:info@westsacramentofc.org" aria-label="Contact Us">
              <span className="contact-label">Contact Us</span>
              <span aria-hidden="true" className="material-symbols-outlined">mail</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>{children}</main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-row">
            <ClubMark />
            <nav aria-label="Footer navigation">
              {navItems.map((item) => (
                <Link key={item.to} to={item.to}>{item.label}</Link>
              ))}
            </nav>
          </div>
          <div className="footer-row">
            <p>&copy; 2026 West Sacramento Futbol Club</p>
            <a href="mailto:info@westsacramentofc.org">info@westsacramentofc.org</a>
          </div>
        </div>
      </footer>

      <nav aria-label="Mobile navigation" className="mobile-nav">
        {primaryItems.map((item) => (
          <NavLink key={item.to} to={item.to} end className={navClass}>
            <span className="material-symbols-outlined" aria-hidden="true">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
        <button
          popoverTarget="more-links"
          className={navClass({ isActive: moreItems.some((item) => item.to === pathname) })}
        >
          <span className="material-symbols-outlined" aria-hidden="true">more_horiz</span>
          More
        </button>
        <div id="more-links" popover="auto">
          {moreItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={navClass}
              onClick={(event) => event.currentTarget.parentElement?.hidePopover()}
            >
              <span className="material-symbols-outlined" aria-hidden="true">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
