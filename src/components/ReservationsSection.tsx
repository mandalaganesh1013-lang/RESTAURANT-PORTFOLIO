import {useState} from 'react';
import {motion} from 'framer-motion';
import {
  Check,
  Clock,
  Copy,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {OPENING_HOURS, RESTAURANT_INFO} from '../data/restaurantData';
import {TeluguDivider} from './TeluguOrnament';

interface ReservationFormData {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  date?: string;
  time?: string;
  guests?: string;
}

function getTodayDateString(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function ReservationsSection() {
  const [form, setForm] = useState<ReservationFormData>({
    name: '',
    phone: '',
    email: '',
    date: getTodayDateString(),
    time: '19:30',
    guests: '4',
    requests: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<ReservationFormData | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.date) {
      next.date = 'Please select a reservation date.';
    }
    if (!form.time) {
      next.time = 'Please select a preferred time.';
    }
    const guestsNum = Number(form.guests);
    if (!guestsNum || guestsNum < 1 || guestsNum > 400) {
      next.guests = 'Enter guests between 1 and 400.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const record = {...form, name: form.name.trim(), phone: form.phone.trim()};
    setSubmittedRequest(record);
    try {
      const existing = JSON.parse(localStorage.getItem('urban_mayabazar_requests') || '[]');
      localStorage.setItem(
        'urban_mayabazar_requests',
        JSON.stringify([{...record, createdAt: new Date().toISOString()}, ...existing].slice(0, 10)),
      );
    } catch {
      // Ignore storage errors
    }
  };

  const buildSummaryText = (req: ReservationFormData) => {
    const lines = [
      `Hello Urban Mayabazar – Family Bar & Kitchen,`,
      `I would like to request a table reservation:`,
      `Name: ${req.name}`,
      `Phone: ${req.phone}`,
      req.email ? `Email: ${req.email}` : null,
      `Date: ${req.date}`,
      `Preferred Time: ${req.time}`,
      `Number of Guests: ${req.guests}`,
      req.requests ? `Special Requests: ${req.requests}` : null,
      `Please confirm availability. Thank you!`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleCopy = async () => {
    if (!submittedRequest) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submittedRequest));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section id="reservations" className="py-20 sm:py-28 bg-[#0B0A09]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Opening Hours Column */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <p className="text-xs tracking-[0.12em] text-[#D4A95B] mb-3">
              Opening Hours
            </p>
            <h2 className="font-display font-semibold text-[#F5EFE6] text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] mb-8">
              Open Every Day, All Week Long
            </h2>

            <div className="border-t border-[#D4A95B]/20 divide-y divide-[#D4A95B]/12 mb-6">
              {OPENING_HOURS.map((row) => (
                <div
                  key={row.day}
                  className="flex items-center justify-between gap-4 py-3.5 text-sm sm:text-[15px]"
                >
                  <span className="text-[#E5DACE] font-medium">{row.day}</span>
                  <span className="text-[#D4A95B] tabular-nums">{row.hours}</span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2.5 text-xs text-[#9A8E7D] leading-relaxed mb-8">
              <Clock className="w-4 h-4 text-[#D4A95B] shrink-0 mt-0.5" aria-hidden="true" />
              <p>{RESTAURANT_INFO.hoursNote}</p>
            </div>

            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-[0.03em] border border-[#D4A95B]/60 text-[#F5EFE6] hover:bg-[#D4A95B]/15 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A95B]"
            >
              <Phone className="w-4 h-4 text-[#D4A95B]" />
              <span>Call Now · {RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </motion.div>

          {/* Table Reservation Form Column */}
          <motion.div
            initial={{opacity: 0, y: 22}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 bg-[#14110F] border border-[#D4A95B]/20 rounded-sm p-6 sm:p-10"
          >
            <p className="text-xs tracking-[0.12em] text-[#D4A95B] mb-2">
              Table Reservations
            </p>
            <h2 className="font-display font-semibold text-[#F5EFE6] text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] mb-3">
              Your Table Is Waiting.
            </h2>
            <p className="text-sm text-[#C8BBA8] leading-relaxed mb-8">
              Submit your preferred date, time, and party size to request a table. Reservations
              are confirmed only after our team contacts you directly by phone or WhatsApp.
            </p>

            {submittedRequest ? (
              <div className="space-y-6">
                <div className="p-5 sm:p-6 bg-[#1C1713] border border-[#D4A95B]/35 rounded-sm">
                  <p className="text-xs tracking-[0.08em] text-[#E2C282] mb-2">
                    Request Prepared — Awaiting Restaurant Confirmation
                  </p>
                  <p className="text-sm text-[#E5DACE] leading-relaxed mb-4">
                    Your table is <strong className="text-[#F5EFE6]">not yet confirmed</strong>.
                    Send this request directly to Urban Mayabazar on WhatsApp or call us to
                    confirm availability.
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-4 border-t border-[#D4A95B]/15">
                    <div>
                      <dt className="text-[11px] text-[#9A8E7D]">Guest Name</dt>
                      <dd className="text-[#F5EFE6] font-medium">{submittedRequest.name}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#9A8E7D]">Phone Number</dt>
                      <dd className="text-[#F5EFE6] tabular-nums">{submittedRequest.phone}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#9A8E7D]">Date &amp; Time</dt>
                      <dd className="text-[#F5EFE6] tabular-nums">
                        {submittedRequest.date} · {submittedRequest.time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#9A8E7D]">Guests</dt>
                      <dd className="text-[#F5EFE6] tabular-nums">{submittedRequest.guests}</dd>
                    </div>
                    {submittedRequest.email && (
                      <div className="sm:col-span-2">
                        <dt className="text-[11px] text-[#9A8E7D]">Email</dt>
                        <dd className="text-[#F5EFE6]">{submittedRequest.email}</dd>
                      </div>
                    )}
                    {submittedRequest.requests && (
                      <div className="sm:col-span-2">
                        <dt className="text-[11px] text-[#9A8E7D]">Special Requests</dt>
                        <dd className="text-[#C8BBA8]">{submittedRequest.requests}</dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
                      buildSummaryText(submittedRequest),
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#C45A32] hover:bg-[#D4693F] text-[#F5EFE6] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Request via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium border border-[#D4A95B]/35 text-[#F5EFE6] hover:bg-[#D4A95B]/10 rounded-sm transition-colors whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#7FBF88]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#D4A95B]" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedRequest(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-3 text-xs text-[#9A8E7D] hover:text-[#F5EFE6] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Edit Request</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs text-[#C8BBA8] mb-1.5"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((s) => ({...s, name: e.target.value}))}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 text-sm bg-[#0D0B0A] border border-[#D4A95B]/20 focus:border-[#D4A95B] rounded-sm text-[#F5EFE6] placeholder:text-[#70665A] focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="text-xs text-[#E07A5F] mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs text-[#C8BBA8] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((s) => ({...s, phone: e.target.value}))}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 text-sm bg-[#0D0B0A] border border-[#D4A95B]/20 focus:border-[#D4A95B] rounded-sm text-[#F5EFE6] placeholder:text-[#70665A] tabular-nums focus:outline-none transition-colors"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#E07A5F] mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-email"
                    className="block text-xs text-[#C8BBA8] mb-1.5"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((s) => ({...s, email: e.target.value}))}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 text-sm bg-[#0D0B0A] border border-[#D4A95B]/20 focus:border-[#D4A95B] rounded-sm text-[#F5EFE6] placeholder:text-[#70665A] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#E07A5F] mt-1">{errors.email}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs text-[#C8BBA8] mb-1.5"
                    >
                      Reservation Date *
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={getTodayDateString()}
                      value={form.date}
                      onChange={(e) => setForm((s) => ({...s, date: e.target.value}))}
                      className="w-full px-4 py-3 text-sm bg-[#0D0B0A] border border-[#D4A95B]/20 focus:border-[#D4A95B] rounded-sm text-[#F5EFE6] tabular-nums focus:outline-none transition-colors [color-scheme:dark]"
                    />
                    {errors.date && (
                      <p className="text-xs text-[#E07A5F] mt-1">{errors.date}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs text-[#C8BBA8] mb-1.5"
                    >
                      Preferred Time *
                    </label>
                    <input
                      id="res-time"
                      type="time"
                      min="11:00"
                      max="23:30"
                      value={form.time}
                      onChange={(e) => setForm((s) => ({...s, time: e.target.value}))}
                      className="w-full px-4 py-3 text-sm bg-[#0D0B0A] border border-[#D4A95B]/20 focus:border-[#D4A95B] rounded-sm text-[#F5EFE6] tabular-nums focus:outline-none transition-colors [color-scheme:dark]"
                    />
                    {errors.time && (
                      <p className="text-xs text-[#E07A5F] mt-1">{errors.time}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs text-[#C8BBA8] mb-1.5"
                    >
                      Number of Guests *
                    </label>
                    <input
                      id="res-guests"
                      type="number"
                      min={1}
                      max={400}
                      value={form.guests}
                      onChange={(e) => setForm((s) => ({...s, guests: e.target.value}))}
                      className="w-full px-4 py-3 text-sm bg-[#0D0B0A] border border-[#D4A95B]/20 focus:border-[#D4A95B] rounded-sm text-[#F5EFE6] tabular-nums focus:outline-none transition-colors"
                    />
                    {errors.guests && (
                      <p className="text-xs text-[#E07A5F] mt-1">{errors.guests}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-requests"
                    className="block text-xs text-[#C8BBA8] mb-1.5"
                  >
                    Special Requests
                  </label>
                  <textarea
                    id="res-requests"
                    rows={3}
                    value={form.requests}
                    onChange={(e) => setForm((s) => ({...s, requests: e.target.value}))}
                    placeholder="Birthday celebration, courtyard seating preference, family table, or banquet inquiry..."
                    className="w-full px-4 py-3 text-sm bg-[#0D0B0A] border border-[#D4A95B]/20 focus:border-[#D4A95B] rounded-sm text-[#F5EFE6] placeholder:text-[#70665A] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold tracking-[0.03em] bg-[#C45A32] hover:bg-[#D4693F] text-[#F5EFE6] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A95B]"
                  >
                    Request a Reservation
                  </button>
                  <p className="text-xs text-[#9A8E7D]">
                    WhatsApp reservation request option provided after validation.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>

        <TeluguDivider className="mt-20 sm:mt-24" />
      </div>
    </section>
  );
}
