import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Handshake,
  MessageSquare,
  Headset,
  Users,
  FileSpreadsheet,
  Cloud,
  MonitorPlay,
  Search,
} from 'lucide-react';
import { COMPETENCIES, CompetencyItem } from '../data/portfolioData';

type SkillFilter = 'all' | 'client' | 'digital';

const SKILL_ICONS: Record<string, typeof Handshake> = {
  'sales-service': Handshake,
  'client-comm': MessageSquare,
  'customer-handling': Headset,
  'team-supervision': Users,
  'ms-office': FileSpreadsheet,
  'google-workspace': Cloud,
  'presentation-multimedia': MonitorPlay,
  'internet-research': Search,
};

export default function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('all');
  const [selectedSkill, setSelectedSkill] = useState<CompetencyItem>(COMPETENCIES[0]);

  const filtered =
    filter === 'all'
      ? COMPETENCIES
      : COMPETENCIES.filter((item) => item.category === filter);

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#111C30] py-16 text-[#F8FAFC] sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#D6B36A]/[0.05] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-[#D6B36A]">
              <span className="inline-block h-[2px] w-6 bg-gradient-to-r from-[#F3DC9F] to-[#D6B36A]" aria-hidden="true" />
              <span>CAPABILITIES & TOOLS</span>
            </div>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl [text-wrap:balance]">
              Core Competencies
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]/85 sm:text-base">
              Practical strengths developed across frontline banking support, corporate sales outreach, and daily office operations.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter competencies"
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-white/10 bg-[#080E1B] p-1.5 md:self-auto"
          >
            {[
              { id: 'all' as SkillFilter, label: 'All Competencies' },
              { id: 'client' as SkillFilter, label: 'Client & Operations' },
              { id: 'digital' as SkillFilter, label: 'Digital & Office' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setFilter(tab.id);
                    const nextList =
                      tab.id === 'all'
                        ? COMPETENCIES
                        : COMPETENCIES.filter((c) => c.category === tab.id);
                    if (nextList.length > 0 && !nextList.some((c) => c.id === selectedSkill.id)) {
                      setSelectedSkill(nextList[0]);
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
        </div>

        {/* Interactive Luxury Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((skill) => {
            const Icon = SKILL_ICONS[skill.id] || Handshake;
            const isSelected = selectedSkill.id === skill.id;
            return (
              <motion.button
                key={skill.id}
                type="button"
                onClick={() => setSelectedSkill(skill)}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.16 }}
                className={`group flex flex-col items-start rounded-xl border p-5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B36A] ${
                  isSelected
                    ? 'border-[#D6B36A]/70 bg-[#080E1B]/95 shadow-[0_14px_34px_rgba(0,0,0,0.4)]'
                    : 'border-white/[0.08] bg-[#080E1B]/55 hover:border-[#D6B36A]/35 hover:bg-[#080E1B]/80'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-150 ${
                      isSelected
                        ? 'bg-gradient-to-br from-[#F3DC9F] to-[#D6B36A] text-[#080E1B]'
                        : 'bg-[#17253F] text-[#D6B36A] group-hover:bg-[#D6B36A] group-hover:text-[#080E1B]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-medium text-[#94A3B8]">
                    {skill.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-4 font-[var(--font-display)] text-base font-bold text-[#F8FAFC]">
                  {skill.name}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]/80">
                  {skill.summary}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Competency Context Spotlight */}
        <div className="mt-6 rounded-xl border border-[#D6B36A]/35 bg-[#080E1B]/90 px-6 py-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#D6B36A] uppercase">
                Practical Application · {selectedSkill.categoryLabel}
              </p>
              <h3 className="mt-1 font-[var(--font-display)] text-lg font-bold text-[#F8FAFC]">
                {selectedSkill.name}
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-[#CBD5E1]">
              {selectedSkill.context}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
