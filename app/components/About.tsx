import Image from "next/image";
import FadeInView from "./FadeInView";

const stats = [
  "15+ Years Experience",
  "Same-Day Response",
  "Fully Insured",
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          {/* Text column */}
          <FadeInView direction="left">
            <div>
              <h2 className="mb-5 font-[family-name:var(--font-barlow-condensed)] text-4xl font-bold leading-tight text-[var(--color-text)] md:text-5xl">
                North London&rsquo;s Pest Control Specialists
              </h2>
              <p className="mb-8 font-[family-name:var(--font-dm-sans)] text-base leading-relaxed text-[var(--color-text-muted)] md:text-lg">
                Terminex has been keeping North London homes and businesses pest-free
                for over 15 years. From a single mouse in the kitchen to a full
                commercial infestation, our licensed technicians respond fast, work
                discreetly, and don&rsquo;t leave until the job is done. No contracts,
                no surprise fees, no fuss.
              </p>
              {/* Stat pills */}
              <ul className="flex flex-wrap gap-3" role="list">
                {stats.map((stat) => (
                  <li
                    key={stat}
                    className="rounded-full border border-[rgba(10,50,150,0.15)] bg-[var(--color-surface)] px-4 py-2 font-[family-name:var(--font-dm-sans)] text-sm font-medium text-[var(--color-brand)]"
                  >
                    {stat}
                  </li>
                ))}
              </ul>
            </div>
          </FadeInView>

          {/* Image column */}
          <FadeInView direction="right" delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/about.png"
                alt="Terminex pest control technician at work in North London"
                fill
                style={{ objectFit: "cover", objectPosition: "center" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
