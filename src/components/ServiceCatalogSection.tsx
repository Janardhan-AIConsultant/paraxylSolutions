import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  CATEGORY_TABS,
  INDUSTRY_OPTIONS,
  MEDIA_ASSETS,
  PARAXYL_CATALOG,
} from '../data/paraxylData';
import type {
  CatalogServiceItem,
  IndustryFilter,
  ServiceCategory,
  SortOrder,
} from '../types/catalog';
import { ServiceDetailModal } from './ServiceDetailModal';
import { ServiceIcon } from './ServiceIcon';
import { MotionGraphicFrame } from './MotionGraphicFrame';

interface ServiceCatalogSectionProps {
  activeCategory: ServiceCategory;
  onCategoryChange: (cat: ServiceCategory) => void;
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export function ServiceCatalogSection({
  activeCategory,
  onCategoryChange,
  onSelectServiceForQuote,
}: ServiceCatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState<IndustryFilter>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('recommended');
  const [selectedService, setSelectedService] = useState<CatalogServiceItem | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut "/" focuses search input when not typing inside another input
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<ServiceCategory, number> = {
      all: PARAXYL_CATALOG.length,
      ai: 0,
      web: 0,
      apps: 0,
      infrastructure: 0,
      hardware: 0,
    };
    for (const item of PARAXYL_CATALOG) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredServices = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const matches = PARAXYL_CATALOG.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      if (industryFilter !== 'all' && !item.industries.includes(industryFilter)) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const haystack = [
        item.title,
        item.categoryLabel,
        item.shortSummary,
        item.fullDescription,
        item.deployment,
        item.outcomeSummary,
        ...item.deliverables,
        ...item.industries,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });

    if (sortOrder === 'alphabetical') {
      return [...matches].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortOrder === 'fastest') {
      return [...matches].sort((a, b) => a.deliveryDaysEstimate - b.deliveryDaysEstimate);
    }
    // Recommended: featured first, then AI & Core order
    return [...matches].sort((a, b) => {
      if (Boolean(a.featured) !== Boolean(b.featured)) {
        return a.featured ? -1 : 1;
      }
      return 0;
    });
  }, [activeCategory, industryFilter, searchQuery, sortOrder]);

  const hasActiveFilters =
    activeCategory !== 'all' || industryFilter !== 'all' || searchQuery.trim().length > 0;

  const resetAllFilters = () => {
    setSearchQuery('');
    setIndustryFilter('all');
    setSortOrder('recommended');
    onCategoryChange('all');
  };

  return (
    <section id="catalog" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">
              AI &amp; Full-Stack IT Services Catalog
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl">
              Everything your business needs from AI, software &amp; IT—searchable in one place.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Filter by AI automation, custom web development, industry software, office servers, or security hardware to inspect deliverables and request an itemised quote.
            </p>
          </div>

          <div className="text-sm text-slate-600 tabular-nums lg:text-right">
            Showing <span className="font-semibold text-slate-950">{filteredServices.length}</span> of{' '}
            <span className="font-semibold text-slate-950">{PARAXYL_CATALOG.length}</span> solutions
          </div>
        </div>

        {/* Featured AI Catalog Banner when browsing All or AI */}
        {(activeCategory === 'all' || activeCategory === 'ai') && !searchQuery.trim() && (
          <div className="mt-10 grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold text-blue-700">
                  Paraxyl AI Services Division <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span> 8 Production Offerings
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl text-balance">
                  Practical AI built onto your existing WhatsApp, GST billing &amp; CCTV workflows.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Rather than disconnected AI experiments, we deploy multilingual WhatsApp assistants, GST invoice &amp; LR note OCR, private document search (RAG), demand forecasting, and IP camera analytics designed for measurable daily time savings.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {activeCategory !== 'ai' ? (
                  <button
                    type="button"
                    onClick={() => onCategoryChange('ai')}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                  >
                    <span>Filter AI Services Only (8)</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote('AI & Automation Consultation')}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap cursor-pointer"
                  >
                    <span>Book an AI Workflow Audit</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                <span className="text-xs text-slate-500">
                  Cloud or local server deployment <span aria-hidden="true" className="mx-1">·</span> Full staff training included
                </span>
              </div>
            </div>

            <div className="border-t border-slate-200 lg:col-span-5 lg:border-t-0 lg:border-l">
              <MotionGraphicFrame
                src={MEDIA_ASSETS.aiPipelineGraphic}
                alt="Isometric architectural visual of automated document routing and structured AI data pipeline"
                ambient={true}
                flowOverlay="pipeline"
                className="h-full min-h-[240px]"
              />
            </div>
          </div>
        )}

        {/* Search & Filter Control Toolbar */}
        <div className="mt-10 space-y-4 rounded-2xl border border-slate-200 bg-[#FAF9F6] p-4 sm:p-5">
          {/* Row 1: Search Input + Industry + Sort */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-6">
              <label htmlFor="catalog-search" className="sr-only">
                Search AI and IT services
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search AI WhatsApp, GST OCR, ERP, CCTV, hosting..."
                className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="md:col-span-3">
              <label htmlFor="industry-filter" className="sr-only">
                Filter by industry
              </label>
              <div className="relative">
                <SlidersHorizontal
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <select
                  id="industry-filter"
                  value={industryFilter}
                  onChange={(e) => setIndustryFilter(e.target.value as IndustryFilter)}
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-800 focus:border-blue-700 focus:outline-none cursor-pointer"
                >
                  {INDUSTRY_OPTIONS.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry === 'all' ? 'All Industries' : industry}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="sort-order" className="sr-only">
                Sort services
              </label>
              <select
                id="sort-order"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-800 focus:border-blue-700 focus:outline-none cursor-pointer"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="fastest">Sort: Fastest Launch</option>
                <option value="alphabetical">Sort: A to Z</option>
              </select>
            </div>
          </div>

          {/* Row 2: Interactive Category Filter Tabs */}
          <div className="flex items-center justify-between gap-4 border-t border-slate-200/80 pt-3">
            <div
              role="tablist"
              aria-label="Filter catalog by service category"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(tab.id)}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                      isActive
                        ? 'bg-blue-700 text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:text-slate-950'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`tabular-nums text-xs ${
                        isActive ? 'text-blue-100' : 'text-slate-400'
                      }`}
                    >
                      ({categoryCounts[tab.id]})
                    </span>
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="hidden shrink-0 text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline whitespace-nowrap cursor-pointer sm:inline-block"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Catalog Grid or Empty State */}
        {filteredServices.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#FAF9F6] px-6 py-14 text-center">
            <h3 className="font-display text-lg font-semibold text-slate-950">
              No matching services found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              Try clearing your search term or switching industry filters—or describe your custom requirement and our team will build it for you.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                Show All {PARAXYL_CATALOG.length} Solutions
              </button>
              <button
                type="button"
                onClick={() => onSelectServiceForQuote('Custom Requirement')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 cursor-pointer"
              >
                Ask About a Custom Build
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300"
              >
                <div>
                  {/* Quiet Unboxed Metadata Header (Zero-Pill Rule) */}
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-medium text-slate-500 truncate">
                      <span className={service.isNewAiOffering ? 'font-semibold text-blue-700' : ''}>
                        {service.categoryLabel}
                      </span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                      <span>{service.deliveryWindow}</span>
                    </p>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
                      <ServiceIcon name={service.icon} className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-950">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.shortSummary}
                  </p>

                  {/* Top 3 concrete deliverables */}
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {service.deliverables.slice(0, 3).map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700" aria-hidden="true" />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Actions */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex min-h-[40px] items-center text-xs font-semibold text-slate-700 transition-colors hover:text-slate-950 hover:underline whitespace-nowrap cursor-pointer"
                  >
                    View Specs
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(service.title)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectForQuote={onSelectServiceForQuote}
      />
    </section>
  );
}
