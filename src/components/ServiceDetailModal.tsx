import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { CatalogServiceItem } from '../types/catalog';
import { ServiceIcon } from './ServiceIcon';

interface ServiceDetailModalProps {
  service: CatalogServiceItem | null;
  onClose: () => void;
  onSelectForQuote: (serviceTitle: string) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onSelectForQuote,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-slate-200 bg-white p-6 shadow-xl sm:rounded-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-700">
              <ServiceIcon name={service.icon} className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">
                {service.categoryLabel}
                <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                <span>{service.deliveryWindow}</span>
                <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                <span>{service.deployment}</span>
              </p>
              <h3
                id="service-modal-title"
                className="mt-1 font-display text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
              >
                {service.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900">
              Overview &amp; Business Fit
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {service.fullDescription}
            </p>
          </div>

          <div className="border-t border-slate-200 pt-5">
            <h4 className="font-display text-sm font-semibold text-slate-900">
              What Is Included
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-slate-500">Expected Outcome</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {service.outcomeSummary}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Primary Industries</p>
              <p className="mt-1 text-sm text-slate-700">
                {service.industries.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
          >
            Back to Catalog
          </button>

          <button
            type="button"
            onClick={() => {
              const title = service.title;
              onClose();
              onSelectForQuote(title);
            }}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap cursor-pointer"
          >
            <span>Request Quote for This Solution</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
