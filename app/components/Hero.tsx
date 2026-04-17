"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const LINES = ["Pest Problem?", "Gone in One Visit.", "Guaranteed."];

export default function Hero() {
  let wordIndex = 0;

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[var(--color-brand)]">
      {/* Background image at 15% opacity */}
      <Image
        src="/hero.png"
        alt=""
        fill
        priority
        style={{ objectFit: "cover", objectPosition: "center", opacity: 0.15 }}
        aria-hidden="true"
      />

      {/* Navy tint overlay */}
      <div className="absolute inset-0 bg-[#0A3296]/60" aria-hidden="true" />

      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32 md:py-40">
        <div className="max-w-3xl">
          {/* Per-word animated headline */}
          <h1 className="mb-6 font-[family-name:var(--font-barlow-condensed)] text-6xl font-bold uppercase leading-none tracking-tight text-white sm:text-7xl lg:text-8xl">
            {LINES.map((line, li) => (
              <span key={li} className="block">
                {line.split(" ").map((word) => {
                  const idx = wordIndex++;
                  return (
                    <span
                      key={idx}
                      className="mr-[0.22em] inline-block overflow-hidden"
                    >
                      <motion.span
                        className="inline-block"
                        initial={{ y: 60, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          delay: idx * 0.06,
                          duration: 0.7,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          {/* Subheadline */}
          <motion.p
            className="mb-8 max-w-xl font-[family-name:var(--font-dm-sans)] text-lg font-normal leading-relaxed text-white/85 md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            North London&rsquo;s trusted pest control team &mdash; same-day callouts,
            discreet unmarked vans, 100% satisfaction.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.78, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="tel:08009752736"
              className="btn-slide inline-flex items-center justify-center gap-2 rounded-md bg-white px-7 py-3.5 font-[family-name:var(--font-dm-sans)] text-base font-medium text-[var(--color-brand)] shadow-md transition-colors"
              style={{ "--tw-shadow": "0 4px 20px rgba(0,0,0,0.25)" } as React.CSSProperties}
            >
              <PhoneIcon />
              Call 0800 975 2736
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-white px-7 py-3.5 font-[family-name:var(--font-dm-sans)] text-base font-medium text-white transition-colors hover:bg-white hover:text-[var(--color-brand)]"
            >
              Request a Callback
            </a>
          </motion.div>

          {/* Trust signal */}
          <motion.p
            className="mt-7 font-[family-name:var(--font-dm-sans)] text-sm font-medium text-white/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95, duration: 0.6 }}
          >
            ★ Trusted by North London homes and businesses for 15+ years
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.79a16 16 0 0 0 6.29 6.29l1.88-1.88a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
