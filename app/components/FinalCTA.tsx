import FadeInView from "./FadeInView";

export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="bg-[var(--color-footer-bg)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 text-center">
        <FadeInView>
          <h2 className="mb-4 font-[family-name:var(--font-barlow-condensed)] text-5xl font-bold uppercase text-white md:text-6xl lg:text-7xl">
            Spotted Something?<br />Don&rsquo;t Wait.
          </h2>
        </FadeInView>

        <FadeInView delay={0.1}>
          <p className="mx-auto mb-10 max-w-xl font-[family-name:var(--font-dm-sans)] text-base leading-relaxed text-[var(--color-footer-text)] md:text-lg">
            The longer a pest problem sits, the worse it gets. One call and
            we&rsquo;ll handle it.
          </p>
        </FadeInView>

        <FadeInView delay={0.18}>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="tel:08009752736"
              className="btn-slide inline-flex items-center gap-2 rounded-md bg-white px-8 py-4 font-[family-name:var(--font-dm-sans)] text-base font-medium text-[var(--color-brand)] shadow-lg"
            >
              <PhoneIcon />
              Call 0800 975 2736
            </a>
            <a
              href="mailto:info@terminex.co.uk"
              className="font-[family-name:var(--font-dm-sans)] text-base font-medium text-[var(--color-footer-text)] transition-colors hover:text-white"
            >
              Or request a callback &rarr;
            </a>
          </div>
        </FadeInView>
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
