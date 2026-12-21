/**
 * Signature 5-panel staggered vertical showcase unified strictly in SOLVLABS's
 * palette: Deep Navy (#101A2C), Teal Green (#20B486), Electric Blue (#3568F5),
 * and crisp Warm White / White (#F8F9FC / #FFFFFF).
 */
export function HeroShowcasePanels() {
  return (
    <div
      aria-label="Abstract software systems showcase"
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5 items-center max-w-6xl mx-auto"
    >
      {/* Panel 1 — Outer Left (Electric Blue) */}
      <div className="hidden lg:flex items-center justify-center rounded-[28px] bg-[#3568F5] border-[1.75px] border-[#101A2C] aspect-[4/4.4] p-6 overflow-hidden transition-transform duration-300 hover:-translate-y-2 shadow-[0_18px_36px_-22px_rgba(53,104,245,0.55)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          fill="none"
          className="w-full h-full max-w-[116px]"
        >
          <rect x="12" y="44" width="96" height="32" rx="12" fill="#101A2C" />
          <rect x="21" y="52" width="16" height="16" rx="5" fill="#FFFFFF" />
          <rect x="42" y="52" width="16" height="16" rx="5" fill="#E6F7F1" />
          <rect x="63" y="52" width="16" height="16" rx="5" fill="#20B486" />
          <rect x="84" y="52" width="16" height="16" rx="5" fill="#3568F5" />
          <circle cx="92" cy="28" r="8" fill="#101A2C" />
          <path d="M92 36V48" stroke="#101A2C" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Panel 2 — Inner Left (Deep Navy) */}
      <div className="hidden sm:flex items-center justify-center rounded-[28px] bg-[#101A2C] border-[1.75px] border-[#101A2C] aspect-[4/5.2] p-6 overflow-hidden transition-transform duration-300 hover:-translate-y-2 shadow-[0_20px_42px_-24px_rgba(16,26,44,0.55)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 140"
          fill="none"
          className="w-full h-full max-w-[120px]"
        >
          <path
            d="M22 108L60 36L98 108"
            stroke="#20B486"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M36 80H84"
            stroke="#3568F5"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="60" cy="34" r="12" fill="#20B486" />
          <circle cx="60" cy="34" r="5" fill="#FFFFFF" />
          <rect x="12" y="98" width="24" height="20" rx="6" fill="#3568F5" />
          <rect x="84" y="98" width="24" height="20" rx="6" fill="#E6F7F1" />
          <circle cx="60" cy="80" r="7" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Panel 3 — Centerpiece Tall (Teal Green + Custom Connected Systems SVG) */}
      <div className="col-span-2 sm:col-span-1 rounded-[32px] bg-[#20B486] border-[1.75px] border-[#101A2C] p-6 shadow-[0_26px_54px_-24px_rgba(32,180,134,0.6)] lg:aspect-[4/6.2] sm:aspect-[4/5.6] aspect-[4/3.6] flex items-center justify-center overflow-hidden transition-transform duration-300 hover:-translate-y-2">
        <svg
          role="img"
          aria-label="Abstract diagram of connected software panels, workflow steps, and a central system hub"
          viewBox="0 0 180 260"
          fill="none"
          className="w-full h-full max-w-[180px]"
        >
          {/* Connecting flow paths */}
          <path
            d="M44 68H90V116"
            stroke="#E6F7F1"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="6 6"
          />
          <path
            d="M136 68H90"
            stroke="#101A2C"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M90 148V194H52"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M90 194H132"
            stroke="#101A2C"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Top left node card */}
          <rect
            x="16"
            y="42"
            width="56"
            height="46"
            rx="12"
            fill="#FFFFFF"
            stroke="#101A2C"
            strokeWidth="3"
          />
          <rect x="25" y="53" width="22" height="6" rx="3" fill="#20B486" />
          <rect x="25" y="65" width="38" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="25" y="74" width="28" height="5" rx="2.5" fill="#3568F5" />

          {/* Top right node card */}
          <rect
            x="108"
            y="36"
            width="56"
            height="58"
            rx="12"
            fill="#EDF2FF"
            stroke="#101A2C"
            strokeWidth="3"
          />
          <circle cx="136" cy="59" r="11" fill="#3568F5" />
          <path
            d="M131 59L134.5 62.5L141.5 55.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="120" y="77" width="32" height="6" rx="3" fill="#101A2C" fillOpacity="0.22" />

          {/* Central hub window */}
          <rect
            x="40"
            y="108"
            width="100"
            height="56"
            rx="16"
            fill="#101A2C"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <circle cx="57" cy="123" r="4" fill="#3568F5" />
          <circle cx="69" cy="123" r="4" fill="#20B486" />
          <circle cx="81" cy="123" r="4" fill="#F8F9FC" />
          <rect x="53" y="135" width="74" height="7" rx="3.5" fill="#20B486" />
          <rect x="53" y="147" width="52" height="6" rx="3" fill="#E6F7F1" fillOpacity="0.7" />

          {/* Bottom left module */}
          <rect
            x="18"
            y="182"
            width="58"
            height="48"
            rx="12"
            fill="#E6F7F1"
            stroke="#101A2C"
            strokeWidth="3"
          />
          <rect x="29" y="196" width="12" height="22" rx="4" fill="#101A2C" />
          <rect x="45" y="203" width="12" height="15" rx="4" fill="#3568F5" />
          <rect x="61" y="193" width="7" height="25" rx="3.5" fill="#20B486" />

          {/* Bottom right module */}
          <rect
            x="108"
            y="184"
            width="54"
            height="44"
            rx="12"
            fill="#3568F5"
            stroke="#101A2C"
            strokeWidth="3"
          />
          <circle cx="135" cy="206" r="10" fill="#FFFFFF" stroke="#101A2C" strokeWidth="2.5" />
          <circle cx="135" cy="206" r="4" fill="#101A2C" />

          {/* Small decorative sparkle dots */}
          <circle cx="90" cy="26" r="5" fill="#FFFFFF" />
          <circle cx="90" cy="240" r="4" fill="#101A2C" />
        </svg>
      </div>

      {/* Panel 4 — Inner Right (Soft Electric Blue Tint) */}
      <div className="hidden sm:flex items-center justify-center rounded-[28px] bg-[#EDF2FF] border-[1.75px] border-[#101A2C] aspect-[4/5.2] p-6 overflow-hidden transition-transform duration-300 hover:-translate-y-2 shadow-[0_20px_42px_-24px_rgba(53,104,245,0.28)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 140"
          fill="none"
          className="w-full h-full max-w-[116px]"
        >
          <rect x="36" y="14" width="48" height="112" rx="16" fill="#101A2C" />
          <rect x="48" y="26" width="24" height="18" rx="6" fill="#3568F5" />
          <circle cx="60" cy="64" r="10" fill="#20B486" />
          <rect x="48" y="86" width="24" height="8" rx="4" fill="#FFFFFF" />
          <rect x="48" y="100" width="24" height="14" rx="5" fill="#E6F7F1" />
        </svg>
      </div>

      {/* Panel 5 — Outer Right (Soft Teal Tint) */}
      <div className="hidden lg:flex items-center justify-center rounded-[28px] bg-[#E6F7F1] border-[1.75px] border-[#101A2C] aspect-[4/4.4] p-6 overflow-hidden transition-transform duration-300 hover:-translate-y-2 shadow-[0_18px_36px_-22px_rgba(32,180,134,0.3)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          fill="none"
          className="w-full h-full max-w-[116px]"
        >
          <path
            d="M32 60C32 44.5 44.5 32 60 32C72.2 32 82.6 39.8 86.4 50.7"
            stroke="#101A2C"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M88 60C88 75.5 75.5 88 60 88C47.8 88 37.4 80.2 33.6 69.3"
            stroke="#20B486"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M80 49L87 52L89 44"
            stroke="#101A2C"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M40 71L33 68L31 76"
            stroke="#20B486"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="60" r="14" fill="#3568F5" />
          <path
            d="M54 60L58.5 64.5L67 55.5"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
