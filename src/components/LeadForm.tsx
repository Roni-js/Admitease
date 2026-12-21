import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Loader2, ArrowRight, MessageCircle } from 'lucide-react';
import { COURSE_DROPDOWN_OPTIONS } from '../data/courses';
import { SITE_CONFIG } from '../data/siteConfig';
import { captureUtmParams, trackEvent } from '../utils/tracking';

export interface LeadFormProps {
  source: string;
  defaultCourse?: string;
  defaultLocation?: string;
  defaultMessage?: string;
  submitLabel?: string;
  compact?: boolean;
  showAppointmentFields?: boolean;
  sendToWhatsApp?: boolean;
  onSuccess?: (referenceId: string) => void;
  onOpenLegal?: (tab: 'privacy') => void;
}

const TIME_SLOTS = [
  '10:00 AM – 11:30 AM',
  '11:30 AM – 1:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
  '6:00 PM – 7:00 PM',
];

export function LeadForm({
  source,
  defaultCourse = '',
  defaultLocation = '',
  defaultMessage = '',
  submitLabel = 'Get Free Admission Guidance',
  compact = false,
  showAppointmentFields = false,
  sendToWhatsApp = true,
  onSuccess,
  onOpenLegal,
}: LeadFormProps) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState(defaultCourse);
  const [preferredLocation, setPreferredLocation] = useState(defaultLocation);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentSlot, setAppointmentSlot] = useState('');
  const [message, setMessage] = useState(defaultMessage);
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  function buildWhatsAppUrl(refId: string): string {
    const number = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
    const lines = [
      'Hello AdmitEase, I would like free admission guidance (2027–28).',
      '',
      `Name: ${fullName.trim()}`,
      `Mobile: ${mobile.trim()}`,
      `Email: ${email.trim()}`,
      `Interested Course: ${course}`,
      `Preferred Location: ${preferredLocation.trim()}`,
    ];
    if (appointmentDate) lines.push(`Preferred Date: ${appointmentDate}`);
    if (appointmentSlot) lines.push(`Preferred Slot: ${appointmentSlot}`);
    if (message.trim()) lines.push(`Notes: ${message.trim()}`);
    if (refId) lines.push(`Reference ID: ${refId}`);
    return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function openWhatsAppLink(url: string): void {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');

    const digits = mobile.replace(/\D/g, '');
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digits.length < 10 || digits.length > 13) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!course) {
      setError('Please select an interested course.');
      return;
    }
    if (preferredLocation.trim().length < 2) {
      setError('Please enter your preferred city or state.');
      return;
    }
    if (!consentAccepted) {
      setError('Please confirm your privacy consent to submit this enquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          mobile: mobile.trim(),
          email: email.trim(),
          course,
          preferredLocation: preferredLocation.trim(),
          appointmentDate,
          appointmentSlot,
          message: message.trim(),
          source,
          consentAccepted: true,
          utm: captureUtmParams(),
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!response.ok || !data.success || !data.referenceId) {
        if (response.status >= 500 && sendToWhatsApp) {
          const waUrl = buildWhatsAppUrl('');
          setWhatsappUrl(waUrl);
          setReferenceId('WHATSAPP');
          openWhatsAppLink(waUrl);
          return;
        }
        setError(data.error || 'Could not save your enquiry right now. Please try again.');
        return;
      }

      setReferenceId(data.referenceId);
      const waUrl = buildWhatsAppUrl(data.referenceId);
      setWhatsappUrl(waUrl);
      trackEvent('generate_lead', {
        source,
        course,
        location: preferredLocation.trim(),
      });
      if (sendToWhatsApp) {
        openWhatsAppLink(waUrl);
      }
      onSuccess?.(data.referenceId);
    } catch {
      if (sendToWhatsApp) {
        const waUrl = buildWhatsAppUrl('');
        setWhatsappUrl(waUrl);
        setReferenceId('WHATSAPP');
        openWhatsAppLink(waUrl);
        return;
      }
      setError('Network error while saving your enquiry. Please check your connection and retry.');
    } finally {
      setSubmitting(false);
    }
  }

  if (referenceId) {
    return (
      <div
        className="rounded-xl border border-emerald-200 bg-emerald-50/90 p-5 text-[#101C46]"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <div className="w-full space-y-2.5">
            <h4 className="font-display text-base font-bold text-[#101C46]">
              {sendToWhatsApp ? 'Opening WhatsApp With Your Details' : 'Enquiry Saved Successfully'}
            </h4>
            <p className="text-sm leading-relaxed text-slate-700">
              Thank you, <span className="font-medium text-[#101C46]">{fullName}</span>. Your
              guidance request for <span className="font-medium">{course}</span> is ready to send to{' '}
              <span className="font-medium text-[#101C46]">{SITE_CONFIG.contact.displayPhone}</span>.
            </p>
            {referenceId !== 'WHATSAPP' && (
              <p className="text-xs font-medium text-slate-600 tabular-nums">
                Reference ID: <span className="font-semibold text-[#101C46]">{referenceId}</span>
              </p>
            )}
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Details on WhatsApp</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                setReferenceId('');
                setWhatsappUrl('');
                setFullName('');
                setMobile('');
                setEmail('');
                setConsentAccepted(false);
              }}
              className="mt-1 block text-xs font-semibold text-[#4361EE] underline-offset-4 hover:underline"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputBase = compact
    ? 'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#101C46] placeholder:text-slate-400 transition-colors focus:border-[#4361EE] focus:outline-none focus:ring-2 focus:ring-[#4361EE]/15'
    : 'w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#101C46] placeholder:text-slate-400 transition-colors focus:border-[#4361EE] focus:outline-none focus:ring-2 focus:ring-[#4361EE]/15';

  const labelBase = 'mb-1 block text-xs font-medium text-slate-700';

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-3' : 'space-y-4'} noValidate>
      <div className={compact ? 'grid grid-cols-1 gap-3 sm:grid-cols-2' : 'grid grid-cols-1 gap-4 sm:grid-cols-2'}>
        <div>
          <label htmlFor={`${source}-name`} className={labelBase}>
            Full Name
          </label>
          <input
            id={`${source}-name`}
            type="text"
            autoComplete="name"
            placeholder="e.g. Ananya Sharma"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputBase}
            required
          />
        </div>
        <div>
          <label htmlFor={`${source}-mobile`} className={labelBase}>
            Mobile Number
          </label>
          <input
            id={`${source}-mobile`}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 10-digit number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className={inputBase}
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${source}-email`} className={labelBase}>
          Email Address
        </label>
        <input
          id={`${source}-email`}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputBase}
          required
        />
      </div>

      <div className={compact ? 'grid grid-cols-1 gap-3 sm:grid-cols-2' : 'grid grid-cols-1 gap-4 sm:grid-cols-2'}>
        <div>
          <label htmlFor={`${source}-course`} className={labelBase}>
            Interested Course
          </label>
          <select
            id={`${source}-course`}
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className={inputBase}
            required
          >
            <option value="">Select a course</option>
            {COURSE_DROPDOWN_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${source}-location`} className={labelBase}>
            Preferred Location
          </label>
          <input
            id={`${source}-location`}
            type="text"
            placeholder="City or State (e.g. Pune)"
            value={preferredLocation}
            onChange={(e) => setPreferredLocation(e.target.value)}
            className={inputBase}
            required
          />
        </div>
      </div>

      {showAppointmentFields && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${source}-date`} className={labelBase}>
              Preferred Counselling Date (Optional)
            </label>
            <input
              id={`${source}-date`}
              type="date"
              value={appointmentDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setAppointmentDate(e.target.value)}
              className={inputBase}
            />
          </div>
          <div>
            <label htmlFor={`${source}-slot`} className={labelBase}>
              Preferred Time Slot (IST)
            </label>
            <select
              id={`${source}-slot`}
              value={appointmentSlot}
              onChange={(e) => setAppointmentSlot(e.target.value)}
              className={inputBase}
            >
              <option value="">Any convenient slot</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {!compact && (
        <div>
          <label htmlFor={`${source}-message`} className={labelBase}>
            Additional Notes or Questions (Optional)
          </label>
          <textarea
            id={`${source}-message`}
            rows={2}
            placeholder="Share marks, entrance exams, or specific college preferences..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={inputBase}
          />
        </div>
      )}

      <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-600">
        <input
          type="checkbox"
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#4361EE]"
          required
        />
        <span>
          I agree to be contacted by AdmitEase regarding admission guidance and accept the{' '}
          {onOpenLegal ? (
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="font-medium text-[#4361EE] underline-offset-2 hover:underline"
            >
              Privacy Policy
            </button>
          ) : (
            <span className="font-medium text-[#101C46]">Privacy Policy</span>
          )}
          .
        </span>
      </label>

      {error && (
        <div
          className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFC857] px-5 py-3 text-sm font-bold text-[#101C46] transition-all duration-200 hover:bg-[#f5bc43] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Saving Enquiry…</span>
          </>
        ) : (
          <>
            <span className="whitespace-nowrap">{submitLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
