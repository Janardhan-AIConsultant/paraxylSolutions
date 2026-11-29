import { ArrowRight, Check } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/paraxylData';
import { MotionGraphicFrame } from './MotionGraphicFrame';

interface HeroSectionProps {
  onRequestQuote: () => void;
  onBrowseAiCatalog: () => void;
}

const PROOF_METRICS = [
  { value: '13+ Years', label: 'Operating continuously since 2013' },
  { value: '24 Solutions', label: 'AI automation, software & IT services' },
  { value: '24 hrs', label: 'Guaranteed quote & enquiry response' },
  { value: '100%', label: 'Custom-configured to your workflow' },
];

export function HeroSection({ onRequestQuote, onBrowseAiCatalog }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-slate-200/80 bg-[#FAF9F6] pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Proposition Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-slate-600">
                Chirala, Andhra Pradesh <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span> Serving India &amp; Global Clients Since 2013
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-slate-950 text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', lineHeight: 1.08 }}
              >
                AI automation, custom software &amp; dependable IT infrastructure.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Paraxyl Solutions designs custom websites, ecommerce stores, industry ERP applications, and practical AI agents—alongside managed servers, networking, CCTV, and hardware support from one accountable team.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-slate-700 sm:grid-cols-2">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <span>WhatsApp AI, GST OCR &amp; RAG search</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <span>Custom websites, stores &amp; ERPs</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <span>On-site servers, LAN, CCTV &amp; biometrics</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <span>Transparent quotes with zero hidden fees</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onBrowseAiCatalog}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore AI &amp; IT Catalog</span>
              </button>
            </div>
          </div>

          {/* Right Dominant Visual Carrier (16:9 workspace motion graphic) */}
          <div className="lg:col-span-6">
            <MotionGraphicFrame
              src={MEDIA_ASSETS.heroWorkspace}
              alt="Paraxyl software engineers and IT architects collaborating in a modern daylight engineering studio"
              ambient={true}
              flowOverlay="pipeline"
              className="h-full min-h-[280px] rounded-2xl border border-slate-200 sm:min-h-[360px]"
            >
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-slate-200">
                  End-to-End Delivery <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span> Software, AI &amp; On-Site Systems
                </p>
                <p className="mt-1 font-display text-base font-semibold text-white sm:text-lg">
                  Built to your requirements with local training and ongoing AMC support.
                </p>
              </div>
            </MotionGraphicFrame>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div className="mt-10 grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:mt-12 md:grid-cols-4 md:divide-x md:divide-y-0">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-4 sm:px-6 sm:py-5">
              <div className="font-display text-2xl font-bold tracking-tight text-slate-950 tabular-nums sm:text-3xl">
                {metric.value}
              </div>
              <p className="mt-1 text-xs leading-snug text-slate-600 sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
