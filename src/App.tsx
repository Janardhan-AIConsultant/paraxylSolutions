import { useState } from 'react';
import { ChatbotWidget } from './components/ChatbotWidget';
import { ContactSection } from './components/ContactSection';
import { CustomProcessAndAppsSection } from './components/CustomProcessAndAppsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HostingDomainSection } from './components/HostingDomainSection';
import { Navbar } from './components/Navbar';
import { ServiceCatalogSection } from './components/ServiceCatalogSection';
import { TestimonialSection } from './components/TestimonialSection';
import { WhyUsAndAboutSection } from './components/WhyUsAndAboutSection';
import type { ServiceCategory } from './types/catalog';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [selectedService, setSelectedService] = useState<string>(
    'AI WhatsApp & Web Support Assistants'
  );
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForQuote = (serviceTitle: string, prefillNote?: string) => {
    setSelectedService(serviceTitle);
    if (prefillNote) {
      setPrefilledMessage(prefillNote);
    }
    scrollToSection('#contact');
  };

  const handleFilterAndScrollToCatalog = (category: ServiceCategory) => {
    setActiveCategory(category);
    scrollToSection('#catalog');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
      <Navbar onRequestQuote={() => scrollToSection('#contact')} />

      <main>
        <HeroSection
          onRequestQuote={() => scrollToSection('#contact')}
          onBrowseAiCatalog={() => handleFilterAndScrollToCatalog('all')}
        />

        <ServiceCatalogSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectServiceForQuote={handleSelectServiceForQuote}
        />

        <HostingDomainSection onSelectServiceForQuote={handleSelectServiceForQuote} />

        <CustomProcessAndAppsSection
          onSelectServiceForQuote={handleSelectServiceForQuote}
          onFilterIndustryApps={() => handleFilterAndScrollToCatalog('apps')}
        />

        <WhyUsAndAboutSection />

        <TestimonialSection onSelectServiceForQuote={handleSelectServiceForQuote} />

        <FaqSection />

        <ContactSection
          selectedService={selectedService}
          prefilledMessage={prefilledMessage}
        />
      </main>

      <Footer onFilterCategory={handleFilterAndScrollToCatalog} />

      <ChatbotWidget onRequestQuote={() => scrollToSection('#contact')} />
    </div>
  );
}
