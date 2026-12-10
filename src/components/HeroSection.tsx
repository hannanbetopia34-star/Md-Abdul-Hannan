import { motion } from 'motion/react';
import { ArrowRight, Download, Eye, MapPin, Briefcase } from 'lucide-react';
import { CAREER_METRICS, PROFILE } from '../data/portfolioData';
import InteractivePortrait from './InteractivePortrait';

interface HeroSectionProps {
  onExploreExperience: () => void;
  onDownloadCv: () => void;
  onPreviewCv: () => void;
}

export default function HeroSection({
  onExploreExperience,
  onDownloadCv,
  onPreviewCv,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-[#080E1B] via-[#111C30] to-[#080E1B] text-[#F8FAFC]"
    >
      {/* Subtle Luxury Atmospheric Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-5%] h-[500px] w-[500px] rounded-full bg-[#3B82F6]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-24 h-[420px] w-[420px] rounded-full bg-[#D6B36A]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#F8FAFC_0.5px,transparent_0.5px)] [background-size:32px_32px] opacity-[0.035]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-16 lg:px-8 lg:pt-20 lg:pb-20">
        {/* 2-Column Split Grid */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Luxury Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            {/* Unboxed Brand Kicker */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-[0.16em] text-[#D6B36A]">
              <span className="inline-block h-[2px] w-7 bg-gradient-to-r from-[#F3DC9F] to-[#D6B36A]" aria-hidden="true" />
              <span>{PROFILE.kicker.toUpperCase()}</span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span className="tracking-normal font-medium text-[#CBD5E1]">
                {PROFILE.availability}
              </span>
            </div>

            <h1 className="mt-5 font-[var(--font-display)] text-4xl font-extrabold tracking-[-0.025em] sm:text-5xl lg:text-[3.55rem] lg:leading-[1.06] [text-wrap:balance]">
              <span className="bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#CBD5E1] bg-clip-text text-transparent drop-shadow-[0_2px_18px_rgba(255,255,255,0.12)]">
                MD. ABDUL{' '}
              </span>
              <span className="bg-gradient-to-r from-[#FFF0C2] via-[#D6B36A] to-[#B88B36] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(214,179,106,0.28)]">
                HANNAN
              </span>
            </h1>
            <div
              aria-hidden="true"
              className="mt-3 h-[2px] w-24 rounded-full bg-gradient-to-r from-[#D6B36A] via-[#F3DC9F] to-transparent"
            />

            <p className="mt-4 font-[var(--font-display)] text-lg font-semibold text-[#93C5FD] sm:text-xl">
              {PROFILE.title}
            </p>

            <p className="mt-4 font-[var(--font-display)] text-base font-medium italic text-[#EBD091] sm:text-lg [text-wrap:balance]">
              &ldquo;{PROFILE.heroQuote}&rdquo;
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-[#CBD5E1] sm:text-base">
              {PROFILE.heroIntro}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreExperience}
                className="inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#EBD091] via-[#D6B36A] to-[#C29A49] px-6 py-3.5 text-sm font-bold text-[#080E1B] shadow-[0_10px_28px_rgba(214,179,106,0.22)] transition-all duration-150 hover:brightness-105 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B36A]"
              >
                <span>Explore My Experience</span>
                <ArrowRight className="h-4 w-4 text-[#080E1B]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex items-center gap-2.5 rounded-lg border border-[#D6B36A]/35 bg-[#111C30]/85 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all duration-150 hover:border-[#D6B36A] hover:bg-[#17253F] hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B36A]"
              >
                <Download className="h-4 w-4 text-[#D6B36A]" aria-hidden="true" />
                <span>Download My CV</span>
              </button>
            </div>

            {/* Quiet Contextual Metadata Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-[#CBD5E1]/80">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D6B36A]" aria-hidden="true" />
                <span>Dhaka, Bangladesh</span>
              </span>
              <span className="text-white/20" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-[#D6B36A]" aria-hidden="true" />
                <span>
                  {PROFILE.currentRole} at{' '}
                  <a
                    href={PROFILE.currentCompanyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#F8FAFC] underline decoration-[#D6B36A]/55 underline-offset-4 transition-colors hover:text-[#D6B36A]"
                  >
                    {PROFILE.currentCompany}
                  </a>
                </span>
              </span>
              <span className="text-white/20" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onPreviewCv}
                className="inline-flex items-center gap-1.5 font-semibold text-[#EBD091] underline decoration-[#D6B36A]/50 underline-offset-4 transition-colors hover:text-[#F8FAFC] cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Preview CV Document</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Portrait & Lightbox */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center lg:col-span-5"
          >
            <InteractivePortrait />
          </motion.div>
        </div>

        {/* Full-Width Luxury Dark Proof Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#D6B36A]/20 bg-white/[0.07] backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
          {CAREER_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="bg-[#111C30]/90 px-5 py-4.5 transition-colors duration-150 hover:bg-[#17253F]"
            >
              <p className="font-[var(--font-display)] text-xl font-bold tracking-tight text-[#D6B36A] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#F8FAFC]">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]/75">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
