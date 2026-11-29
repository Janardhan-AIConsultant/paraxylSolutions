import { COMPANY_INFO, MEDIA_ASSETS, WHY_PARAXYL_POINTS } from '../data/paraxylData';
import { MotionGraphicFrame } from './MotionGraphicFrame';

export function WhyUsAndAboutSection() {
  return (
    <section id="about" className="border-b border-slate-200/80 bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Why Choose Us Grid */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <MotionGraphicFrame
              src={MEDIA_ASSETS.infrastructureHub}
              alt="Organized enterprise server rack and structured network cabling inside a clean IT operations room"
              ambient={true}
              flowOverlay="network"
              className="h-full min-h-[260px] rounded-2xl border border-slate-200"
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-semibold text-blue-700">Why Choose Paraxyl</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
                A local IT partner you can rely on—from code to cabling.
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {WHY_PARAXYL_POINTS.map((point, index) => (
                  <div
                    key={point.title}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <p className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                      0{index + 1}.
                    </p>
                    <h3 className="mt-2 font-display text-base font-bold text-slate-950">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* About Paraxyl Solutions Pvt. Ltd. */}
        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-slate-500">
                About {COMPANY_INFO.legalName} <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span> Founded {COMPANY_INFO.foundedYear}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl text-balance">
                Helping businesses grow with practical technology since 2013.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {COMPANY_INFO.legalName} was founded in {COMPANY_INFO.foundedYear} in Chirala, Andhra Pradesh. What started as a dedicated software development company has grown into a full-spectrum technology partner for businesses, schools, trusts, clinics, and commercial organisations—combining modern AI automation and custom web software with reliable on-site servers, networks, hardware, and security systems.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-slate-200 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              <div>
                <div className="font-display text-3xl font-bold text-slate-950 tabular-nums">
                  13+
                </div>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">Years in business</p>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-slate-950 tabular-nums">
                  1
                </div>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">Point of contact for all IT</p>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-slate-950 tabular-nums">
                  8
                </div>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">AI automation solutions</p>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-slate-950 tabular-nums">
                  100%
                </div>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">Custom-built to workflow</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
