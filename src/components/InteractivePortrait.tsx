import { useState, useEffect, useRef, PointerEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'motion/react';
import { Expand, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function InteractivePortrait() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLButtonElement | null>(null);

  // Normalized pointer coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for luxury tactile feel
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 18, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 18, mass: 0.6 });

  // 3D rotation angles
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  // Parallax shifts for background glow & architectural backplate
  const glowX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);
  const backplateX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const backplateY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  // Dynamic specular glass sheen position (0% to 100%)
  const sheenX = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], [15, 85]);
  const sheenGradient = useMotionTemplate`radial-gradient(360px circle at ${sheenX}% ${sheenY}%, rgba(246, 226, 168, 0.16), rgba(59, 130, 246, 0.06) 40%, transparent 72%)`;

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const yPct = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <>
      <div className="relative flex w-full items-center justify-center py-2 lg:h-full">
        {/* Layer 0: Parallax Ambient Luxury Halo */}
        <motion.div
          aria-hidden="true"
          style={{ x: glowX, y: glowY }}
          className="pointer-events-none absolute inset-4 rounded-3xl bg-gradient-to-tr from-[#D6B36A]/20 via-[#3B82F6]/12 to-[#F3DC9F]/15 blur-2xl"
        />

        {/* Smooth Floating Perspective Stage */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ perspective: 1200 }}
          className="relative w-full max-w-[400px] lg:h-full lg:max-w-none"
        >
          {/* Layer 1: Recessed 3D Architectural Backplate */}
          <motion.div
            aria-hidden="true"
            style={{ x: backplateX, y: backplateY }}
            className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-[#D6B36A]/30 bg-[#111C30]/70 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          />

          {/* Layer 2: Main 3D Interactive Card */}
          <motion.button
            ref={cardRef}
            type="button"
            aria-label="Open full-screen portrait preview"
            onClick={() => setLightboxOpen(true)}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setIsHovered(true);
            }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            whileTap={{ scale: 0.98 }}
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="group relative block w-full overflow-hidden rounded-2xl p-[1.5px] text-left shadow-[0_28px_68px_rgba(0,0,0,0.62)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B36A] lg:h-full lg:min-h-[460px] cursor-pointer"
          >
            {/* Uniform Rotating Metallic Border (oversized square so edges never clip) */}
            <div
              aria-hidden="true"
              className="shopbridge-glow-ring pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[180%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,rgba(246,226,168,0.95),rgba(59,130,246,0.5),rgba(17,28,48,0.35),rgba(214,179,106,0.95))]"
            />

            {/* Inner Framed Portrait Surface */}
            <div className="relative h-full w-full overflow-hidden rounded-[14.5px] bg-[#080E1B]">
              {!imageError ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Md. Abdul Hannan — Sales Executive and Customer Service Professional"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className={`h-[400px] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-[450px] lg:h-full ${
                    isHovered ? 'scale-[1.035]' : 'scale-100'
                  }`}
                />
              ) : (
                <div className="flex h-[400px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#080E1B] to-[#111C30] p-8 text-center text-[#F8FAFC] sm:h-[450px] lg:h-full">
                  <span className="font-[var(--font-display)] text-4xl font-bold tracking-wider text-[#D6B36A]">
                    {PROFILE.initials}
                  </span>
                  <span className="mt-3 text-sm font-medium text-[#F8FAFC]/85">
                    {PROFILE.displayName}
                  </span>
                </div>
              )}

              {/* Subtle Bottom Atmospheric Vignette for Floating HUD Contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#080E1B]/95 via-[#080E1B]/55 to-transparent"
              />

              {/* Layer 3: Dynamic Glass Specular Sheen on Hover */}
              <motion.div
                aria-hidden="true"
                style={{ background: sheenGradient }}
                className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                  isHovered ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Layer 4A: Floating 3D Zoom Affordance */}
              <div
                style={{ transform: 'translateZ(28px)' }}
                className="pointer-events-none absolute top-3.5 right-3.5"
              >
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#080E1B]/75 px-3 py-1.5 text-[11px] font-semibold text-[#F8FAFC] shadow-lg backdrop-blur-md transition-all duration-200 group-hover:border-[#D6B36A]/70 group-hover:bg-[#080E1B]/95">
                  <Expand className="h-3.5 w-3.5 text-[#D6B36A]" aria-hidden="true" />
                  <span className="hidden sm:inline">View Portrait</span>
                  <span className="sm:hidden">Tap to Zoom</span>
                </span>
              </div>

              {/* Layer 4B: Floating 3D Glass Availability Bar */}
              <div
                style={{ transform: 'translateZ(32px)' }}
                className="pointer-events-none absolute inset-x-3.5 bottom-3.5"
              >
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-[#080E1B]/80 px-4 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors duration-200 group-hover:border-[#D6B36A]/45">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.14em] text-[#D6B36A] uppercase">
                      Availability
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#F8FAFC] sm:text-sm">
                      {PROFILE.availability}
                    </p>
                  </div>
                  <span className="font-[var(--font-mono)] text-[11px] font-medium text-[#CBD5E1]/90 tabular-nums shrink-0">
                    Dhaka · BD
                  </span>
                </div>
              </div>
            </div>
          </motion.button>
        </motion.div>
      </div>

      {/* Full-Screen Blurred Lightbox Viewer */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen portrait of Md. Abdul Hannan"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080E1B]/88 p-4 backdrop-blur-xl sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              aria-label="Close portrait lightbox"
              onClick={() => setLightboxOpen(false)}
              className="fixed top-4 right-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-[#111C30]/95 text-[#F8FAFC] shadow-lg transition-colors hover:border-[#D6B36A] hover:text-[#D6B36A] sm:top-6 sm:right-6 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.86, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#D6B36A]/45 bg-[#080E1B] shadow-[0_32px_90px_rgba(0,0,0,0.78)]"
            >
              <img
                src={PROFILE.portraitUrl}
                alt="Md. Abdul Hannan — Full Resolution Portrait"
                referrerPolicy="no-referrer"
                className="max-h-[76vh] w-auto object-contain"
              />
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#111C30] px-5 py-3.5">
                <div>
                  <p className="font-[var(--font-display)] text-sm font-bold text-[#F8FAFC]">
                    {PROFILE.fullName}
                  </p>
                  <p className="text-xs text-[#D6B36A]">
                    {PROFILE.title}
                  </p>
                </div>
                <span className="text-xs text-[#CBD5E1]/75">
                  Press ESC or click outside to close
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
