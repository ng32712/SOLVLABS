/**
 * Signature 5-panel staggered vertical showcase featuring SOLVLABS's vibrant
 * studio palette: Coral (#FF6B5E), Deep Navy (#101A2C), Electric Blue (#3568F5),
 * Mint Green (#52D6B2), and Bright Yellow (#FFD84D).
 */
export function HeroShowcasePanels() {
  return (
    <div
      aria-label="Abstract software systems showcase"
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5 items-center max-w-6xl mx-auto"
    >
      {/* Panel 1 — Outer Left (Coral) */}
      <div className="hidden lg:flex items-center justify-center rounded-[28px] bg-[#FF6B5E] border-[1.75px] border-[#101A2C] aspect-[4/4.4] p-6 overflow-hidden transition-transform duration-300 hover:-translate-y-2 shadow-[0_18px_36px_-22px_rgba(255,107,94,0.65)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          fill="none"
          className="w-full h-full max-w-[116px]"
        >
          <rect x="12" y="44" width="96" height="32" rx="12" fill="#101A2C" />
          <rect x="21" y="52" width="16" height="16" rx="5" fill="#FFD84D" />
          <rect x="42" y="52" width="16" height="16" rx="5" fill="#FFFFFF" />
          <rect x="63" y="52" width="16" height="16" rx="5" fill="#52D6B2" />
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
            stroke="#52D6B2"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M36 80H84"
            stroke="#FFD84D"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="60" cy="34" r="12" fill="#3568F5" />
          <circle cx="60" cy="34" r="5" fill="#FFFFFF" />
          <rect x="12" y="98" width="24" height="20" rx="6" fill="#FF6B5E" />
          <rect x="84" y="98" width="24" height="20" rx="6" fill="#FFD84D" />
          <circle cx="60" cy="80" r="7" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Panel 3 — Centerpiece Tall (Electric Blue + Custom Connected Systems SVG) */}
      <div className="col-span-2 sm:col-span-1 rounded-[32px] bg-[#3568F5] border-[1.75px] border-[#101A2C] p-6 shadow-[0_26px_54px_-24px_rgba(53,104,245,0.65)] lg:aspect-[4/6.2] sm:aspect-[4/5.6] aspect-[4/3.6] flex items-center justify-center overflow-hidden transition-transform duration-300 hover:-translate-y-2">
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
            stroke="#EAF0FF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="6 6"
          />
          <path
            d="M136 68H90"
            stroke="#FFD84D"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M90 148V194H52"
            stroke="#52D6B2"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M90 194H132"
            stroke="#FF6B5E"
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
          <rect x="25" y="53" width="22" height="6" rx="3" fill="#3568F5" />
          <rect x="25" y="65" width="38" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="25" y="74" width="28" height="5" rx="2.5" fill="#52D6B2" />

          {/* Top right node card */}
          <rect
            x="108"
            y="36"
            width="56"
            height="58"
            rx="12"
            fill="#FFD84D"
            stroke="#101A2C"
            strokeWidth="3"
          />
          <circle cx="136" cy="59" r="11" fill="#101A2C" />
          <path
            d="M131 59L134.5 62.5L141.5 55.5"
            stroke="#52D6B2"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="120" y="77" width="32" height="6" rx="3" fill="#101A2C" fillOpacity="0.25" />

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
          <circle cx="57" cy="123" r="4" fill="#FF6B5E" />
          <circle cx="69" cy="123" r="4" fill="#FFD84D" />
          <circle cx="81" cy="123" r="4" fill="#52D6B2" />
          <rect x="53" y="135" width="74" height="7" rx="3.5" fill="#3568F5" />
          <rect x="53" y="147" width="52" height="6" rx="3" fill="#EAF0FF" fillOpacity="0.7" />

          {/* Bottom left module */}
          <rect
            x="18"
            y="182"
            width="58"
            height="48"
            rx="12"
            fill="#52D6B2"
            stroke="#101A2C"
            strokeWidth="3"
          />
          <rect x="29" y="196" width="12" height="22" rx="4" fill="#101A2C" />
          <rect x="45" y="203" width="12" height="15" rx="4" fill="#FFFFFF" />
          <rect x="61" y="193" width="7" height="25" rx="3.5" fill="#3568F5" />

          {/* Bottom right module */}
          <rect
            x="108"
            y="184"
            width="54"
            height="44"
            rx="12"
            fill="#FF6B5E"
            stroke="#101A2C"
            strokeWidth="3"
          />
          <circle cx="135" cy="206" r="10" fill="#FFFFFF" stroke="#101A2C" strokeWidth="2.5" />
          <circle cx="135" cy="206" r="4" fill="#101A2C" />

          {/* Small decorative sparkle dots */}
          <circle cx="90" cy="26" r="5" fill="#FFD84D" />
          <circle cx="90" cy="240" r="4" fill="#EAF0FF" />
        </svg>
      </div>

      {/* Panel 4 — Inner Right (Mint Green) */}
      <div className="hidden sm:flex items-center justify-center rounded-[28px] bg-[#52D6B2] border-[1.75px] border-[#101A2C] aspect-[4/5.2] p-6 overflow-hidden transition-transform duration-300 hover:-translate-y-2 shadow-[0_20px_42px_-24px_rgba(82,214,178,0.65)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 140"
          fill="none"
          className="w-full h-full max-w-[116px]"
        >
          <rect x="36" y="14" width="48" height="112" rx="16" fill="#101A2C" />
          <rect x="48" y="26" width="24" height="18" rx="6" fill="#FFD84D" />
          <circle cx="60" cy="64" r="10" fill="#FF6B5E" />
          <rect x="48" y="86" width="24" height="8" rx="4" fill="#FFFFFF" />
          <rect x="48" y="100" width="24" height="14" rx="5" fill="#3568F5" />
        </svg>
      </div>

      {/* Panel 5 — Outer Right (Bright Yellow) */}
      <div className="hidden lg:flex items-center justify-center rounded-[28px] bg-[#FFD84D] border-[1.75px] border-[#101A2C] aspect-[4/4.4] p-6 overflow-hidden transition-transform duration-300 hover:-translate-y-2 shadow-[0_18px_36px_-22px_rgba(255,216,77,0.75)]">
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
            stroke="#3568F5"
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
            stroke="#3568F5"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="60" r="14" fill="#101A2C" />
          <path
            d="M54 60L58.5 64.5L67 55.5"
            stroke="#52D6B2"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
