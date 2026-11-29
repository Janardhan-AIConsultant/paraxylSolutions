import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PARAXYL_FAQS } from '../data/paraxylData';
import type { FaqItem } from '../types/catalog';

const FAQ_TOPICS: ('All' | FaqItem['topic'])[] = [
  'All',
  'AI & Automation',
  'Web & Software',
  'Domains & Hosting',
  'IT & Hardware',
];

export function FaqSection() {
  const [selectedTopic, setSelectedTopic] = useState<'All' | FaqItem['topic']>('All');
  const [openId, setOpenId] = useState<string>(PARAXYL_FAQS[0].id);

  const visibleFaqs =
    selectedTopic === 'All'
      ? PARAXYL_FAQS
      : PARAXYL_FAQS.filter((item) => item.topic === selectedTopic);

  return (
    <section id="faq" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-blue-700">Frequently Asked Questions</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
            Quick answers on AI services, software, hosting &amp; IT support.
          </h2>
        </div>

        {/* Topic Filter Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {FAQ_TOPICS.map((topic) => {
            const isActive = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => {
                  setSelectedTopic(topic);
                  const first =
                    topic === 'All'
                      ? PARAXYL_FAQS[0]
                      : PARAXYL_FAQS.find((f) => f.topic === topic);
                  if (first) setOpenId(first.id);
                }}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                  isActive
                    ? 'bg-slate-950 text-white'
                    : 'border border-slate-200 bg-[#FAF9F6] text-slate-700 hover:border-slate-300 hover:text-slate-950'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        {/* Accessible Accordion List */}
        <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-[#FAF9F6]">
          {visibleFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="px-5 sm:px-7">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                >
                  <div>
                    <span className="block text-xs font-medium text-blue-700">
                      {faq.topic}
                    </span>
                    <span className="mt-1 block font-display text-base font-semibold text-slate-950 sm:text-lg">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-slate-950' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${faq.id}`}
                    className="pb-6 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
