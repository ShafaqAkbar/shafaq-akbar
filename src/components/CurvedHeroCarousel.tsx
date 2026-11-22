import { useEffect, useRef } from 'react';
import { SOCIAL_MEDIA_SAMPLES } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

// Repeat 2x (12 cards total) so the curved ring fills ultra-wide viewports seamlessly
const CAROUSEL_ITEMS = [...SOCIAL_MEDIA_SAMPLES, ...SOCIAL_MEDIA_SAMPLES];

export function CurvedHeroCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let offset = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const container = containerRef.current;
      if (container) {
        const width = container.clientWidth || window.innerWidth;
        const isMobile = width < 640;
        const isTablet = width >= 640 && width < 1024;
        const cardWidth = isMobile ? 165 : isTablet ? 210 : 248;
        const gap = isMobile ? 18 : isTablet ? 22 : 28;
        const step = cardWidth + gap;
        const totalTrack = CAROUSEL_ITEMS.length * step;

        if (!mediaQuery.matches) {
          const speed = isPausedRef.current ? 14 : 46;
          offset = (offset + speed * dt) % totalTrack;
        }

        const halfTrack = totalTrack / 2;
        const radiusDenom = Math.max(360, width * 0.56);

        for (let i = 0; i < CAROUSEL_ITEMS.length; i++) {
          const el = cardRefs.current[i];
          if (!el) continue;

          // Wrap each card smoothly around center [-halfTrack, halfTrack]
          let x = ((i * step - offset) % totalTrack + totalTrack) % totalTrack;
          if (x > halfTrack) x -= totalTrack;

          const norm = x / radiusDenom;
          const clampedNorm = Math.max(-1.6, Math.min(1.6, norm));

          // Concave 3D curved wall matching the reference:
          // outer edges angle inward toward center and lift subtly
          const rotateY = -clampedNorm * 23;
          const translateZ = clampedNorm * clampedNorm * 105;
          const translateY = -clampedNorm * clampedNorm * 22;
          const opacity = Math.abs(norm) > 1.38 ? 0 : 1;

          el.style.transform = `translate3d(${x.toFixed(1)}px, ${translateY.toFixed(
            1,
          )}px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg)`;
          el.style.opacity = String(opacity);
          el.style.zIndex = String(Math.round(50 + Math.abs(clampedNorm) * 20));
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
      }}
      className="relative w-full h-[270px] sm:h-[330px] md:h-[370px] lg:h-[400px] overflow-hidden select-none"
      style={{
        perspective: '1150px',
        perspectiveOrigin: '50% 48%',
      }}
    >
      <div
        className="relative w-full h-full flex items-end justify-center pb-2"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {CAROUSEL_ITEMS.map((item, idx) => (
          <div
            key={`${item.src}-${idx}`}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="absolute bottom-0 w-[165px] sm:w-[210px] md:w-[248px] h-[230px] sm:h-[285px] md:h-[330px] lg:h-[355px] rounded-[20px] sm:rounded-[24px] overflow-hidden border border-[#D946EF]/30 bg-[#140D24] shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
            style={{
              willChange: 'transform',
              backfaceVisibility: 'hidden',
            }}
          >
            <ResilientImage
              src={item.src}
              alt={item.alt}
              fallbackLabel="Social Media Sample"
              className="w-full h-full object-cover object-top block"
            />
          </div>
        ))}
      </div>

      {/* Subtle bottom vignette blending cleanly into #0A0612 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0A0612] via-[#0A0612]/55 to-transparent z-[90]"
      />
    </div>
  );
}
