"use client";

import Image from "next/image";
import FadeInView from "./FadeInView";

interface Service {
  title: string;
  description: string;
  image: string;
  alt: string;
}

const services: Service[] = [
  {
    title: "Rats & Mice",
    description: "Humane, thorough rodent removal and proofing.",
    image: "/service4.png",
    alt: "Close-up of a rat — Terminex rodent removal North London",
  },
  {
    title: "Cockroaches & Insects",
    description: "Fast knockdown treatments that stay effective.",
    image: "/hero.png",
    alt: "Cockroach infestation — Terminex insect treatment North London",
  },
  {
    title: "Wasps & Bees",
    description: "Same-day nest removal across North London.",
    image: "/service3.png",
    alt: "Technician spraying for wasps and bees — Terminex North London",
  },
  {
    title: "Bedbugs",
    description: "Heat and chemical treatments, fully discreet.",
    image: "/service2.png",
    alt: "Technician applying bedbug treatment along skirting board",
  },
  {
    title: "Commercial Contracts",
    description: "Scheduled visits for restaurants, offices, landlords.",
    image: "/service5.jpg",
    alt: "Terminex commercial pest control van — North London",
  },
  {
    title: "Emergency Callouts",
    description: "Urgent? We can usually be with you within hours.",
    image: "/service1.png",
    alt: "Technician with backpack sprayer — Terminex emergency callout",
  },
];

const pills = ["No Long Contracts", "Discreet Unmarked Vans", "Fully Insured"];

export default function Services() {
  return (
    <section id="services" className="bg-[var(--color-surface)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <FadeInView>
          <h2 className="mb-10 font-[family-name:var(--font-barlow-condensed)] text-4xl font-bold text-[var(--color-text)] md:text-5xl">
            What We Handle
          </h2>
        </FadeInView>

        {/* Bento grid */}
        <FadeInView delay={0.05}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature card — Rats & Mice, col-span-2 on desktop */}
            <ServiceCard service={services[0]} imageHeight="h-[320px]" className="sm:col-span-2 lg:col-span-2" />

            {/* Card 2 */}
            <ServiceCard service={services[1]} imageHeight="h-[200px]" />

            {/* Cards 3–5 */}
            <ServiceCard service={services[2]} imageHeight="h-[200px]" />
            <ServiceCard service={services[3]} imageHeight="h-[200px]" />
            <ServiceCard service={services[4]} imageHeight="h-[200px]" />

            {/* Emergency — full-width banner row */}
            <ServiceCard service={services[5]} imageHeight="h-[200px]" className="sm:col-span-2 lg:col-span-3" />
          </div>
        </FadeInView>

        {/* Feature pills */}
        <FadeInView delay={0.1}>
          <ul className="mt-8 flex flex-wrap gap-3" role="list">
            {pills.map((pill) => (
              <li
                key={pill}
                className="rounded-full border border-[rgba(10,50,150,0.15)] bg-white px-4 py-2 font-[family-name:var(--font-dm-sans)] text-sm font-medium text-[var(--color-brand)]"
              >
                {pill}
              </li>
            ))}
          </ul>
        </FadeInView>

        {/* CTA */}
        <FadeInView delay={0.15}>
          <div className="mt-10">
            <a
              href="tel:08009752736"
              className="btn-slide inline-flex items-center gap-2 rounded-md bg-[var(--color-brand)] px-7 py-3.5 font-[family-name:var(--font-dm-sans)] text-base font-medium text-white"
            >
              Call 0800 975 2736
            </a>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  imageHeight,
  className = "",
}: {
  service: Service;
  imageHeight: string;
  className?: string;
}) {
  return (
    <article className={`service-card overflow-hidden rounded-xl ${className}`}>
      {/* Image with navy fallback */}
      <div className={`relative ${imageHeight} bg-[var(--color-brand)]`}>
        <Image
          src={service.image}
          alt={service.alt}
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onError={() => {/* fallback bg already applied */}}
        />
        {/* Subtle gradient for text legibility on tall cards */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent" aria-hidden="true" />
      </div>
      {/* Text */}
      <div className="bg-[var(--color-surface)] px-5 py-4">
        <h3 className="mb-1 font-[family-name:var(--font-barlow-condensed)] text-xl font-bold text-[var(--color-text)]">
          {service.title}
        </h3>
        <p className="font-[family-name:var(--font-dm-sans)] text-sm text-[var(--color-text-muted)]">
          {service.description}
        </p>
      </div>
    </article>
  );
}
