import type { ReactNode } from 'react';

// Photographic page header used on About, Mission, Contact and FAQ. A full-bleed
// image sits behind a left-weighted dark veil so the cream title stays legible,
// mirroring the home hero treatment.
export function PageHero({
  image,
  eyebrow,
  title,
  children,
}: {
  image: string;
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-media" aria-hidden="true">
        <img className="page-hero-img" src={image} alt="" />
        <div className="page-hero-veil" />
      </div>
      <div className="container page-hero-inner">
        <span className="eyebrow eyebrow--onphoto">{eyebrow}</span>
        <h1 className="page-hero-title">{title}</h1>
        {children}
      </div>
    </section>
  );
}
