/** Flat drawing of the lane change. Holds the scene's place while it loads, and stands in for it without WebGL. */
export const RoadSketch = () => (
  <svg viewBox="0 0 600 600" className="h-full w-full" aria-hidden="true">
    <path d="M190 60h220l150 480H40Z" fill="#181f2c" />
    <path d="M190 60 40 540M410 60l150 480" stroke="#e2e8f0" strokeWidth="2" />
    <path d="M263 60 213 540" stroke="#f5b62e" strokeWidth="3" strokeDasharray="26 22" />
    <path d="M337 60l50 480" stroke="#94a3b8" strokeWidth="3" strokeDasharray="26 22" />
    <path d="M300 540C300 400 215 400 232 280S300 170 300 90" fill="none" stroke="#b8f3e4" strokeWidth="3" />
    <rect x="345" y="330" width="62" height="92" rx="10" fill="none" stroke="#ef4444" strokeWidth="3" />
    <rect x="205" y="250" width="54" height="80" rx="9" fill="none" stroke="#10b981" strokeWidth="3" />
  </svg>
);
