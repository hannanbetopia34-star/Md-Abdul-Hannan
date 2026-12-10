import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, Calendar, ChevronDown, MapPin, CheckCircle2, ExternalLink } from 'lucide-react';
import { EXPERIENCE_ROLES, ExperienceCategory } from '../data/portfolioData';

const FILTER_TABS: { id: ExperienceCategory; label: string }[] = [
  { id: 'all', label: 'All Roles' },
  { id: 'sales', label: 'Sales & Corporate' },
  { id: 'banking', label: 'Banking Support' },
  { id: 'leadership', label: 'Teaching & Supervision' },
];

export default function ExperienceTimeline() {
  const [filter, setFilter] = useState<ExperienceCategory>('all');
  const [expandedIds, setExpandedIds] = useState<string[]>([
    EXPERIENCE_ROLES[0].id,
    EXPERIENCE_ROLES[1].id,
  ]);

  const filteredRoles =
    filter === 'all'
      ? EXPERIENCE_ROLES
      : EXPERIENCE_ROLES.filter((role) => role.category === filter);

  const toggleRole = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = filteredRoles.every((r) => expandedIds.includes(r.id));

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(filteredRoles.map((r) => r.id));
    }
  };

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#080E1B] py-16 text-[#F8FAFC] sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[-8%] h-96 w-96 rounded-full bg-[#3B82F6]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-[#D6B36A]">
              <span className="inline-block h-[2px] w-6 bg-gradient-to-r from-[#F3DC9F] to-[#D6B36A]" aria-hidden="true" />
              <span>CAREER PROGRESSION</span>
            </div>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl [text-wrap:balance]">
              Professional Experience
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]/85 sm:text-base">
              An interactive career timeline spanning corporate sales, banking-process customer service, classroom teaching, and operational supervision.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggleAll}
              className="rounded-lg border border-white/15 bg-[#111C30] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#D6B36A]/50 hover:text-[#D6B36A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>

        {/* Interactive Filter Segmented Control */}
        <div
          role="tablist"
          aria-label="Filter career roles by domain"
          className="mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#111C30] p-1.5"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setFilter(tab.id);
                  const matching =
                    tab.id === 'all'
                      ? EXPERIENCE_ROLES
                      : EXPERIENCE_ROLES.filter((r) => r.category === tab.id);
                  if (matching.length > 0 && !expandedIds.includes(matching[0].id)) {
                    setExpandedIds((prev) => [...prev, matching[0].id]);
                  }
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#EBD091] via-[#D6B36A] to-[#C29A49] text-[#080E1B] shadow-xs'
                    : 'text-[#CBD5E1]/80 hover:bg-white/[0.06] hover:text-[#F8FAFC]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Vertical Career Timeline */}
        <div className="relative mt-10 pl-6 sm:pl-10">
          {/* Vertical Spine Rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[11px] w-[2px] bg-gradient-to-b from-[#D6B36A] via-[#3B82F6]/45 to-white/10 sm:left-[15px]"
          />

          <div className="space-y-6">
            {filteredRoles.map((item) => {
              const isExpanded = expandedIds.includes(item.id);
              return (
                <div key={item.id} className="relative">
                  {/* Timeline Node Marker */}
                  <button
                    type="button"
                    aria-label={`Toggle ${item.role} details`}
                    onClick={() => toggleRole(item.id)}
                    className={`absolute -left-6 top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors duration-150 sm:-left-10 sm:h-8 sm:w-8 cursor-pointer ${
                      item.isCurrent
                        ? 'border-[#D6B36A] bg-[#080E1B] shadow-[0_0_0_4px_rgba(214,179,106,0.22)]'
                        : isExpanded
                        ? 'border-[#D6B36A]/80 bg-[#111C30]'
                        : 'border-white/25 bg-[#111C30] hover:border-[#D6B36A]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        item.isCurrent
                          ? 'bg-[#D6B36A]'
                          : isExpanded
                          ? 'bg-[#F3DC9F]'
                          : 'bg-white/45'
                      }`}
                    />
                  </button>

                  {/* Timeline Card */}
                  <div
                    className={`overflow-hidden rounded-xl border bg-[#111C30] transition-all duration-200 ${
                      isExpanded
                        ? 'border-[#D6B36A]/55 shadow-[0_14px_38px_rgba(0,0,0,0.45)]'
                        : 'border-white/[0.08] hover:border-white/20'
                    }`}
                  >
                    <div className="flex w-full flex-col gap-3 p-5 transition-colors hover:bg-[#17253F]/45 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#60A5FA]">
                          <span>{item.categoryLabel}</span>
                          <span className="text-white/20" aria-hidden="true">·</span>
                          <span className="font-[var(--font-mono)] text-[#CBD5E1]/75 tabular-nums">
                            {item.duration}
                          </span>
                          {item.isCurrent && (
                            <>
                              <span className="text-white/20" aria-hidden="true">·</span>
                              <span className="font-semibold text-[#D6B36A]">Current Position</span>
                            </>
                          )}
                        </div>

                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => toggleRole(item.id)}
                          className="mt-1.5 block text-left font-[var(--font-display)] text-lg font-bold text-[#F8FAFC] transition-colors hover:text-[#D6B36A] sm:text-xl cursor-pointer"
                        >
                          {item.role}
                        </button>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#CBD5E1]">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#F8FAFC]">
                            <Building2 className="h-4 w-4 text-[#D6B36A]" aria-hidden="true" />
                            <span>
                              {item.organization}
                              {item.subUnit ? ` — ${item.subUnit}` : ''}
                            </span>
                            {item.website && (
                              <a
                                href={item.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit ${item.organization} website`}
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#D6B36A] underline decoration-[#D6B36A]/50 underline-offset-4 transition-colors hover:text-[#F8FAFC]"
                              >
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                <span>kodevio.com</span>
                              </a>
                            )}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                            <MapPin className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                            <span>{item.location}</span>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end shrink-0">
                        <span className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-xs font-medium text-[#CBD5E1]/85 tabular-nums">
                          <Calendar className="h-3.5 w-3.5 text-[#D6B36A]" aria-hidden="true" />
                          <span>{item.period}</span>
                        </span>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => toggleRole(item.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#EBD091] transition-colors hover:text-[#F8FAFC] cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide Details' : 'View Responsibilities'}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-white/[0.08] bg-[#080E1B]/55 px-5 py-5 sm:px-6">
                            <p className="text-sm leading-relaxed text-[#CBD5E1]">
                              {item.summary}
                            </p>

                            <div className="mt-4">
                              <h4 className="text-xs font-semibold tracking-wider text-[#D6B36A] uppercase">
                                Key Responsibilities
                              </h4>
                              <ul className="mt-2.5 space-y-2">
                                {item.responsibilities.map((point) => (
                                  <li
                                    key={point}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1]/90"
                                  >
                                    <CheckCircle2
                                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B36A]"
                                      aria-hidden="true"
                                    />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/[0.08] pt-3.5 text-xs text-[#94A3B8]">
                              <span className="font-semibold text-[#F8FAFC]">Focus Areas:</span>
                              <span>{item.appliedSkills.join(' · ')}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
