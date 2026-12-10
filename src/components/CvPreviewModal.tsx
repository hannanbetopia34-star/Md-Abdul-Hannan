import { useEffect, useState } from 'react';
import { Download, ExternalLink, X, Printer } from 'lucide-react';
import {
  COMPETENCIES,
  EDUCATION_ITEMS,
  EXPERIENCE_ROLES,
  INTERESTS,
  LANGUAGES,
  PROFILE,
  TRAINING_ITEM,
} from '../data/portfolioData';

interface CvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export default function CvPreviewModal({ isOpen, onClose, onDownload }: CvPreviewModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae Document Preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080E1B]/88 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#D6B36A]/40 bg-[#080E1B] shadow-[0_30px_90px_rgba(0,0,0,0.7)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#111C30] px-5 py-4 text-[#F8FAFC]">
          <div>
            <h3 className="font-[var(--font-display)] text-base font-bold text-[#F8FAFC] sm:text-lg">
              {PROFILE.displayName} — Curriculum Vitae
            </h3>
            <p className="text-xs text-[#D6B36A]">
              {PROFILE.title}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#080E1B] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#D6B36A]/60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5 text-[#D6B36A]" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#080E1B] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#D6B36A]/60 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#D6B36A]" aria-hidden="true" />
              <span>Open PDF</span>
            </a>

            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#EBD091] via-[#D6B36A] to-[#C29A49] px-4 py-2 text-xs font-bold text-[#080E1B] transition-all hover:brightness-105 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#080E1B]" aria-hidden="true" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              aria-label="Close CV preview"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#080E1B] text-[#F8FAFC] transition-colors hover:border-[#D6B36A] hover:text-[#D6B36A] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Authentic CV Sheet Preview */}
        <div className="flex-1 overflow-y-auto bg-[#0B1424] p-4 sm:p-8">
          <article className="cv-print-sheet mx-auto max-w-[780px] rounded-xl bg-white p-6 text-[#1E293B] shadow-2xl sm:p-10">
            {/* CV Header matching original document */}
            <header className="flex flex-col-reverse items-start justify-between gap-5 border-b-2 border-[#142D4E]/15 pb-6 sm:flex-row sm:items-center">
              <div className="flex-1">
                <h1 className="font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-[#102A43] sm:text-3xl">
                  {PROFILE.fullName}
                </h1>
                <p className="mt-1 text-sm font-semibold text-[#1D4E89]">
                  {PROFILE.title}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {PROFILE.location}
                  <span className="mx-2 text-slate-300">|</span>
                  <span className="font-[var(--font-mono)] tabular-nums">{PROFILE.phones[0]}</span>
                  <span className="mx-2 text-slate-300">|</span>
                  <span className="font-[var(--font-mono)] tabular-nums">{PROFILE.phones[1]}</span>
                  <span className="mx-2 text-slate-300">|</span>
                  <span>{PROFILE.email}</span>
                </p>
              </div>

              {!imageError ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.displayName}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-24 w-20 shrink-0 rounded-md border border-slate-200 object-cover object-top shadow-xs"
                />
              ) : (
                <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-md bg-[#102A43] font-[var(--font-display)] text-lg font-bold text-[#D6B36A]">
                  {PROFILE.initials}
                </div>
              )}
            </header>

            {/* Professional Summary */}
            <section className="mt-6">
              <h2 className="border-b border-slate-200 pb-1 font-[var(--font-display)] text-xs font-bold tracking-[0.12em] text-[#102A43] uppercase">
                Professional Summary
              </h2>
              <p className="mt-2.5 text-[13px] leading-relaxed text-slate-700">
                Sales and customer service professional with experience across sales, banking-process customer service, supervision and teaching. Strong in client communication, customer handling, MS Office and day-to-day business support. Adaptable, quick to learn new responsibilities, and focused on quality service and organizational growth.
              </p>
            </section>

            {/* Core Competencies */}
            <section className="mt-6">
              <h2 className="border-b border-slate-200 pb-1 font-[var(--font-display)] text-xs font-bold tracking-[0.12em] text-[#102A43] uppercase">
                Core Competencies
              </h2>
              <ul className="mt-2.5 grid grid-cols-1 gap-x-6 gap-y-1.5 text-[13px] text-slate-700 sm:grid-cols-2">
                {COMPETENCIES.map((item) => (
                  <li key={item.id} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1D4E89]" aria-hidden="true" />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Professional Experience */}
            <section className="mt-6">
              <h2 className="border-b border-slate-200 pb-1 font-[var(--font-display)] text-xs font-bold tracking-[0.12em] text-[#102A43] uppercase">
                Professional Experience
              </h2>
              <div className="mt-3 space-y-4">
                {EXPERIENCE_ROLES.map((role) => (
                  <div key={role.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[13.5px] font-bold text-[#102A43]">
                        {role.role}{' '}
                        <span className="font-semibold text-[#1D4E89]">
                          | {role.organization}
                          {role.subUnit ? ` — ${role.subUnit}, ${role.location.split(',')[0]}` : ''}
                        </span>
                        {role.website && (
                          <a
                            href={role.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-1.5 text-[11.5px] font-medium text-slate-500 underline underline-offset-2 hover:text-[#1D4E89]"
                          >
                            (kodevio.com)
                          </a>
                        )}
                      </h3>
                      <span className="font-[var(--font-mono)] text-[11.5px] text-slate-500 tabular-nums">
                        {role.period}
                      </span>
                    </div>
                    <ul className="mt-1.5 space-y-1 text-[12.5px] leading-relaxed text-slate-700">
                      {role.responsibilities.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-500" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="mt-6">
              <h2 className="border-b border-slate-200 pb-1 font-[var(--font-display)] text-xs font-bold tracking-[0.12em] text-[#102A43] uppercase">
                Education
              </h2>
              <div className="mt-2.5 space-y-2.5">
                {EDUCATION_ITEMS.map((edu) => (
                  <div key={edu.id} className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                    <div>
                      <h3 className="text-[13px] font-bold text-[#102A43]">{edu.degree}</h3>
                      <p className="text-[12px] text-slate-600">{edu.institution}</p>
                    </div>
                    <p className="font-[var(--font-mono)] text-[12px] text-slate-600 tabular-nums shrink-0">
                      {edu.year}
                      {edu.stream ? ` · ${edu.stream}` : ''} · {edu.gradeLabel}: {edu.gradeValue} ({edu.gradeScale})
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Training, Languages & Interests */}
            <div className="mt-6 grid grid-cols-1 gap-5 border-t border-slate-200 pt-5 sm:grid-cols-3">
              <div>
                <h2 className="font-[var(--font-display)] text-xs font-bold tracking-[0.12em] text-[#102A43] uppercase">
                  Training
                </h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-700">
                  <span className="font-semibold text-[#102A43]">{TRAINING_ITEM.title}</span> — {TRAINING_ITEM.provider} ({TRAINING_ITEM.program})
                </p>
              </div>
              <div>
                <h2 className="font-[var(--font-display)] text-xs font-bold tracking-[0.12em] text-[#102A43] uppercase">
                  Languages
                </h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-700">
                  {LANGUAGES.map((l) => `${l.language} — ${l.proficiency}`).join(' | ')}
                </p>
              </div>
              <div>
                <h2 className="font-[var(--font-display)] text-xs font-bold tracking-[0.12em] text-[#102A43] uppercase">
                  Interests
                </h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-700">
                  {INTERESTS.join(' · ')}
                </p>
              </div>
            </div>

            <footer className="mt-7 border-t border-slate-100 pt-3 text-center text-[11px] text-slate-400">
              {PROFILE.fullName} · Professional Curriculum Vitae
            </footer>
          </article>
        </div>
      </div>
    </div>
  );
}
