import { useState } from 'react';
import { AboutAndContactCta } from './components/AboutAndContactCta';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import {
  ContactModal,
  LegalModal,
  ServiceDetailModal,
  WalkthroughModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProcessAndFocusAreas } from './components/ProcessAndFocusAreas';
import { ServicesSection } from './components/ServicesSection';
import { SolutionsDashboard } from './components/SolutionsDashboard';
import { DashboardTabKey, ServiceItem } from './data/siteData';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState('');
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeDashboardTab, setActiveDashboardTab] = useState<DashboardTabKey>('biostatistics');

  const scrollToContact = (prefill?: string) => {
    if (prefill) setContactPrefill(prefill);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const openContactModal = (prefill = '') => {
    setContactPrefill(prefill);
    setContactOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#1C2323]">
      <Hero
        navbar={
          <Navbar
            onJumpToContact={() => scrollToContact()}
            onSelectService={(service) => setSelectedService(service)}
            onSelectFocusArea={(tab) => setActiveDashboardTab(tab)}
          />
        }
        onGetStarted={() => scrollToContact('Biostatistics')}
        onHowItWorks={() => setWalkthroughOpen(true)}
      />

      <main>
        <ServicesSection onSelectService={(service) => setSelectedService(service)} />

        <SolutionsDashboard
          activeTab={activeDashboardTab}
          onChangeTab={setActiveDashboardTab}
          onJumpToContact={() => scrollToContact()}
        />

        <ProcessAndFocusAreas onJumpToContact={(pillar) => scrollToContact(pillar)} />

        <AboutAndContactCta onOpenContactModal={openContactModal} />
      </main>

      <Footer
        onOpenContact={() => scrollToContact()}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      {/* Interactive Dialogs */}
      <ContactModal
        open={contactOpen}
        prefillService={contactPrefill}
        onClose={() => setContactOpen(false)}
      />

      <WalkthroughModal
        open={walkthroughOpen}
        onClose={() => setWalkthroughOpen(false)}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
