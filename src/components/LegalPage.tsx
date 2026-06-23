interface Section {
  heading: string;
  body: string[];
}

// Shared layout for the policy pages (privacy, terms, cookies, community).
export function LegalPage({
  eyebrow = 'Legal',
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow?: string;
  title: string;
  updated?: string;
  intro?: string;
  sections: Section[];
}) {
  return (
    <>
      <section className="hero">
        <div className="container center">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="hero-title">{title}</h1>
          {updated ? <p className="hero-note">Last updated {updated}</p> : null}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          {intro ? <p className="lead legal-intro">{intro}</p> : null}
          {sections.map((s, i) => (
            <div className="legal-section" key={s.heading}>
              <h2>
                {i + 1}. {s.heading}
              </h2>
              {s.body.map((p, j) => (
                <p className="muted" key={j}>
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
