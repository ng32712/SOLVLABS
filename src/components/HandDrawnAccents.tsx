/**
 * Playful geometric studio accents inspired by bold editorial layouts,
 * rendered strictly in SOLVLABS's navy, electric blue, and pale blue palette.
 * All accents are purely decorative (aria-hidden="true").
 */

export function SparkleStar({
  className = '',
  color = '#20B486',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
    >
      <path
        d="M32 2C33.8 19.6 44.4 30.2 62 32C44.4 33.8 33.8 44.4 32 62C30.2 44.4 19.6 33.8 2 32C19.6 30.2 30.2 19.6 32 2Z"
        fill={color}
      />
      <path
        d="M11 10C11.5 14.5 14 17 18.5 17.5C14 18 11.5 20.5 11 25C10.5 20.5 8 18 3.5 17.5C8 17 10.5 14.5 11 10Z"
        fill={color}
        opacity="0.55"
      />
    </svg>
  );
}

export function AsteriskBurst({
  className = '',
  color = '#20B486',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 56 56"
      fill="none"
      className={className}
    >
      <path
        d="M28 5V51M5 28H51M11.7 11.7L44.3 44.3M44.3 11.7L11.7 44.3"
        stroke={color}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandDrawnUnderline({
  className = '',
  color = '#20B486',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 16"
      fill="none"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        d="M3 10.5C48 4.2 132 2.4 237 9.8"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 13.5C82 10.2 146 9.8 212 12.6"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
    </svg>
  );
}

export function InlineArrowPill({
  className = '',
}: {
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center align-middle rounded-full bg-[#20B486] text-[#101A2C] px-4 sm:px-5 h-[0.76em] -mt-[0.12em] mx-1.5 sm:mx-2.5 shadow-[0_6px_18px_-8px_rgba(32,180,134,0.65)] ${className}`}
    >
      <svg
        viewBox="0 0 28 16"
        fill="none"
        className="w-[0.65em] h-[0.38em]"
      >
        <path
          d="M2 8H25M18 2L25.5 8L18 14"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function OvalHighlight({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-block rounded-full border-[1.75px] border-[#20B486] bg-[#E6F7F1]/60 px-3.5 py-0.5 leading-[1.15] ${className}`}
    >
      {children}
    </span>
  );
}

export function HandDrawnLoopArrow({
  className = '',
  color = '#20B486',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 72 48"
      fill="none"
      className={className}
    >
      <path
        d="M4 34C22 36 32 10 22 8C12 6 12 28 36 28C48 28 58 24 66 19"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M57 16L67 18.5L61.5 27"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
