import FadeInView from "./FadeInView";

const reasons = [
  {
    icon: <LocationIcon />,
    title: "Local & Fast",
    description:
      "Based in North London, often on site the same day you call.",
  },
  {
    icon: <ShieldIcon />,
    title: "Licensed & Insured",
    description:
      "Every technician trained, vetted and DBS checked.",
  },
  {
    icon: <EyeOffIcon />,
    title: "Discreet Service",
    description:
      "Unmarked vans and uniformed staff. Neighbours won't know we're there.",
  },
  {
    icon: <TagIcon />,
    title: "No-Nonsense Pricing",
    description:
      "Clear quote before we start. No hidden fees, ever.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <FadeInView>
          <h2 className="mb-12 font-[family-name:var(--font-barlow-condensed)] text-4xl font-bold text-[var(--color-text)] md:text-5xl">
            Why Terminex
          </h2>
        </FadeInView>

        <div className="grid gap-6 sm:grid-cols-2">
          {reasons.map((reason, i) => (
            <FadeInView key={reason.title} delay={i * 0.08}>
              <div className="rounded-xl border border-[rgba(10,50,150,0.10)] bg-[var(--color-surface)] p-7">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-brand)]/10 text-[var(--color-brand)]">
                  {reason.icon}
                </div>
                <h3 className="mb-2 font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[var(--color-text)]">
                  {reason.title}
                </h3>
                <p className="font-[family-name:var(--font-dm-sans)] text-sm leading-relaxed text-[var(--color-text-muted)] md:text-base">
                  {reason.description}
                </p>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );
}

function TagIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
      <line x1="7" y1="7" x2="7.01" y2="7"/>
    </svg>
  );
}
