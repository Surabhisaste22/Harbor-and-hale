import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../data/services';
import { SERVICE_AREAS } from '../data/areas';

interface QuoteFormProps {
  mode?: 'estimate' | 'schedule' | 'contact';
  defaultService?: string;
  defaultCity?: string;
  compact?: boolean;
  submitLabel?: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  preferredDate?: string;
}

export function QuoteForm({
  mode = 'estimate',
  defaultService = '',
  defaultCity = 'Springfield',
  compact = false,
  submitLabel,
}: QuoteFormProps) {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(defaultCity);
  const [service, setService] = useState(defaultService || 'AC Repair');
  const [preferredDate, setPreferredDate] = useState('');
  const [arrivalWindow, setArrivalWindow] = useState('Morning (8:00 AM – 10:00 AM)');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!service.trim()) {
      next.service = 'Please select a service.';
    }
    if (mode === 'schedule' && !preferredDate) {
      next.preferredDate = 'Please select a preferred service date.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(true);
    setTimeout(() => {
      navigate('/thank-you', {
        state: {
          name: name.trim(),
          service,
          city,
          preferredDate: preferredDate || 'Next available window',
          arrivalWindow: mode === 'schedule' ? arrivalWindow : 'Callback within 1 business hour',
          formType: mode,
        },
      });
    }, 650);
  };

  const buttonText =
    submitLabel ||
    (mode === 'schedule'
      ? 'Confirm Service Request'
      : mode === 'contact'
        ? 'Send Message'
        : 'Request Free Estimate');

  if (submitted) {
    return (
      <div className="bg-white border-2 border-[#12263F] rounded-sm p-6 text-center shadow-sm">
        <CheckCircle2 className="w-10 h-10 text-[#B8382E] mx-auto mb-3" aria-hidden="true" />
        <p className="font-serif text-lg font-bold text-[#12263F]">Request Validated</p>
        <p className="mt-1 text-sm text-[#1F2937]">
          Preparing your confirmation details for {service}...
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-[#12263F]/20 rounded-sm shadow-sm ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`qf-name-${mode}`} className="block text-sm font-semibold text-[#12263F] mb-1">
            Full Name *
          </label>
          <input
            id={`qf-name-${mode}`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Sarah Jenkins"
            aria-invalid={Boolean(errors.name)}
            className="w-full rounded-sm border border-[#12263F]/25 bg-[#F7F3EA]/50 px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#12263F] focus:bg-white"
          />
          {errors.name && <p className="mt-1 text-xs font-semibold text-[#B8382E]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor={`qf-phone-${mode}`} className="block text-sm font-semibold text-[#12263F] mb-1">
            Phone Number *
          </label>
          <input
            id={`qf-phone-${mode}`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(417) 555-0199"
            aria-invalid={Boolean(errors.phone)}
            className="w-full rounded-sm border border-[#12263F]/25 bg-[#F7F3EA]/50 px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#12263F] focus:bg-white"
          />
          {errors.phone && <p className="mt-1 text-xs font-semibold text-[#B8382E]">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor={`qf-email-${mode}`} className="block text-sm font-semibold text-[#12263F] mb-1">
            Email Address *
          </label>
          <input
            id={`qf-email-${mode}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full rounded-sm border border-[#12263F]/25 bg-[#F7F3EA]/50 px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#12263F] focus:bg-white"
          />
          {errors.email && <p className="mt-1 text-xs font-semibold text-[#B8382E]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor={`qf-city-${mode}`} className="block text-sm font-semibold text-[#12263F] mb-1">
            Town / City
          </label>
          <select
            id={`qf-city-${mode}`}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-sm border border-[#12263F]/25 bg-[#F7F3EA]/50 px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#12263F] focus:bg-white"
          >
            {SERVICE_AREAS.map((area) => (
              <option key={area.slug} value={area.town}>
                {area.town}, {area.state}
              </option>
            ))}
            <option value="Nearby Ozarks">Other Nearby Ozarks Community</option>
          </select>
        </div>

        <div className={mode === 'schedule' ? '' : 'sm:col-span-2'}>
          <label htmlFor={`qf-service-${mode}`} className="block text-sm font-semibold text-[#12263F] mb-1">
            Service Needed *
          </label>
          <select
            id={`qf-service-${mode}`}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-sm border border-[#12263F]/25 bg-[#F7F3EA]/50 px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#12263F] focus:bg-white"
          >
            <optgroup label="Popular Requests">
              <option value="24/7 Emergency Dispatch">24/7 Emergency Dispatch</option>
              <option value="Free Second Opinion">Free Second Opinion on Quote</option>
              <option value="Harbor Club Membership">Harbor Club Membership Enrollment</option>
            </optgroup>
            <optgroup label="Plumbing">
              {SERVICES.filter((s) => s.trade === 'Plumbing').map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Heating">
              {SERVICES.filter((s) => s.trade === 'Heating').map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Cooling">
              {SERVICES.filter((s) => s.trade === 'Cooling').map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name}
                </option>
              ))}
            </optgroup>
          </select>
          {errors.service && <p className="mt-1 text-xs font-semibold text-[#B8382E]">{errors.service}</p>}
        </div>

        {mode === 'schedule' && (
          <>
            <div>
              <label htmlFor={`qf-date-${mode}`} className="block text-sm font-semibold text-[#12263F] mb-1">
                Preferred Date *
              </label>
              <input
                id={`qf-date-${mode}`}
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                aria-invalid={Boolean(errors.preferredDate)}
                className="w-full rounded-sm border border-[#12263F]/25 bg-[#F7F3EA]/50 px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#12263F] focus:bg-white"
              />
              {errors.preferredDate && (
                <p className="mt-1 text-xs font-semibold text-[#B8382E]">{errors.preferredDate}</p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`qf-window-${mode}`} className="block text-sm font-semibold text-[#12263F] mb-1">
                Preferred Two-Hour Arrival Window
              </label>
              <select
                id={`qf-window-${mode}`}
                value={arrivalWindow}
                onChange={(e) => setArrivalWindow(e.target.value)}
                className="w-full rounded-sm border border-[#12263F]/25 bg-[#F7F3EA]/50 px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#12263F] focus:bg-white"
              >
                <option>Morning (8:00 AM – 10:00 AM)</option>
                <option>Midday (10:00 AM – 12:00 PM)</option>
                <option>Early Afternoon (1:00 PM – 3:00 PM)</option>
                <option>Late Afternoon (3:00 PM – 5:00 PM)</option>
                <option>First Available Emergency Slot</option>
              </select>
            </div>
          </>
        )}

        {!compact && (
          <div className="sm:col-span-2">
            <label htmlFor={`qf-notes-${mode}`} className="block text-sm font-semibold text-[#12263F] mb-1">
              How Can Our Crew Help?
            </label>
            <textarea
              id={`qf-notes-${mode}`}
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell us what you are noticing (e.g., furnace short cycling, water heater age, or preferred coupon code)..."
              className="w-full rounded-sm border border-[#12263F]/25 bg-[#F7F3EA]/50 px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#12263F] focus:bg-white"
            />
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-sm bg-[#B8382E] px-6 py-3 text-sm sm:text-base font-bold text-[#F7F3EA] shadow-sm hover:brightness-90 transition-colors"
        >
          {buttonText}
        </button>
        <p className="inline-flex items-center gap-1.5 text-xs text-[#1F2937]/80">
          <ShieldCheck className="w-4 h-4 text-[#12263F] shrink-0" aria-hidden="true" />
          <span>Concept sample form — validates locally without transmitting data.</span>
        </p>
      </div>
    </form>
  );
}
