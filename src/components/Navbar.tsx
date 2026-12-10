import { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import ShopBridgeLogo from './ShopBridgeLogo';

interface NavbarProps {
  onDownloadCv: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onDownloadCv, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#080E1B]/95 backdrop-blur-xl border-b border-[#D6B36A]/15 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          : 'bg-[#080E1B]/85 backdrop-blur-md border-b border-white/[0.07]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Icon-Only Luxury Monogram Crest */}
        <a
          href="#top"
          aria-label="Home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B36A]"
        >
          <ShopBridgeLogo />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B36A] ${
                  isActive ? 'text-[#F8FAFC]' : 'text-[#CBD5E1]/75 hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-[#F3DC9F] via-[#D6B36A] to-[#9D7932] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Luxury Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDownloadCv}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#EBD091] via-[#D6B36A] to-[#C29A49] px-4 py-2 text-xs font-bold text-[#080E1B] shadow-[0_4px_16px_rgba(214,179,106,0.22)] transition-all duration-150 hover:brightness-105 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B36A]"
          >
            <Download className="h-3.5 w-3.5 text-[#080E1B]" aria-hidden="true" />
            <span>Download CV</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/15 bg-[#111C30] p-2 text-[#F8FAFC] transition-colors hover:border-[#D6B36A]/50 min-h-[40px] min-w-[40px] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#080E1B] px-4 py-4 shadow-2xl">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#111C30] text-[#D6B36A] font-semibold'
                      : 'text-[#CBD5E1] hover:bg-[#111C30]/70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadCv();
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#EBD091] via-[#D6B36A] to-[#C29A49] px-4 py-2.5 text-sm font-bold text-[#080E1B] transition-all hover:brightness-105 cursor-pointer"
            >
              <Download className="h-4 w-4 text-[#080E1B]" aria-hidden="true" />
              <span>Download CV</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
