import type { ReactNode } from "react";

type PageHeroProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export default function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <section className="hero" aria-labelledby="page-title">
      <div className="page-width">
        <p className="hero-eyebrow">West Sacramento Futbol Club</p>
        <h1 id="page-title">{title}</h1>
        <p>{description}</p>
        {children}
      </div>
    </section>
  );
}
