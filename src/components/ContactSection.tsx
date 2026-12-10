import { useState, FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onDownloadCv: () => void;
  onNotify: (message: string) => void;
}

export default function ContactSection({ onDownloadCv, onNotify }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onNotify(`${label} copied to clipboard`);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      onNotify(`Could not copy automatically: ${value}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before sending.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
    onNotify('Inquiry prepared successfully');
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject.trim() || `Executive Portfolio Inquiry from ${name.trim() || 'Prospective Employer'}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  return (
    <section
      id="contact"
      className="border-b border-white/[0.08] bg-[#111C30] py-16 text-[#F8FAFC] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-[#D6B36A]">
              <span className="inline-block h-[2px] w-6 bg-gradient-to-r from-[#F3DC9F] to-[#D6B36A]" aria-hidden="true" />
              <span>GET IN TOUCH</span>
            </div>

            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl [text-wrap:balance]">
              Connect With Me
            </h2>

            <p className="mt-3 text-[15px] leading-relaxed text-[#CBD5E1]/85">
              Open to professional roles in sales, customer service, banking-process support, and team supervision. Reach out directly via email, phone, or the inquiry form.
            </p>

            {/* Contact Details List */}
            <div className="mt-8 space-y-4">
              {/* Email */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#080E1B]/80 p-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#17253F] text-[#D6B36A]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#94A3B8]">Email Address</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-semibold text-[#F8FAFC] hover:text-[#D6B36A]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email', 'Email address')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#111C30] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#D6B36A]/60 shrink-0 cursor-pointer"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#D6B36A]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phones */}
              {PROFILE.phones.map((phone, index) => (
                <div
                  key={phone}
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#080E1B]/80 p-4"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#17253F] text-[#D6B36A]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#94A3B8]">
                        {index === 0 ? 'Primary Phone' : 'Secondary Phone'}
                      </p>
                      <a
                        href={`tel:${phone}`}
                        className="font-[var(--font-mono)] text-sm font-semibold text-[#F8FAFC] tabular-nums hover:text-[#D6B36A]"
                      >
                        {phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(phone, phone, 'Phone number')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#111C30] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#D6B36A]/60 shrink-0 cursor-pointer"
                  >
                    {copiedKey === phone ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#D6B36A]" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              ))}

              {/* Address */}
              <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#080E1B]/80 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#17253F] text-[#D6B36A]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#94A3B8]">Location</p>
                  <p className="text-sm font-semibold text-[#F8FAFC]">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D6B36A]/35 bg-[#080E1B] px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#D6B36A] hover:bg-[#17253F] cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#D6B36A]" aria-hidden="true" />
                <span>Download Complete CV (PDF)</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.09] bg-[#080E1B]/85 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.35)] sm:p-8">
              <h3 className="font-[var(--font-display)] text-xl font-bold text-[#F8FAFC]">
                Send a Professional Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#94A3B8]">
                Share details about an opportunity, interview schedule, or collaboration.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-emerald-500/35 bg-[#111C30] p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-[var(--font-display)] text-base font-bold text-[#F8FAFC]">
                        Message Ready to Deliver
                      </h4>
                      <p className="text-xs text-[#CBD5E1]/80">
                        Thank you, {name}. Click below to send directly via your email client or compose another message.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-lg border border-white/10 bg-[#080E1B] p-4 text-sm text-[#CBD5E1]">
                    <p className="font-semibold text-[#F8FAFC]">
                      Subject: {subject.trim() || `Executive Portfolio Inquiry from ${name.trim()}`}
                    </p>
                    <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-[#CBD5E1]/80">
                      {message}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#EBD091] via-[#D6B36A] to-[#C29A49] px-5 py-2.5 text-sm font-bold text-[#080E1B] transition-all hover:brightness-105"
                    >
                      <Send className="h-4 w-4 text-[#080E1B]" aria-hidden="true" />
                      <span>Open Email App to Send</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setSubject('');
                        setMessage('');
                      }}
                      className="rounded-lg border border-white/15 bg-[#080E1B] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#D6B36A]/50 cursor-pointer"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-200"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#CBD5E1]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Tariqul Islam"
                        className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#111C30] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/55 focus:border-[#D6B36A] focus:outline-none focus:ring-2 focus:ring-[#D6B36A]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#CBD5E1]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#111C30] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/55 focus:border-[#D6B36A] focus:outline-none focus:ring-2 focus:ring-[#D6B36A]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#CBD5E1]">
                      Subject / Role Reference
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Sales Executive / Customer Service Opportunity"
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#111C30] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/55 focus:border-[#D6B36A] focus:outline-none focus:ring-2 focus:ring-[#D6B36A]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#CBD5E1]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message or interview details..."
                      className="mt-1.5 w-full resize-y rounded-lg border border-white/10 bg-[#111C30] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/55 focus:border-[#D6B36A] focus:outline-none focus:ring-2 focus:ring-[#D6B36A]/20"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#EBD091] via-[#D6B36A] to-[#C29A49] px-6 py-3 text-sm font-bold text-[#080E1B] shadow-[0_8px_22px_rgba(214,179,106,0.2)] transition-all hover:brightness-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B36A]"
                    >
                      <Send className="h-4 w-4 text-[#080E1B]" aria-hidden="true" />
                      <span>Prepare & Send Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
