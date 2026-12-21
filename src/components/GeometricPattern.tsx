interface PageBackgroundPatternProps {
  /** Visibility opacity (defaults to 0.06 = 6% visible). */
  opacity?: number;
  className?: string;
}

interface CardPatternOverlayProps {
  /** Visibility opacity (defaults to 0.10 = 10% visible). */
  opacity?: number;
  className?: string;
}

/** Image 1: Transparent vertical chevron strip strictly for the full page background. */
const PAGE_BG_PATTERN_SRC = '/assets/aistudio/image_ff10b9f3.png';

/** Image 2: Vertical 3-column geometric pattern strictly for the narrow colored cards. */
const CARD_PATTERN_SRC = '/assets/aistudio/image_138032d6.png';

/**
 * Fixed left-edge page background pattern (Image 1, native 136×615). Touches
 * the exact top and bottom of the viewport at its original proportions without
 * distorting/stretching vertically across tall pages or tiling piece by piece.
 * Uses contrast blending so it reads subtly dark on light sections and subtly
 * light on the dark navy footer.
 */
export function PageBackgroundPattern({
  opacity = 0.06,
  className = '',
}: PageBackgroundPatternProps) {
  return (
    <img
      src={PAGE_BG_PATTERN_SRC}
      alt=""
      aria-hidden="true"
      draggable={false}
      style={{ opacity }}
      className={`pointer-events-none select-none fixed top-0 left-0 bottom-0 h-full w-auto max-w-none brightness-0 invert mix-blend-difference ${className}`}
    />
  );
}

/**
 * Inverted white pattern overlay (Image 2) strictly for the narrow colored
 * cards on the Home page. Purely decorative and hidden from screen readers.
 */
export function CardPatternOverlay({
  opacity = 0.1,
  className = '',
}: CardPatternOverlayProps) {
  return (
    <img
      src={CARD_PATTERN_SRC}
      alt=""
      aria-hidden="true"
      draggable={false}
      style={{ opacity }}
      className={`pointer-events-none select-none absolute inset-0 w-full h-full object-fill invert mix-blend-screen ${className}`}
    />
  );
}
