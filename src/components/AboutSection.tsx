import { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Users, Landmark, ClipboardCheck, MapPin, Globe } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, LANGUAGES, PROFILE } from '../data/portfolioData';

const HIGHLIGHT_ICONS = [Briefcase, Users, Landmark, ClipboardCheck];

export default function AboutSection() {
  const [selectedId, setSelectedId] = useState<string>(ABOUT_HIGHLIGHTS[0].id);

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#111C30] py-16 text-[#F8FAFC] sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-[#D6B36A]/[0.05] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Narrative & Factual Profile Summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-[#D6B36A]">
              <span className="inline-block h-[2px] w-6 bg-gradient-to-r from-[#F3DC9F] to-[#D6B36A]" aria-hidden="true" />
              <span>EXECUTIVE PROFILE</span>
            </div>

            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl [text-wrap:balance]">
              About Me
            </h2>

            <p className="mt-5 text-[15px] leading-[1.75] text-[#CBD5E1]">
              {PROFILE.aboutIntro}
            </p>

            {/* Clean Structural Details */}
            <dl className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="inline-flex items-center gap-2 font-medium text-[#94A3B8] shrink-0">
                  <MapPin className="h-4 w-4 text-[#D6B36A]" aria-hidden="true" />
                  <span>Based In</span>
                </dt>
                <dd className="text-right font-semibold text-[#F8FAFC]">
                  {PROFILE.location}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-t border-white/[0.07] pt-4">
                <dt className="inline-flex items-center gap-2 font-medium text-[#94A3B8] shrink-0">
                  <Globe className="h-4 w-4 text-[#D6B36A]" aria-hidden="true" />
                  <span>Languages</span>
                </dt>
                <dd className="text-right font-semibold text-[#F8FAFC]">
                  {LANGUAGES.map((l) => `${l.language} (${l.proficiency})`).join(' · ')}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: 4 Interactive Professional Highlights */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-[var(--font-display)] text-sm font-semibold tracking-wide text-[#EBD091]">
                Core Professional Strengths
              </h3>
              <span className="text-xs text-[#94A3B8]">
                Select a highlight to inspect
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                const isSelected = selectedId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.18 }}
                    className={`group flex flex-col items-start rounded-xl border p-6 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B36A] ${
                      isSelected
                        ? 'border-[#D6B36A]/70 bg-[#080E1B]/90 shadow-[0_14px_34px_rgba(0,0,0,0.38)]'
                        : 'border-white/[0.08] bg-[#080E1B]/55 hover:border-[#D6B36A]/35 hover:bg-[#080E1B]/80'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-150 ${
                          isSelected
                            ? 'bg-gradient-to-br from-[#F3DC9F] to-[#D6B36A] text-[#080E1B]'
                            : 'bg-[#17253F] text-[#D6B36A] group-hover:bg-[#D6B36A] group-hover:text-[#080E1B]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-[var(--font-mono)] text-xs font-medium tabular-nums ${
                          isSelected ? 'text-[#D6B36A]' : 'text-[#94A3B8]/55'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <h4 className="mt-4 font-[var(--font-display)] text-base font-bold text-[#F8FAFC]">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]/85">
                      {item.description}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
