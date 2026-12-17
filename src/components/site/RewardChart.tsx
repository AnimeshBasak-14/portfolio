import { rewardComparison } from "@/data/research";

const format = (value: number) =>
  value.toLocaleString("en-US", { minimumFractionDigits: 1 }).replace("-", "\u2212");

/** Diverging bars on one shared scale, so a negative score reads as below zero rather than as a small bar. */
export const RewardChart = () => {
  const min = Math.min(0, ...rewardComparison.map(({ reward }) => reward));
  const max = Math.max(...rewardComparison.map(({ reward }) => reward));
  const span = max - min;
  const zero = (-min / span) * 100;

  return (
    <figure>
      <h3 className="text-heading font-bold">Average reward per episode</h3>
      <p className="mt-2 text-base text-mute">Higher means safer, smoother lane changes. Below zero means the car mostly failed.</p>
      <div className="relative mt-8 grid gap-7">
        {rewardComparison.map(({ policy, reward }) => {
          const width = (Math.abs(reward) / span) * 100;
          const negative = reward < 0;
          return (
            <div key={policy}>
              <p className="mb-2 flex justify-between text-lead">
                <span className={negative ? "text-mute" : "font-bold"}>{policy}</span>
                <span className={`tabular-nums ${negative ? "text-mute" : "font-bold"}`}>{format(reward)}</span>
              </p>
              <div className="relative h-11" aria-hidden="true">
                <span
                  className="absolute inset-y-0 rounded-sm"
                  style={{
                    left: `${negative ? zero - width : zero}%`,
                    width: `${width}%`,
                    background: negative ? "var(--mute)" : "var(--ink)",
                  }}
                />
                <span className="absolute -inset-y-1.5 w-0.5 bg-lane" style={{ left: `calc(${zero}% - 1px)` }} />
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-base text-mute" style={{ paddingLeft: `calc(${zero}% - 0.3rem)` }} aria-hidden="true">
        0
      </p>
      <figcaption className="mt-5 text-base text-soft">
        Over 5,000+ simulated episodes, TD3 completed more than 85% of its lane changes and finished each one about 20% faster.
      </figcaption>
    </figure>
  );
};
