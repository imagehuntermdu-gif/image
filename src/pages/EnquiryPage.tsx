import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  STUDIO_IMAGES,
  STUDIO_INFO,
} from '../data/studioData';
import { EditorialImage } from '../components/EditorialImage';

export interface EnquiryPrefill {
  eventType?: string;
  packageTier?: string;
  packagePrice?: string;
}

interface EnquiryPageProps {
  prefill?: EnquiryPrefill;
}

const EVENT_TYPE_OPTIONS = [
  'Wedding',
  'Engagement',
  'Baby Shower',
  'Born Baby Shoot',
  'Corporate Event',
  'Product Shoot',
  'Cinematic Film Only',
];

export function EnquiryPage({ prefill }: EnquiryPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState(prefill?.eventType || 'Wedding');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('Madurai, Tamil Nadu');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefill?.eventType) {
      const matched = EVENT_TYPE_OPTIONS.find(
        (opt) => opt.toLowerCase() === prefill.eventType?.toLowerCase()
      );
      setEventType(matched || prefill.eventType);
    }

    if (prefill?.packageTier) {
      const priceNote = prefill.packagePrice ? ` (${prefill.packagePrice})` : '';
      setMessage(
        `I am interested in the ${prefill.eventType || 'Wedding'} — ${prefill.packageTier} package${priceNote}. Please share date availability and custom details.`
      );
    }
  }, [prefill]);

  const composeWhatsAppSummary = () => {
    const lines = [
      `Hello IMAGE HUNTER'S,`,
      `I would like to enquire about booking your studio.`,
      name ? `Name: ${name}` : '',
      phone ? `Phone: ${phone}` : '',
      email ? `Email: ${email}` : '',
      `Event Type: ${eventType}`,
      eventDate ? `Event Date: ${eventDate}` : '',
      location ? `Location: ${location}` : '',
      message ? `Notes: ${message}` : '',
    ].filter(Boolean);

    return buildWhatsAppUrl(lines.join('\n'));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Please enter your name, phone number, and email address so our studio can reach you.');
      return;
    }

    const refCode = `IH-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedRef(refCode);
  };

  return (
    <div className="bg-[#050505] pt-28 pb-24 lg:pt-36">
      <section className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.22em] text-[#C9A96E]">Studio Concierge</p>
          <h1 className="mt-4 font-display text-5xl font-light leading-[1.05] text-[#F5F4F0] sm:text-6xl lg:text-7xl">
            Begin Your Story With Us
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A8A59E] sm:text-base">
            Share your celebration dates, venue in Tamil Nadu, and photography vision. Our Madurai
            creative director responds personally within 24 hours.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Column: Direct Studio Concierge */}
          <aside className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="space-y-8 border border-white/[0.08] bg-[#0B0B0B] p-8 sm:p-10">
              <div>
                <p className="text-xs tracking-[0.2em] text-[#C9A96E]">Direct Telephone</p>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="mt-2 inline-flex items-center gap-3 font-display text-3xl font-light text-[#F5F4F0] transition-colors hover:text-[#C9A96E] tabular-nums"
                >
                  <Phone className="h-5 w-5 text-[#C9A96E]" />
                  <span>{STUDIO_INFO.phoneDisplay}</span>
                </a>
                <p className="mt-1.5 text-xs text-[#8E8B84]">
                  Tap to call directly · Available daily 9:30 AM – 8:30 PM
                </p>
              </div>

              <div className="h-px bg-white/[0.08]" />

              <div className="space-y-4">
                <a
                  href={composeWhatsAppSummary()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between bg-[#C9A96E] px-6 py-4 text-xs font-medium tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#DFC798]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp ({STUDIO_INFO.phoneRaw})</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>

                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between border border-white/15 px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-[#F5F4F0] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Instagram className="h-4 w-4 text-[#C9A96E]" />
                    <span>Instagram · {STUDIO_INFO.instagramHandle}</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>

              <div className="h-px bg-white/[0.08]" />

              <div className="space-y-2">
                <p className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#C9A96E]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Studio Address</span>
                </p>
                <p className="text-sm text-[#F5F4F0]">{STUDIO_INFO.addressLine}</p>
                <p className="text-xs text-[#A8A59E]">{STUDIO_INFO.coverage}</p>
              </div>
            </div>

            {/* Subtle Visual Editorial Frame */}
            <div className="hidden overflow-hidden border border-white/[0.08] lg:block">
              <div className="aspect-[16/10] w-full">
                <EditorialImage
                  src={STUDIO_IMAGES.engagement}
                  alt="IMAGE HUNTER'S Tamil Nadu destination photography"
                  objectPosition="center 32%"
                  treatment="noir-gold"
                  className="h-full w-full"
                />
              </div>
            </div>
          </aside>

          {/* Right Column: Luxury Minimalist Enquiry Form */}
          <div className="border border-white/[0.08] bg-[#0B0B0B] p-8 sm:p-12 lg:col-span-7">
            {submittedRef ? (
              <div className="flex h-full flex-col justify-center py-8">
                <CheckCircle2 className="h-10 w-10 text-[#C9A96E]" />
                <p className="mt-5 text-xs tracking-[0.2em] text-[#C9A96E] tabular-nums">
                  Enquiry Received · Ref {submittedRef}
                </p>
                <h2 className="mt-3 font-display text-4xl font-light text-[#F5F4F0]">
                  Thank You, {name}.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#B8B4AC]">
                  Your inquiry for <span className="text-[#F5F4F0]">{eventType}</span>
                  {eventDate ? ` on ${eventDate}` : ''} in{' '}
                  <span className="text-[#F5F4F0]">{location || 'Tamil Nadu'}</span> has been
                  logged with our Madurai studio concierge. For immediate confirmation, you may also
                  send your brief directly to our WhatsApp line.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={composeWhatsAppSummary()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#C9A96E] px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#DFC798]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Brief via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setEventDate('');
                      setMessage('');
                    }}
                    className="border border-white/15 px-6 py-3.5 text-xs tracking-[0.14em] text-[#A8A59E] transition-colors hover:border-[#C9A96E] hover:text-[#F5F4F0]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                <div className="flex flex-col gap-1 border-b border-white/[0.08] pb-6">
                  <h2 className="font-display text-3xl font-light text-[#F5F4F0]">
                    Commission Enquiry Form
                  </h2>
                  {prefill?.packageTier && (
                    <p className="text-xs text-[#C9A96E]">
                      Selected Package: {prefill.eventType} · {prefill.packageTier}
                      {prefill.packagePrice ? ` (${prefill.packagePrice})` : ''}
                    </p>
                  )}
                </div>

                {error && (
                  <div
                    role="alert"
                    className="border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs tracking-[0.14em] text-[#A8A59E]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Karthik Sundaram"
                      className="mt-2.5 w-full border-b border-white/15 bg-transparent pb-3 text-sm text-[#F5F4F0] placeholder:text-[#5B5852] focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs tracking-[0.14em] text-[#A8A59E]"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-2.5 w-full border-b border-white/15 bg-transparent pb-3 text-sm text-[#F5F4F0] tabular-nums placeholder:text-[#5B5852] focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs tracking-[0.14em] text-[#A8A59E]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2.5 w-full border-b border-white/15 bg-transparent pb-3 text-sm text-[#F5F4F0] placeholder:text-[#5B5852] focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-event-type"
                      className="block text-xs tracking-[0.14em] text-[#A8A59E]"
                    >
                      Event Type
                    </label>
                    <select
                      id="enquiry-event-type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="mt-2.5 w-full border-b border-white/15 bg-[#0B0B0B] pb-3 text-sm text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                    >
                      {EVENT_TYPE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0B0B0B] text-[#F5F4F0]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-date"
                      className="block text-xs tracking-[0.14em] text-[#A8A59E]"
                    >
                      Event Date
                    </label>
                    <input
                      id="enquiry-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="mt-2.5 w-full border-b border-white/15 bg-transparent pb-3 text-sm text-[#F5F4F0] tabular-nums focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-location"
                      className="block text-xs tracking-[0.14em] text-[#A8A59E]"
                    >
                      Event Location / Venue
                    </label>
                    <input
                      id="enquiry-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="City or Venue in Tamil Nadu"
                      className="mt-2.5 w-full border-b border-white/15 bg-transparent pb-3 text-sm text-[#F5F4F0] placeholder:text-[#5B5852] focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs tracking-[0.14em] text-[#A8A59E]"
                  >
                    Tell Us About Your Celebration
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share the number of sessions, rituals, venue atmosphere, or any specific film & photography aspirations..."
                    className="mt-2.5 w-full resize-none border-b border-white/15 bg-transparent pb-3 text-sm leading-relaxed text-[#F5F4F0] placeholder:text-[#5B5852] focus:border-[#C9A96E] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#C9A96E] px-8 py-4 text-xs font-medium tracking-[0.16em] text-[#050505] transition-colors hover:bg-[#DFC798] whitespace-nowrap"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Submit Enquiry</span>
                  </button>

                  <a
                    href={composeWhatsAppSummary()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-white/15 px-6 py-4 text-xs font-medium tracking-[0.14em] text-[#F5F4F0] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C9A96E]" />
                    <span>Send Directly via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
