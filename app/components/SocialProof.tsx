const badges = [
  "Fully Insured",
  "Licensed Technicians",
  "15+ Years in Business",
  "Same-Day Callouts",
];

export default function SocialProof() {
  return (
    <div className="border-y border-[rgba(10,50,150,0.10)] bg-[var(--color-surface)]">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <ul
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:gap-x-12"
          role="list"
        >
          {badges.map((badge) => (
            <li
              key={badge}
              className="flex items-center gap-2 font-[family-name:var(--font-dm-sans)] text-sm font-medium text-[var(--color-brand)]"
            >
              <CheckIcon />
              {badge}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 text-[var(--color-brand)]"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
