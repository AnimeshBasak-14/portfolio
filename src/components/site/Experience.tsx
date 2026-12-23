import { timelineData } from "@/data/timeline";

const CarFromAbove = () => (
  <svg viewBox="0 0 28 56" width="28" height="56" aria-hidden="true">
    <rect x="2" y="1" width="24" height="54" rx="8" fill="#ffffff" />
    <path d="M6 35h16l-1.500 8h-13Z" fill="#0a0b0d" />
    <path d="M7 14h14l1 5H6Z" fill="#0a0b0d" />
    <path d="M5 53h5M18 53h5" stroke="#f5b62e" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/** The career as a road. A car drives the lane line as you scroll, where the browser supports it. */
export const Experience = () => (
  <section id="experience" className="road py-20 sm:py-28">
    <div className="shell">
      <h2 className="text-title font-extrabold">The road so far</h2>
      <div className="lane relative mt-12">
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-7">
          <div className="lane-line absolute inset-y-0 left-1/2 w-1 -translate-x-1/2" />
          <div className="lane-track absolute inset-0">
            <CarFromAbove />
          </div>
        </div>
        <ol className="pl-14 sm:pl-20">
          {timelineData.map((entry) => (
            <li key={`${entry.role}-${entry.year}`} className="grid gap-x-12 gap-y-2 pb-12 last:pb-0 lg:grid-cols-12">
              <p className="text-mute lg:col-span-3 lg:pt-0.5">{entry.year ?? "School years"}</p>
              <div className="lg:col-span-9">
                <h3 className="text-heading font-bold">{entry.role}</h3>
                {entry.organization && (
                  <p className="mt-1 text-soft">
                    {[entry.organization, entry.location].filter(Boolean).join(", ")}
                  </p>
                )}
                {entry.score && <p className="mt-2 text-lg font-bold text-lane">{entry.score} overall</p>}
                <p className="mt-3 max-w-measure text-soft">{entry.description}</p>
                {entry.certificateUrl && (
                  <a
                    href={entry.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link mt-3 inline-block"
                    aria-label={`Certificate for ${entry.role}`}
                  >
                    Certificate
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);
