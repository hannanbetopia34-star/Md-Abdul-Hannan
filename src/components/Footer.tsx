import { PROFILE } from '../data/portfolioData';
import ShopBridgeLogo from './ShopBridgeLogo';

interface FooterProps {
  onDownloadCv: () => void;
}

export default function Footer({ onDownloadCv }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080E1B] text-[#CBD5E1]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <ShopBridgeLogo size="sm" />
          <div>
            <p className="font-[var(--font-display)] text-sm font-bold text-[#F8FAFC]">
              {PROFILE.fullName}
            </p>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              {PROFILE.title}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium">
          <a href="#about" className="transition-colors hover:text-[#D6B36A]">
            About
          </a>
          <a href="#experience" className="transition-colors hover:text-[#D6B36A]">
            Experience
          </a>
          <a href="#skills" className="transition-colors hover:text-[#D6B36A]">
            Skills
          </a>
          <a href="#education" className="transition-colors hover:text-[#D6B36A]">
            Education
          </a>
          <a href="#contact" className="transition-colors hover:text-[#D6B36A]">
            Contact
          </a>
          <button
            type="button"
            onClick={onDownloadCv}
            className="font-semibold text-[#D6B36A] transition-colors hover:text-[#F8FAFC] cursor-pointer"
          >
            Download CV
          </button>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-[#94A3B8] transition-colors hover:text-[#F8FAFC] cursor-pointer"
          >
            Back to Top
          </button>
        </div>
      </div>

      <div className="border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>
            © {new Date().getFullYear()} {PROFILE.displayName}. All rights reserved.
          </span>
          <span>{PROFILE.email}</span>
        </div>
      </div>
    </footer>
  );
}
