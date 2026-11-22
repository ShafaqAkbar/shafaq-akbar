import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Check, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolio';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSubject?: string;
}

export function ContactModal({
  isOpen,
  onClose,
  defaultSubject = '',
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICES[0].name);
  const [message, setMessage] = useState(defaultSubject);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultSubject) {
      setMessage(defaultSubject);
    }
  }, [defaultSubject]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={handleResetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-[32px] sm:rounded-[40px] border-2 border-[#D946EF]/40 bg-[#0A0612] p-6 sm:p-10 text-[#FAF5FF] relative"
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close contact dialog"
              className="absolute top-5 right-5 sm:top-7 sm:right-7 w-10 h-10 rounded-full border border-[#D946EF]/40 flex items-center justify-center text-[#FAF5FF] hover:bg-[#D946EF]/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-8 text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-full border-2 border-[#D946EF] flex items-center justify-center mb-6">
                  <Check className="w-7 h-7 text-[#E879F9]" />
                </div>
                <h3
                  id="contact-modal-title"
                  className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mb-3"
                >
                  Inquiry Sent
                </h3>
                <p className="text-[#A89BBF] font-light max-w-sm leading-relaxed mb-8">
                  Thanks {name}. Your {selectedService.toLowerCase()} brief has been
                  received — Shafaq Akbar will follow up at {email}.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="rounded-full border-2 border-[#D946EF] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#FAF5FF] hover:bg-[#D946EF]/20 transition-colors cursor-pointer"
                >
                  Back to Portfolio
                </button>
              </div>
            ) : (
              <div>
                <span className="text-xs uppercase tracking-widest text-[#F472B6] block mb-2">
                  Start a Project
                </span>
                <h3
                  id="contact-modal-title"
                  className="hero-heading text-3xl sm:text-5xl font-black uppercase tracking-tight leading-none mb-6"
                >
                  Let&rsquo;s Talk
                </h3>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs uppercase tracking-wider text-[#A89BBF] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full rounded-2xl bg-[#140D24] border border-[#D946EF]/25 px-4 py-3 text-sm text-[#FAF5FF] placeholder:text-[#A89BBF]/50 focus:outline-none focus:border-[#E879F9]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs uppercase tracking-wider text-[#A89BBF] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@studio.com"
                        className="w-full rounded-2xl bg-[#140D24] border border-[#D946EF]/25 px-4 py-3 text-sm text-[#FAF5FF] placeholder:text-[#A89BBF]/50 focus:outline-none focus:border-[#E879F9]"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#A89BBF] mb-2">
                      Service Focus
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES.map((service) => {
                        const active = selectedService === service.name;
                        return (
                          <button
                            key={service.number}
                            type="button"
                            onClick={() => setSelectedService(service.name)}
                            className={`px-3.5 py-1.5 rounded-full text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#C026D3] text-white border-[#C026D3] font-medium'
                                : 'bg-transparent text-[#A89BBF] border-[#D946EF]/30 hover:border-[#F472B6]/70 hover:text-[#FAF5FF]'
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
                      htmlFor="contact-message"
                      className="block text-xs uppercase tracking-wider text-[#A89BBF] mb-1.5"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell Shafaq Akbar about your timeline, goals, and visual direction..."
                      className="w-full rounded-2xl bg-[#140D24] border border-[#D946EF]/25 px-4 py-3 text-sm text-[#FAF5FF] placeholder:text-[#A89BBF]/50 focus:outline-none focus:border-[#E879F9] resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <a
                      href="mailto:shafiakbar58@gmail.com"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#A89BBF] hover:text-[#F472B6] transition-colors"
                    >
                      <span>shafiakbar58@gmail.com</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="submit"
                      className="rounded-full text-white font-semibold uppercase tracking-widest px-8 py-3 text-xs sm:text-sm cursor-pointer"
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
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
