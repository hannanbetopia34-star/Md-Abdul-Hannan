import { Award, BookOpen, GraduationCap, Compass } from 'lucide-react';
import { EDUCATION_ITEMS, INTERESTS, LANGUAGES, TRAINING_ITEM } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-white/[0.08] bg-[#080E1B] py-16 text-[#F8FAFC] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-[#D6B36A]">
            <span className="inline-block h-[2px] w-6 bg-gradient-to-r from-[#F3DC9F] to-[#D6B36A]" aria-hidden="true" />
            <span>ACADEMIC & CERTIFICATION</span>
          </div>
          <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl [text-wrap:balance]">
            Education & Training
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Academic Qualifications */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#EBD091]">
              <GraduationCap className="h-4 w-4 text-[#D6B36A]" aria-hidden="true" />
              <span>Academic Qualifications</span>
            </div>

            <div className="divide-y divide-white/[0.08] overflow-hidden rounded-xl border border-white/[0.09] bg-[#111C30]">
              {EDUCATION_ITEMS.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col justify-between gap-3 p-5 transition-colors hover:bg-[#17253F]/65 sm:flex-row sm:items-center sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#60A5FA]">
                      <span className="font-[var(--font-mono)] tabular-nums">{edu.year}</span>
                      {edu.stream && (
                        <>
                          <span className="text-white/20" aria-hidden="true">·</span>
                          <span>{edu.stream} Stream</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1 font-[var(--font-display)] text-base font-bold text-[#F8FAFC] sm:text-lg">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-[#CBD5E1]/80">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <span className="text-xs font-medium text-[#94A3B8]">
                      {edu.gradeLabel}
                    </span>
                    <p className="font-[var(--font-mono)] text-lg font-bold text-[#D6B36A] tabular-nums">
                      {edu.gradeValue}{' '}
                      <span className="text-xs font-medium text-[#CBD5E1]/75">
                        ({edu.gradeScale})
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Specialized Training, Languages & Interests */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Training Highlight Card */}
            <div className="rounded-xl border border-[#D6B36A]/30 bg-[#111C30] p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#D6B36A] uppercase">
                <Award className="h-4 w-4 text-[#D6B36A]" aria-hidden="true" />
                <span>Professional Training</span>
              </div>

              <h3 className="mt-3 font-[var(--font-display)] text-xl font-bold text-[#F8FAFC]">
                {TRAINING_ITEM.title}
              </h3>

              <p className="mt-1.5 text-sm font-semibold text-[#60A5FA]">
                {TRAINING_ITEM.provider} · {TRAINING_ITEM.program}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]/85">
                {TRAINING_ITEM.description}
              </p>
            </div>

            {/* Languages & Interests Card */}
            <div className="rounded-xl border border-white/[0.09] bg-[#111C30] p-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#D6B36A] uppercase">
                  <BookOpen className="h-4 w-4 text-[#D6B36A]" aria-hidden="true" />
                  <span>Languages</span>
                </div>
                <dl className="mt-3 divide-y divide-white/[0.08] text-sm">
                  {LANGUAGES.map((lang) => (
                    <div key={lang.language} className="flex items-center justify-between py-2.5">
                      <dt className="font-semibold text-[#F8FAFC]">{lang.language}</dt>
                      <dd className="text-[#CBD5E1]/85">{lang.proficiency}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-5 border-t border-white/[0.08] pt-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#D6B36A] uppercase">
                  <Compass className="h-4 w-4 text-[#D6B36A]" aria-hidden="true" />
                  <span>Personal Interests</span>
                </div>
                <p className="mt-2.5 text-sm font-medium text-[#F8FAFC]">
                  {INTERESTS.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
