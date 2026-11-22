import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { SERVICES, type ServiceCategory } from '../data/portfolio';

interface ContactSectionProps {
  defaultSubject?: string;
  defaultService?: ServiceCategory;
  focusTrigger?: number;
}

const EMAIL_ADDRESS = 'shafiakbar58@gmail.com';
const WHATSAPP_NUMBER = '923306549787';
const WHATSAPP_DISPLAY = '+92 330 6549787';

export function ContactSection({
  defaultSubject = '',
  defaultService,
  focusTrigger = 0,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState<ServiceCategory>(
    defaultService ?? SERVICES[0].name
  );
  const [message, setMessage] = useState(defaultSubject);
  const [errorText, setErrorText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (defaultSubject) {
      setMessage(defaultSubject);
      setSubmitted(false);
    }
  }, [defaultSubject]);

  useEffect(() => {
    if (defaultService) {
      setSelectedService(defaultService);
      setSubmitted(false);
    }
  }, [defaultService]);

  useEffect(() => {
    if (focusTrigger > 0) {
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 550);
      return () => window.clearTimeout(timer);
    }
  }, [focusTrigger]);

  const buildBriefText = () => {
    const sender = name.trim() || 'A prospective client';
    const replyEmail = email.trim() ? ` (${email.trim()})` : '';
    const details =
      message.trim() || `Looking for help with ${selectedService}.`;
    return `Hi Shafaq Akbar,\n\nName: ${sender}${replyEmail}\nService: ${selectedService}\nProject Brief: ${details}`;
  };

  const mailtoHref = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
    `Project Inquiry: ${selectedService}`
  )}&body=${encodeURIComponent(buildBriefText())}`;

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    buildBriefText()
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName) {
      setErrorText('Please enter your name before sending.');
      return;
    }
    if (!isValidEmail) {
      setErrorText('Please enter a valid email address so Shafaq can reply.');
      return;
    }

    setErrorText('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorText('');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="bg-[#0A0612] border-t border-[#D946EF]/15 px-5 sm:px-8 md:px-10 py-20 sm:py-28 relative z-10"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        {/* Left column: Headline, value proposition & direct Email / WhatsApp channels */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <FadeIn delay={0} y={32}>
            <div>
              <span className="block text-xs sm:text-sm uppercase tracking-widest text-[#F472B6] mb-3">
                Start a Project &middot; 24h Strategy Reply
              </span>
              <h2
                className="hero-heading font-black uppercase leading-[0.94] tracking-tight mb-5"
                style={{ fontSize: 'clamp(2.5rem, 6.2vw, 5.2rem)' }}
              >
                Let&rsquo;s Grow Your Brand
              </h2>
              <p className="text-sm sm:text-base font-light text-[#A89BBF] leading-relaxed max-w-md">
                Tell me what you&rsquo;re building&mdash;whether you need
                scroll-stopping Meta ads, Page-1 Google SEO, persuasive copy,
                or a Figma UI/UX overhaul, you&rsquo;ll get an actionable
                growth plan within 24 hours.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} y={24}>
            <div className="flex flex-col gap-3.5 pt-2">
              <span className="text-xs uppercase tracking-widest text-[#A89BBF]">
                Prefer direct messaging?
              </span>

              <a
                href={mailtoHref}
                className="group rounded-[22px] border border-[#D946EF]/25 bg-[#140D24] hover:border-[#E879F9]/65 px-5 py-4 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#1D1333] border border-[#D946EF]/30 flex items-center justify-center text-[#E879F9] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-[#A89BBF]">
                      Email Directly
                    </div>
                    <div className="text-sm sm:text-base font-medium text-[#FAF5FF] truncate">
                      {EMAIL_ADDRESS}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#E879F9] group-hover:text-[#F472B6] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[22px] border border-[#D946EF]/25 bg-[#140D24] hover:border-[#E879F9]/65 px-5 py-4 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#1D1333] border border-[#D946EF]/30 flex items-center justify-center text-[#F472B6] shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-[#A89BBF]">
                      WhatsApp Directly
                    </div>
                    <div className="text-sm sm:text-base font-medium text-[#FAF5FF] tabular-nums truncate">
                      {WHATSAPP_DISPLAY}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#E879F9] group-hover:text-[#F472B6] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Right column: Inline Contact Form */}
        <div className="lg:col-span-7">
          <FadeIn delay={0.1} y={32} className="h-full">
            <div className="h-full rounded-[32px] sm:rounded-[40px] border border-[#D946EF]/30 bg-[#140D24] p-6 sm:p-9 flex flex-col justify-between">
              {submitted ? (
                <div className="my-auto py-10 text-center flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full border-2 border-[#D946EF] flex items-center justify-center mb-6">
                    <Check className="w-7 h-7 text-[#E879F9]" />
                  </div>
                  <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mb-3">
                    Brief Received
                  </h3>
                  <p className="text-sm sm:text-base text-[#A89BBF] font-light max-w-md leading-relaxed mb-7">
                    Thanks {name}. Your{' '}
                    <span className="text-[#FAF5FF] font-normal">
                      {selectedService}
                    </span>{' '}
                    inquiry is ready — Shafaq Akbar will follow up at{' '}
                    <span className="text-[#FAF5FF] font-normal">{email}</span>.
                    You can also push this brief straight to WhatsApp or Email:
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 mb-7">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#C026D3] hover:bg-[#D946EF] text-white px-6 py-2.5 text-xs uppercase tracking-widest font-medium transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open in WhatsApp</span>
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full border border-[#D946EF]/50 hover:border-[#F472B6] text-[#FAF5FF] px-6 py-2.5 text-xs uppercase tracking-widest font-medium transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open Email App</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs uppercase tracking-widest text-[#A89BBF] hover:text-[#FAF5FF] underline underline-offset-4 cursor-pointer bg-transparent border-0"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inline-contact-name"
                        className="block text-xs uppercase tracking-wider text-[#A89BBF] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="inline-contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errorText) setErrorText('');
                        }}
                        placeholder="Alex Morgan"
                        className="w-full rounded-2xl bg-[#0D0818] border border-[#D946EF]/25 px-4 py-3 text-sm text-[#FAF5FF] placeholder:text-[#A89BBF]/50 focus:outline-none focus:border-[#E879F9]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inline-contact-email"
                        className="block text-xs uppercase tracking-wider text-[#A89BBF] mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="inline-contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errorText) setErrorText('');
                        }}
                        placeholder="alex@company.com"
                        className="w-full rounded-2xl bg-[#0D0818] border border-[#D946EF]/25 px-4 py-3 text-sm text-[#FAF5FF] placeholder:text-[#A89BBF]/50 focus:outline-none focus:border-[#E879F9]"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#A89BBF] mb-2">
                      Service Needed
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES.map((service) => {
                        const active = selectedService === service.name;
                        return (
                          <button
                            key={service.number}
                            type="button"
                            onClick={() => setSelectedService(service.name)}
                            className={`px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[#C026D3] text-white border-[#C026D3] font-medium'
                                : 'bg-[#0D0818] text-[#A89BBF] border-[#D946EF]/25 hover:border-[#F472B6]/70 hover:text-[#FAF5FF]'
                            }`}
                          >
                            {service.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inline-contact-message"
                      className="block text-xs uppercase tracking-wider text-[#A89BBF] mb-1.5"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="inline-contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell Shafaq about your brand, current bottlenecks, and timeline..."
                      className="w-full rounded-2xl bg-[#0D0818] border border-[#D946EF]/25 px-4 py-3 text-sm text-[#FAF5FF] placeholder:text-[#A89BBF]/50 focus:outline-none focus:border-[#E879F9] resize-none"
                    />
                  </div>

                  {errorText && (
                    <p
                      role="alert"
                      className="text-xs sm:text-sm text-[#F472B6] font-medium"
                    >
                      {errorText}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF5FF]/10">
                    <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-wider text-[#A89BBF]">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-[#F472B6] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 hover:text-[#F472B6] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send via Email</span>
                      </a>
                    </div>

                    <button
                      type="submit"
                      className="rounded-full text-white font-semibold uppercase tracking-widest px-8 py-3 text-xs sm:text-sm cursor-pointer whitespace-nowrap shrink-0"
                      style={{
                        background:
                          'linear-gradient(123deg, #7E22CE 0%, #C026D3 50%, #F43F5E 100%)',
                        boxShadow:
                          '0px 8px 28px rgba(192, 38, 211, 0.42), 0px 2px 10px rgba(244, 114, 182, 0.3) inset',
                        outline: '1.5px solid rgba(250, 245, 255, 0.45)',
                        outlineOffset: '-3px',
                      }}
                    >
                      Send Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
