import { FormEvent, ReactNode, useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
  Play,
  X,
} from 'lucide-react';
import { CORE_SERVICE_NAMES, ServiceItem, WALKTHROUGH_STEPS } from '../data/siteData';

function buildMailtoHref(subject: string, body?: string) {
  const params = new URLSearchParams();
  params.set('subject', subject);
  if (body) params.set('body', body);
  return `mailto:nixsonayena@gmail.com?${params.toString()}`;
}

function ModalShell({
  open,
  onClose,
  title,
  maxWidth = 'max-w-lg',
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  maxWidth?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2626]/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-2xl border border-[#D4E6E6] bg-white p-5 sm:p-7 shadow-[0_28px_70px_rgba(8,52,52,0.28)]`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1C2323]">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCEAEA] text-[#5B6B6B] transition-colors hover:bg-[#EFF6F6] hover:text-[#1C2323] shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

/* 1. Inquiry / Contact Modal with direct mailto handoff */
export function ContactModal({
  open,
  prefillService,
  onClose,
}: {
  open: boolean;
  prefillService: string;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [service, setService] = useState(prefillService || 'Biostatistics');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setService(prefillService || 'Biostatistics');
      setError('');
      setSubmitted(false);
    }
  }, [open, prefillService]);

  const mailtoBody = [
    `Name: ${name || 'Not provided'}`,
    `Email: ${email || 'Not provided'}`,
    `Organization / Program: ${organization || 'Not provided'}`,
    `Service Area: ${service}`,
    '',
    notes ? `Program Overview:\n${notes}` : 'Please share more details about your inquiry.',
  ].join('\n');

  const mailtoUrl = buildMailtoHref(`VitalStat Solutions Inquiry: ${service}`, mailtoBody);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={submitted ? 'Ready to Send Your Inquiry' : 'Contact VitalStat Solutions'}
    >
      {submitted ? (
        <div className="py-4 text-center">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0A8585]/12 text-[#0A8585]">
            <CheckCircle2 className="h-8 w-8" />
          </span>
          <p className="mt-4 text-base font-semibold text-[#1C2323]">
            Thank you, {name}. Your {service} inquiry note is prepared.
          </p>
          <p className="mt-2 text-sm text-[#5B6B6B]">
            Click below to open your email app addressed to{' '}
            <span className="font-medium text-[#1C2323]">nixsonayena@gmail.com</span> with your
            details pre-filled.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={mailtoUrl}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#0A8585] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#076B6B]"
            >
              <Mail className="h-4 w-4" />
              <span>Open Email to nixsonayena@gmail.com</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#CBE0E0] px-6 py-2.5 text-sm font-medium text-[#354646] hover:bg-[#EFF6F6] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl border border-[#DCEAEA] bg-[#EFF6F6] px-4 py-3 text-xs text-[#375252]">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-[#0A8585]" />
              <a
                href={buildMailtoHref(`VitalStat Solutions Inquiry: ${service}`)}
                className="font-semibold hover:underline"
              >
                nixsonayena@gmail.com
              </a>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#0A8585]" />
              <span>Lira, Northern Uganda</span>
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#5B6B6B]">
            Share details about your NGO or health program requirements across Biostatistics,
            Monitoring &amp; Evaluation, or Public Health Data Analytics.
          </p>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-[#2A3A3A]">
                Full Name *
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-xl border border-[#CBE0E0] bg-[#FAFDFD] px-3.5 py-2.5 text-sm text-[#1C2323] placeholder:text-[#8A9D9D] focus:border-[#0A8585] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A8585]/15"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-[#2A3A3A]">
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@organization.org"
                className="mt-1.5 w-full rounded-xl border border-[#CBE0E0] bg-[#FAFDFD] px-3.5 py-2.5 text-sm text-[#1C2323] placeholder:text-[#8A9D9D] focus:border-[#0A8585] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A8585]/15"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="contact-org" className="block text-xs font-semibold text-[#2A3A3A]">
                Organization / Program
              </label>
              <input
                id="contact-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="NGO or Health Program"
                className="mt-1.5 w-full rounded-xl border border-[#CBE0E0] bg-[#FAFDFD] px-3.5 py-2.5 text-sm text-[#1C2323] placeholder:text-[#8A9D9D] focus:border-[#0A8585] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A8585]/15"
              />
            </div>

            <div>
              <label
                htmlFor="contact-service"
                className="block text-xs font-semibold text-[#2A3A3A]"
              >
                Service Area
              </label>
              <select
                id="contact-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#CBE0E0] bg-[#FAFDFD] px-3.5 py-2.5 text-sm text-[#1C2323] focus:border-[#0A8585] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A8585]/15"
              >
                {CORE_SERVICE_NAMES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
                <option value="General Program Inquiry">General Program Inquiry</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-notes" className="block text-xs font-semibold text-[#2A3A3A]">
              Program Overview
            </label>
            <textarea
              id="contact-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Briefly describe your study, M&E framework, or public health dataset..."
              className="mt-1.5 w-full rounded-xl border border-[#CBE0E0] bg-[#FAFDFD] px-3.5 py-2.5 text-sm text-[#1C2323] placeholder:text-[#8A9D9D] focus:border-[#0A8585] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A8585]/15 resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-5 py-2.5 text-sm font-medium text-[#5B6B6B] hover:bg-[#EFF6F6] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0A8585] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(10,133,133,0.22)] hover:bg-[#076B6B] cursor-pointer"
            >
              <span>Prepare Email Inquiry</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

/* 2. Interactive Service & Approach Walkthrough Modal */
export function WalkthroughModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = WALKTHROUGH_STEPS[activeIdx];
  const activeServiceName = CORE_SERVICE_NAMES[activeIdx] ?? 'Biostatistics';

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="How VitalStat Solutions Works"
      maxWidth="max-w-2xl"
    >
      {/* Interactive Pillar Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {WALKTHROUGH_STEPS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
              activeIdx === idx
                ? 'border-[#0A8585] bg-[#EFF6F6] text-[#1C2323]'
                : 'border-[#E2EEEE] bg-white text-[#5C6E6E] hover:bg-[#F7FBFB]'
            }`}
          >
            <p className="text-xs font-bold truncate">{item.title}</p>
            <p className="mt-0.5 text-[11px] text-[#6B7D7D]">{item.subtitle}</p>
          </button>
        ))}
      </div>

      {/* Stage Card */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-[#CBE0E0] bg-gradient-to-br from-[#0A4E4E] via-[#0A6A6A] to-[#0A8585] p-5 sm:p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-teal-100/80">Service Overview</p>
            <h4 className="mt-1 font-display text-lg sm:text-xl font-bold">{current.title}</h4>
          </div>
          <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-right backdrop-blur-xs">
            <p className="text-[11px] text-teal-100/80">{current.pillarLabel}</p>
            <p className="font-display text-sm font-bold">{current.pillarValue}</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-teal-50/90">{current.summary}</p>

        <ul className="mt-5 space-y-2.5">
          {current.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2.5 text-sm text-white/95">
              <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/20 shrink-0">
                <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
              </span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#607272]">
          Reach VitalStat Solutions directly at nixsonayena@gmail.com
        </p>
        <a
          href={buildMailtoHref(`VitalStat Solutions Inquiry: ${activeServiceName}`)}
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0A8585] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#076B6B]"
        >
          <span>Email About {activeServiceName}</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </ModalShell>
  );
}

/* 3. Service Detail Modal */
export function ServiceDetailModal({
  service,
  onClose,
}: {
  service: ServiceItem | null;
  onClose: () => void;
}) {
  return (
    <ModalShell
      open={Boolean(service)}
      onClose={onClose}
      title={service?.title ?? ''}
      maxWidth="max-w-xl"
    >
      {service && (
        <div>
          <p className="text-xs font-semibold text-[#0A8585]">{service.category}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#526464]">{service.description}</p>

          <div className="mt-5">
            <h4 className="font-display text-sm font-bold text-[#1C2323]">Scope of Support</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-[#455656]">
              {service.scopePoints.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0A8585]/12 text-[#0A8585] shrink-0">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 rounded-xl border border-[#DCEAEA] bg-[#EFF6F6] p-4 text-xs text-[#475D5D]">
            <p className="font-semibold text-[#1C2323]">Typical Outputs</p>
            <p className="mt-1">{service.outputs.join(' · ')}</p>
            <p className="mt-2.5 text-[#5D7272]">{service.audienceNote}</p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-5 py-2.5 text-sm font-medium text-[#5B6B6B] hover:bg-[#EFF6F6] cursor-pointer"
            >
              Close
            </button>
            <a
              href={buildMailtoHref(`VitalStat Solutions Inquiry: ${service.category}`)}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0A8585] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#076B6B]"
            >
              <Mail className="h-4 w-4" />
              <span>Email About {service.category}</span>
            </a>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

/* 4. Legal Info Modal */
export function LegalModal({
  doc,
  onClose,
}: {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}) {
  return (
    <ModalShell
      open={Boolean(doc)}
      onClose={onClose}
      title={doc === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
    >
      <div className="space-y-3 text-sm leading-relaxed text-[#526464]">
        {doc === 'privacy' ? (
          <>
            <p>
              VitalStat Solutions respects the confidentiality of every inquiry and public health
              dataset shared by NGOs and health programs. Details entered into the inquiry dialog
              remain in your browser until you choose to send them by email.
            </p>
            <p>
              For privacy or data handling questions, please write to{' '}
              <a
                href="mailto:nixsonayena@gmail.com?subject=VitalStat%20Solutions%20Privacy%20Inquiry"
                className="font-medium text-[#0A8585] hover:underline"
              >
                nixsonayena@gmail.com
              </a>
              .
            </p>
          </>
        ) : (
          <>
            <p>
              This website provides an overview of Biostatistics, Monitoring &amp; Evaluation, and
              Public Health Data Analytics services offered by VitalStat Solutions in Lira, Northern
              Uganda.
            </p>
            <p>
              All charts and sample dashboards shown on this page are generic illustrative samples
              only and do not represent real client figures. Specific engagements are scoped
              directly with organizations prior to work commencing.
            </p>
          </>
        )}
      </div>
      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-[#0A8585] px-6 py-2 text-sm font-semibold text-white hover:bg-[#076B6B] cursor-pointer"
        >
          Close
        </button>
      </div>
    </ModalShell>
  );
}
