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
      className="bg-[#11100E] border-t border-[#F5F2EB]/10 px-5 sm:px-8 md:px-10 py-20 sm:py-28 relative z-10"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        {/* Left column: Headline, value proposition & direct Email / WhatsApp channels */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <FadeIn delay={0} y={24}>
            <div>
              <h2
                className="font-display font-bold text-[#F5F2EB] leading-[0.95] mb-5"
                style={{ fontSize: 'clamp(2.5rem, 5.8vw, 4.6rem)' }}
              >
                Let&rsquo;s Grow Your Brand
              </h2>
              <p className="text-sm sm:text-base font-normal text-[#A8A298] leading-relaxed max-w-md">
                Tell me what you&rsquo;re building&mdash;whether you need
                scroll-stopping Meta ads, Page-1 Google SEO, persuasive copy,
                or a Figma UI/UX overhaul, you&rsquo;ll get an actionable
                growth plan within 24 hours.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} y={18}>
            <div className="flex flex-col gap-3 pt-2">
              <span className="text-xs font-medium text-[#A8A298]">
                Prefer direct messaging?
              </span>

              <a
                href={mailtoHref}
                className="group rounded-xl border border-[#F5F2EB]/12 bg-[#181613] hover:border-[#D94E28]/70 px-5 py-4 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#221F1B] border border-[#F5F2EB]/10 flex items-center justify-center text-[#E05A33] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#A8A298]">
                      Email Directly
                    </div>
                    <div className="text-sm sm:text-base font-medium text-[#F5F2EB] truncate">
                      {EMAIL_ADDRESS}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A8A298] group-hover:text-[#E05A33] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-[#F5F2EB]/12 bg-[#181613] hover:border-[#D94E28]/70 px-5 py-4 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#221F1B] border border-[#F5F2EB]/10 flex items-center justify-center text-[#E05A33] shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#A8A298]">
                      WhatsApp Directly
                    </div>
                    <div className="text-sm sm:text-base font-medium text-[#F5F2EB] tabular-nums truncate">
                      {WHATSAPP_DISPLAY}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A8A298] group-hover:text-[#E05A33] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Right column: Inline Contact Form */}
        <div className="lg:col-span-7">
          <FadeIn delay={0.08} y={24} className="h-full">
            <div className="h-full rounded-2xl border border-[#F5F2EB]/12 bg-[#181613] p-6 sm:p-9 flex flex-col justify-between">
              {submitted ? (
                <div className="my-auto py-10 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-lg border border-[#D94E28] bg-[#D94E28]/15 flex items-center justify-center mb-5">
                    <Check className="w-6 h-6 text-[#E05A33]" />
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F2EB] mb-3">
                    Brief Received
                  </h3>
                  <p className="text-sm sm:text-base text-[#A8A298] font-normal max-w-md leading-relaxed mb-7">
                    Thanks {name}. Your{' '}
                    <span className="text-[#F5F2EB] font-medium">
                      {selectedService}
                    </span>{' '}
                    inquiry is ready &mdash; Shafaq Akbar will follow up at{' '}
                    <span className="text-[#F5F2EB] font-medium">{email}</span>.
                    You can also push this brief straight to WhatsApp or Email:
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 mb-7">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#D94E28] hover:bg-[#C04220] text-[#FAF7F2] px-5 py-2.5 text-sm font-medium transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open in WhatsApp</span>
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#F5F2EB]/20 hover:border-[#D94E28] text-[#F5F2EB] px-5 py-2.5 text-sm font-medium transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open Email App</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs font-medium text-[#A8A298] hover:text-[#F5F2EB] underline underline-offset-4 cursor-pointer bg-transparent border-0"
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
                        className="block text-xs font-medium text-[#A8A298] mb-1.5"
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
                        className="w-full rounded-lg bg-[#11100E] border border-[#F5F2EB]/15 px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#A8A298]/50 focus:outline-none focus:border-[#D94E28]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inline-contact-email"
                        className="block text-xs font-medium text-[#A8A298] mb-1.5"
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
                        className="w-full rounded-lg bg-[#11100E] border border-[#F5F2EB]/15 px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#A8A298]/50 focus:outline-none focus:border-[#D94E28]"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#A8A298] mb-2">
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
                            className={`px-3.5 py-2 rounded-lg text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[#D94E28] text-[#FAF7F2] border-[#D94E28] font-medium'
                                : 'bg-[#11100E] text-[#A8A298] border-[#F5F2EB]/12 hover:border-[#F5F2EB]/35 hover:text-[#F5F2EB]'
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
                      className="block text-xs font-medium text-[#A8A298] mb-1.5"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="inline-contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell Shafaq about your brand, current bottlenecks, and timeline..."
                      className="w-full rounded-lg bg-[#11100E] border border-[#F5F2EB]/15 px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#A8A298]/50 focus:outline-none focus:border-[#D94E28] resize-none"
                    />
                  </div>

                  {errorText && (
                    <p
                      role="alert"
                      className="text-xs sm:text-sm text-[#E05A33] font-medium"
                    >
                      {errorText}
                    </p>
                  )}

                  <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F2EB]/10">
                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#A8A298]">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-[#F5F2EB] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#E05A33]" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 hover:text-[#F5F2EB] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#E05A33]" />
                        <span>Send via Email</span>
                      </a>
                    </div>

                    <button
                      type="submit"
                      className="rounded-lg bg-[#D94E28] hover:bg-[#C04220] text-[#FAF7F2] font-medium tracking-wide px-7 py-3 text-sm cursor-pointer whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A33]"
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
