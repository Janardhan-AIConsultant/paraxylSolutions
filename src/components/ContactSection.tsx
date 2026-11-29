import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, PARAXYL_CATALOG } from '../data/paraxylData';

interface ContactSectionProps {
  selectedService: string;
  prefilledMessage: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactSection({
  selectedService,
  prefilledMessage,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(selectedService || 'AI WhatsApp & Web Support Assistants');
  const [message, setMessage] = useState(prefilledMessage || '');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmittedRef(null);
    }
  }, [selectedService]);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
      setSubmittedRef(null);
    }
  }, [prefilledMessage]);

  const serviceOptions = [
    ...PARAXYL_CATALOG.map((item) => item.title),
    'AI & Automation Consultation',
    'Custom Requirement',
    'Other',
  ];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.trim()) {
      const digits = phone.replace(/[\s\-()+]/g, '');
      if (digits.length < 7 || !/^\d+$/.test(digits)) {
        nextErrors.phone = 'Enter a valid phone number or leave this field blank.';
      }
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note (at least 10 characters) about what you need.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) {
      return;
    }
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    const refCode = `PX-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  const whatsappPrefillUrl = `${COMPANY_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hello Paraxyl Solutions, I would like a quote for: ${service}.\nName: ${name || 'Website Visitor'}\nDetails: ${message || 'Please share pricing and timeline.'}`
  )}`;

  return (
    <section id="contact" className="bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-blue-700">Contact Us</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
              Tell us what you need. We reply within 24 hours.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Ask for an itemised quote, request an AI workflow or software demo, book an on-site visit in Chirala, or get technical support.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Email Enquiries</p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-slate-950">
                    {COMPANY_INFO.email}
                  </p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Phone Support</p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-slate-950 tabular-nums">
                    {COMPANY_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Instant Chat</p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-slate-950">
                    Chat on WhatsApp
                  </p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Office Address · Get Directions</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right High-Converting Validated Lead Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              {submittedRef ? (
                <div role="status" className="py-6">
                  <div className="flex items-center gap-3 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <span className="font-display text-xl font-bold text-slate-950">
                      Enquiry Prepared ({submittedRef})
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Thank you, <span className="font-semibold text-slate-950">{name}</span>. Your brief for{' '}
                    <span className="font-semibold text-slate-950">{service}</span> is ready. For the fastest turnaround, send it directly via WhatsApp or email below, or submit another request.
                  </p>

                  <div className="mt-6 rounded-xl border border-slate-200 bg-[#FAF9F6] p-4 text-sm text-slate-700">
                    <p>
                      <span className="font-semibold text-slate-950">Service:</span> {service}
                    </p>
                    <p className="mt-1">
                      <span className="font-semibold text-slate-950">Contact:</span> {email}
                      {phone ? ` · ${phone}` : ''}
                    </p>
                    <p className="mt-1">
                      <span className="font-semibold text-slate-950">Notes:</span> {message}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp Now</span>
                    </a>

                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                        `Enquiry: ${service} (${submittedRef})`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nService: ${service}\n\n${message}`
                      )}`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setMessage('');
                      }}
                      className="inline-flex min-h-[44px] items-center px-3 text-sm font-medium text-slate-600 hover:text-slate-950 cursor-pointer"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-800">
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rajesh Kumar"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-800">
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-slate-800">
                        Phone / WhatsApp <span className="font-normal text-slate-500">(optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98857 19991"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-service" className="block text-sm font-semibold text-slate-800">
                        Service or AI Solution
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none cursor-pointer"
                      >
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-company-code">Leave this empty</label>
                    <input
                      id="contact-company-code"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-800">
                      How can we help?
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your website, AI workflow, software, server, or CCTV requirements..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap cursor-pointer"
                    >
                      Send Enquiry
                    </button>

                    <p className="text-xs text-slate-500">
                      Your details are used only to reply to your enquiry. Never shared or sold.
                    </p>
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
