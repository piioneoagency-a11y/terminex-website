import FadeInView from "./FadeInView";

const areas = [
  "Islington",
  "Camden",
  "Hackney",
  "Haringey",
  "Enfield",
  "Barnet",
  "Waltham Forest",
  "Westminster",
];

export default function Coverage() {
  return (
    <section className="bg-[var(--color-surface)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <FadeInView>
          <h2 className="mb-3 font-[family-name:var(--font-barlow-condensed)] text-4xl font-bold text-[var(--color-text)] md:text-5xl">
            Areas We Cover
          </h2>
          <p className="mb-10 font-[family-name:var(--font-dm-sans)] text-base text-[var(--color-text-muted)] md:text-lg">
            Based in North London, serving homes and businesses across the capital.
          </p>
        </FadeInView>

        <FadeInView delay={0.05}>
          <ul
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
            role="list"
          >
            {areas.map((area) => (
              <li
                key={area}
                className="rounded-lg border border-[rgba(10,50,150,0.10)] bg-white px-5 py-4 text-center font-[family-name:var(--font-dm-sans)] text-sm font-medium text-[var(--color-brand)]"
              >
                {area}
              </li>
            ))}
          </ul>
        </FadeInView>

        <FadeInView delay={0.1}>
          <p className="mt-8 font-[family-name:var(--font-dm-sans)] text-sm text-[var(--color-text-muted)]">
            Not sure if you&rsquo;re in our patch?{" "}
            <a
              href="tel:08009752736"
              className="font-medium text-[var(--color-brand)] underline underline-offset-2 hover:text-[var(--color-brand-dark)]"
            >
              Call 0800 975 2736
            </a>{" "}
            &mdash; we probably are.
          </p>
        </FadeInView>
      </div>
    </section>
  );
}
