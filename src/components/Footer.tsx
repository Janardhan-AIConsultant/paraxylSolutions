import { ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/paraxylData';
import type { ServiceCategory } from '../types/catalog';

interface FooterProps {
  onFilterCategory: (cat: ServiceCategory) => void;
}

export function Footer({ onFilterCategory }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-4">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-slate-950"
            >
              {COMPANY_INFO.name}
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">
              AI automation, custom websites, web applications, cloud hosting, servers, networking, IT support, hardware, and security systems since 2013.
            </p>
          </div>

          {/* AI & Software Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-slate-950">
              AI, Web &amp; Software
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onFilterCategory('ai')}
                  className="hover:text-slate-950 hover:underline cursor-pointer"
                >
                  AI Services Catalog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onFilterCategory('web')}
                  className="hover:text-slate-950 hover:underline cursor-pointer"
                >
                  Custom Websites &amp; Ecommerce
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onFilterCategory('apps')}
                  className="hover:text-slate-950 hover:underline cursor-pointer"
                >
                  Industry Applications
                </button>
              </li>
              <li>
                <a href="#domains" className="hover:text-slate-950 hover:underline">
                  Domains &amp; cPanel Hosting
                </a>
              </li>
            </ul>
          </div>

          {/* IT & Hardware Links */}
          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold text-slate-950">
              IT &amp; Hardware
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onFilterCategory('infrastructure')}
                  className="hover:text-slate-950 hover:underline cursor-pointer"
                >
                  Servers &amp; Networking
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onFilterCategory('infrastructure')}
                  className="hover:text-slate-950 hover:underline cursor-pointer"
                >
                  IT Support &amp; AMC
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onFilterCategory('hardware')}
                  className="hover:text-slate-950 hover:underline cursor-pointer"
                >
                  Computers &amp; Laptops
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onFilterCategory('hardware')}
                  className="hover:text-slate-950 hover:underline cursor-pointer"
                >
                  CCTV &amp; Biometrics
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-slate-950">
              Contact
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-slate-950 hover:underline">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <a href={COMPANY_INFO.phoneHref} className="tabular-nums hover:text-slate-950 hover:underline">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li>{COMPANY_INFO.address}</li>
              <li>
                <a
                  href={COMPANY_INFO.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-950 hover:underline"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            &copy; 2026 {COMPANY_INFO.legalName}. All rights reserved.
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-950"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
