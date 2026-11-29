import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Globe } from 'lucide-react';
import { DOMAIN_TLDS, HOSTING_CAPABILITIES, HOSTING_PLANS, MEDIA_ASSETS } from '../data/paraxylData';
import { MotionGraphicFrame } from './MotionGraphicFrame';

interface HostingDomainSectionProps {
  onSelectServiceForQuote: (serviceTitle: string, prefillNote?: string) => void;
}

export function HostingDomainSection({ onSelectServiceForQuote }: HostingDomainSectionProps) {
  const [domainInput, setDomainInput] = useState('');
  const [selectedTld, setSelectedTld] = useState<(typeof DOMAIN_TLDS)[number]>('.com');
  const [checkedDomain, setCheckedDomain] = useState<string | null>(null);
  const [domainError, setDomainError] = useState<string | null>(null);

  const handleDomainSearch = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = domainInput
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .replace(/\.(com|in|co\.in|net|org)$/i, '')
      .replace(/[^a-z0-9-]/g, '');

    if (!cleaned || cleaned.length < 2) {
      setDomainError('Enter at least 2 letters or numbers for your domain name.');
      setCheckedDomain(null);
      return;
    }

    setDomainError(null);
    setCheckedDomain(`${cleaned}${selectedTld}`);
  };

  return (
    <section id="domains" className="border-b border-slate-200/80 bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Domain Search Banner */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-blue-700">Domains &amp; Hosting</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl text-balance">
                Find your domain. Host it with one local partner.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Register your website name, get SSD cPanel hosting with business email, and let our team handle DNS, SSL, and renewals without hidden setup fees.
              </p>
            </div>

            <div className="lg:col-span-6">
              <form onSubmit={handleDomainSearch} className="space-y-3" noValidate>
                <label htmlFor="domain-name-input" className="block text-xs font-semibold text-slate-700">
                  Check a domain name for registration
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="flex flex-1 items-center overflow-hidden rounded-lg border border-slate-300 bg-white focus-within:border-blue-700">
                    <span className="pl-3.5 text-sm font-medium text-slate-400 select-none">
                      www.
                    </span>
                    <input
                      id="domain-name-input"
                      type="text"
                      value={domainInput}
                      onChange={(e) => setDomainInput(e.target.value)}
                      placeholder="yourbusiness"
                      className="h-11 w-full bg-transparent px-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    />
                    <select
                      aria-label="Select domain extension"
                      value={selectedTld}
                      onChange={(e) => setSelectedTld(e.target.value as (typeof DOMAIN_TLDS)[number])}
                      className="h-11 border-l border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer"
                    >
                      {DOMAIN_TLDS.map((tld) => (
                        <option key={tld} value={tld}>
                          {tld}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    <span>Check Domain</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span>Supported extensions:</span>
                  {DOMAIN_TLDS.map((tld) => (
                    <button
                      key={tld}
                      type="button"
                      onClick={() => setSelectedTld(tld)}
                      className={`font-mono transition-colors cursor-pointer ${
                        selectedTld === tld
                          ? 'font-semibold text-blue-700 underline underline-offset-4'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {tld}
                    </button>
                  ))}
                </div>

                {domainError && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {domainError}
                  </p>
                )}

                {checkedDomain && (
                  <div className="flex flex-col justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-mono text-sm font-semibold text-slate-950">
                        {checkedDomain}
                      </p>
                      <p className="text-xs text-slate-600">
                        Ready for live availability confirmation and instant DNS setup by Paraxyl.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectServiceForQuote(
                          'Domain Booking & cPanel Hosting',
                          `Please check availability and pricing for domain: ${checkedDomain}`
                        )
                      }
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Register {checkedDomain}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Hosting Plans */}
        <div className="mt-14">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950">
              Fast, managed cPanel hosting plans
            </h3>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Every plan includes domain &amp; DNS configuration, business email setup, free SSL, and ongoing local support.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HOSTING_PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                  plan.popular
                    ? 'border-blue-700 bg-white ring-1 ring-blue-700/15'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-display text-xl font-bold text-slate-950">
                      {plan.name}
                    </h4>
                    {plan.popular && (
                      <span className="text-xs font-semibold text-blue-700">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{plan.audience}</p>

                  <p className="mt-5 font-display text-lg font-bold text-slate-950">
                    {plan.priceLabel}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSelectServiceForQuote(
                      'Domain Booking & cPanel Hosting',
                      `Interested in the ${plan.name} Hosting Plan (${plan.audience}).`
                    )
                  }
                  className={`mt-7 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    plan.popular
                      ? 'bg-blue-700 text-white hover:bg-blue-800'
                      : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>

          {/* 6 Hosting Panel Inclusions + Cloud Security Motion Graphic */}
          <div className="mt-12 grid grid-cols-1 items-center gap-10 border-t border-slate-200 pt-10 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-7">
              {HOSTING_CAPABILITIES.map((cap) => (
                <div key={cap.title}>
                  <h4 className="font-display text-sm font-bold text-slate-950">
                    {cap.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              <MotionGraphicFrame
                src={MEDIA_ASSETS.cloudSecurityGraphic}
                alt="Isometric architectural visual of modular enterprise cloud servers and fiber security core"
                ambient={true}
                flowOverlay="network"
                className="aspect-[4/3] rounded-2xl border border-slate-200"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
