/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CvPreviewModal from './components/CvPreviewModal';
import { PROFILE } from './data/portfolioData';

const SECTION_IDS = ['about', 'experience', 'skills', 'education', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [cvModalOpen, setCvModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 3000);
  }, []);

  const handleDownloadCv = useCallback(() => {
    const link = document.createElement('a');
    link.href = PROFILE.cvUrl;
    link.download = PROFILE.cvDownloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloading Md. Abdul Hannan CV (PDF)');
  }, [showToast]);

  const handleExploreExperience = useCallback(() => {
    const el = document.getElementById('experience');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0.05,
      }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#080E1B] text-[#F8FAFC]">
      <Navbar activeSection={activeSection} onDownloadCv={handleDownloadCv} />

      <main>
        <HeroSection
          onExploreExperience={handleExploreExperience}
          onDownloadCv={handleDownloadCv}
          onPreviewCv={() => setCvModalOpen(true)}
        />
        <AboutSection />
        <ExperienceTimeline />
        <SkillsSection />
        <EducationSection />
        <ContactSection onDownloadCv={handleDownloadCv} onNotify={showToast} />
      </main>

      <Footer onDownloadCv={handleDownloadCv} />

      <CvPreviewModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        onDownload={handleDownloadCv}
      />

      {/* Non-intrusive Action Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl border border-[#D6B36A]/50 bg-[#111C30] px-4 py-3 text-xs font-semibold text-[#F8FAFC] shadow-2xl"
        >
          <CheckCircle2 className="h-4 w-4 text-[#D6B36A]" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
