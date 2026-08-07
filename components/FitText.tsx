
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

interface FitTextProps {
  children: string;
  className?: string;
  /**
   * Upper bound expressed in viewport width units, so short words keep the
   * intended display size instead of stretching to fill the container.
   */
  maxVw?: number;
  /** Same, for viewports below the `md` breakpoint. Defaults to maxVw. */
  maxVwMobile?: number;
  minFontSize?: number;
}

/** Font size used purely for measurement; the ratio is what matters. */
const REFERENCE_SIZE = 100;
/** Guards against sub-pixel rounding in scrollWidth pushing the last glyph out. */
const SAFETY = 0.995;
const MD_BREAKPOINT = 768;

/**
 * Scales a single line of display type down until it fits its parent's width.
 *
 * The oversized headings on this site are unbreakable single words inside an
 * `overflow-hidden` reveal mask, so anything too wide gets silently clipped
 * rather than wrapping. Measuring beats guessing a `vw` value per word: it
 * stays correct at every viewport and for any title added later.
 */
const FitText: React.FC<FitTextProps> = ({
  children,
  className = '',
  maxVw = 11,
  maxVwMobile,
  minFontSize = 24,
}) => {
  const textRef = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState<number | null>(null);

  const fit = useCallback(() => {
    const text = textRef.current;
    const container = text?.parentElement;
    if (!text || !container) return;

    const available = container.clientWidth;
    if (!available) return;

    // Measure the natural width at a known size, then scale by the ratio.
    text.style.fontSize = `${REFERENCE_SIZE}px`;
    const naturalWidth = text.scrollWidth;
    if (!naturalWidth) return;

    const viewportWidth = window.innerWidth;
    const cap = viewportWidth < MD_BREAKPOINT ? (maxVwMobile ?? maxVw) : maxVw;
    const maxFontSize = (viewportWidth * cap) / 100;

    const fitted = (available / naturalWidth) * REFERENCE_SIZE * SAFETY;
    const next = Math.max(minFontSize, Math.min(maxFontSize, fitted));

    text.style.fontSize = `${next}px`;
    setFontSize(next);
  }, [children, maxVw, maxVwMobile, minFontSize]);

  useLayoutEffect(fit, [fit]);

  useEffect(() => {
    const container = textRef.current?.parentElement;
    if (!container) return;

    const observer = new ResizeObserver(fit);
    observer.observe(container);
    window.addEventListener('resize', fit);

    // Web fonts land after first paint and change the metrics underneath us.
    document.fonts?.ready.then(fit).catch(() => undefined);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [fit]);

  return (
    <span
      ref={textRef}
      className={`inline-block whitespace-nowrap ${className}`}
      // Hidden until measured so the un-scaled size never flashes.
      style={fontSize ? { fontSize } : { visibility: 'hidden' }}
    >
      {children}
    </span>
  );
};

export default FitText;
