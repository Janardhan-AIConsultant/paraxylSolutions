import { ArrowRight, Check } from 'lucide-react';
import { CUSTOM_PROCESS_STEPS, MEDIA_ASSETS } from '../data/paraxylData';
import { MotionGraphicFrame } from './MotionGraphicFrame';

interface CustomProcessAndAppsSectionProps {
  onSelectServiceForQuote: (serviceTitle: string, prefillNote?: string) => void;
  onFilterIndustryApps: () => void;
}

const OTHER_VERTICALS = [
  'Hospital & Clinic Management',
  'Warehouse Inventory',
  'Payroll & HR Attendance',
  'Lead & Customer CRM',
  'Real Estate Listings',
  'Gym & Coaching Institutes',
];

export function CustomProcessAndAppsSection({
  onSelectServiceForQuote,
  onFilterIndustryApps,
}: CustomProcessAndAppsSectionProps) {
  return (
    <section id="custom" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Story + Editorial Image */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-blue-700">Custom Solutions</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
                Your requirements. Your design. Built around your staff.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                No two businesses work the exact same way, so we do not force one-size-fits-all templates. We sit down with your team, map how your approvals and billing run, and engineer custom software or AI workflows to match.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <span>Your own branding, bill formats, and colour system</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <span>Features chosen for your workflow—nothing bloated</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <span>Works seamlessly across desktop, tablet, and mobile</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <span>Deploy in the cloud or on your own office server</span>
                </li>
              </ul>
            </div>

            <MotionGraphicFrame
              src={MEDIA_ASSETS.softwareEngineering}
              alt="Developer reviewing responsive business software across laptop and tablet"
              ambient={true}
              className="mt-8 aspect-[4/3] rounded-2xl border border-slate-200"
            />
          </div>

          {/* Right 4-Step Editorial Process + Proven Industry Apps Callout */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-slate-950">
                How we deliver custom software &amp; AI
              </h3>

              <ol className="mt-6 divide-y divide-slate-200">
                {CUSTOM_PROCESS_STEPS.map((step) => (
                  <li key={step.number} className="flex gap-5 py-5 first:pt-0 last:pb-0">
                    <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums shrink-0 pt-0.5">
                      {step.number}.
                    </span>
                    <div>
                      <h4 className="font-display text-base font-bold text-slate-950">
                        {step.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-7 border-t border-slate-200 pt-6">
                <button
                  type="button"
                  onClick={() => onSelectServiceForQuote('Custom Web Applications')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap cursor-pointer"
                >
                  <span>Discuss Your Requirement</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold text-slate-500">
                Industry-Ready Software <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span> 6+ Proven Platforms
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-950">
                Logistics, Schools, Hotels, GST ERP, Restaurants &amp; More
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Need a proven system configured quickly? Our core business applications are ready to customise for {OTHER_VERTICALS.join(', ')} and more.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onFilterIndustryApps}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                >
                  <span>Browse Ready Applications</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
