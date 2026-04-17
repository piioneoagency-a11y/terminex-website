import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-footer-bg)]" role="contentinfo">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Logo + tagline */}
          <div className="md:col-span-1">
            <Image
              src="/logo.png"
              alt="Terminex Professional Pest Control"
              width={180}
              height={60}
              className="h-auto w-[180px] object-contain brightness-0 invert"
            />
          </div>

          {/* Service area */}
          <div>
            <h3 className="mb-3 font-[family-name:var(--font-barlow-condensed)] text-base font-bold uppercase tracking-wider text-white">
              Service Area
            </h3>
            <p className="font-[family-name:var(--font-dm-sans)] text-sm leading-relaxed text-[var(--color-footer-text)]">
              Serving North London<br />
              N, NW &amp; EN postcodes
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 font-[family-name:var(--font-barlow-condensed)] text-base font-bold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-1.5 font-[family-name:var(--font-dm-sans)] text-sm text-[var(--color-footer-text)]" role="list">
              <li>
                <a
                  href="tel:08009752736"
                  className="transition-colors hover:text-white"
                >
                  Freephone: 0800 975 2736
                </a>
              </li>
              <li>
                <a
                  href="tel:02075038234"
                  className="transition-colors hover:text-white"
                >
                  Office: 020 7503 8234
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@terminex.co.uk"
                  className="transition-colors hover:text-white"
                >
                  info@terminex.co.uk
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="mb-3 font-[family-name:var(--font-barlow-condensed)] text-base font-bold uppercase tracking-wider text-white">
              Hours
            </h3>
            <ul className="space-y-1.5 font-[family-name:var(--font-dm-sans)] text-sm text-[var(--color-footer-text)]" role="list">
              <li>Mon&ndash;Fri: 8am&ndash;6pm</li>
              <li>Sat: 9am&ndash;4pm</li>
              <li className="text-white">Emergency callouts 24/7</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="font-[family-name:var(--font-dm-sans)] text-xs text-[var(--color-footer-text)]">
            &copy; 2026 Terminex Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
