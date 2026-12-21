import { useEffect, useState } from 'react';
import { COMPANY_INFO } from '../data/siteContent';

/**
 * Clean, brief SOLVLABS loading screen using the Manrope SemiBold wordmark
 * and compact flask mark with #20B486 teal liquid accent on warm white #F8F9FC.
 *
 * - Renders only while the document is genuinely still loading.
 * - Transitions smoothly out and unmounts without artificial delays or fake progress.
 * - Respects prefers-reduced-motion and never blocks keyboard/screen-reader access.
 */
export function LoadingScreen() {
  const [visible, setVisible] = useState<boolean>(
    () => typeof document !== 'undefined' && document.readyState !== 'complete'
  );
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;

    let dismissed = false;
    let fadeTimer: number | undefined;
    let safetyTimer: number | undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      if (prefersReducedMotion) {
        setVisible(false);
        return;
      }
      setFading(true);
      fadeTimer = window.setTimeout(() => {
        setVisible(false);
      }, 280);
    };

    if (document.readyState === 'complete') {
      dismiss();
      return;
    }

    const handleLoad = () => dismiss();
    window.addEventListener('load', handleLoad, { once: true });

    // Safety cap so a slow external asset never leaves the loader visible
    safetyTimer = window.setTimeout(dismiss, 1400);

    return () => {
      window.removeEventListener('load', handleLoad);
      if (fadeTimer !== undefined) window.clearTimeout(fadeTimer);
      if (safetyTimer !== undefined) window.clearTimeout(safetyTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading SOLVLABS"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8F9FC] transition-opacity duration-300 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
    >
      <div className="flex flex-col items-center gap-4 px-6">
        {/* Wordmark lockup: compact flask mark + small Manrope SemiBold wordmark */}
        <div className="flex items-center gap-2.5">
          {/* Minimal inline flask SVG matching the SOLVLABS brand mark for instant frame-0 paint */}
          <svg
            width="24"
            height="26"
            viewBox="0 0 36 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            {/* Teal liquid accent */}
            <path
              d="M9.5 24.5H26.5L29.1 29.3C29.4 29.9 29 30.6 28.3 30.6H7.7C7 30.6 6.6 29.9 6.9 29.3L9.5 24.5Z"
              fill="#20B486"
            />
            {/* Deep navy geometric flask outline */}
            <path
              d="M12.5 5.5H23.5M14.5 5.5V14.2L5.6 29.2C4.7 30.7 5.8 32.6 7.5 32.6H28.5C30.2 32.6 31.3 30.7 30.4 29.2L21.5 14.2V5.5"
              stroke="#101A2C"
              strokeWidth="2.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Subtle internal angled line echoing the SOLVLABS emblem */}
            <path
              d="M11.6 19.5H17.8L20.8 24.5"
              stroke="#101A2C"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span className="font-wordmark font-semibold text-[1.25rem] sm:text-[1.4rem] tracking-[0.07em] text-[#101A2C] leading-none">
            {COMPANY_INFO.name}
          </span>
        </div>

        {/* Calm minimal loading track — no fake progress or percentages */}
        <div
          aria-hidden="true"
          className="relative w-20 h-[2px] rounded-full bg-[#101A2C]/12 overflow-hidden"
        >
          <div className="h-full w-1/2 rounded-full bg-[#20B486] loader-track-bar" />
        </div>
      </div>
    </div>
  );
}
