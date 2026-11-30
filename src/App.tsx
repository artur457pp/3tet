/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AdminModal } from './components/AdminModal';
import { BookingSection } from './components/BookingSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LocationContactSection } from './components/LocationContactSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { StatementSection } from './components/StatementSection';
import { DEFAULT_SETTINGS } from './data/defaultSettings';
import type { ShopSettings } from './types';

const STORAGE_KEY = 'chado_dog_barber_settings_v1';

const loadInitialSettings = (): ShopSettings => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<ShopSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      services:
        Array.isArray(parsed.services) && parsed.services.length > 0
          ? parsed.services
          : DEFAULT_SETTINGS.services,
      openingHours:
        Array.isArray(parsed.openingHours) && parsed.openingHours.length > 0
          ? parsed.openingHours
          : DEFAULT_SETTINGS.openingHours,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
};

export default function App() {
  const [settings, setSettings] = useState<ShopSettings>(loadInitialSettings);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    DEFAULT_SETTINGS.services[0].id
  );
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [settings]);

  const handleSaveSettings = (updated: ShopSettings) => {
    setSettings(updated);
  };

  const handleResetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060606] text-white selection:bg-white selection:text-black">
        <Navbar />

        <main>
          <HeroSection />
          <StatementSection />
          <AboutSection />
          <ServicesSection
            services={settings.services}
            onSelectService={setSelectedServiceId}
            onOpenAdmin={() => setAdminOpen(true)}
          />
          <GallerySection />
          <BookingSection
            services={settings.services}
            whatsappNumber={settings.whatsappNumber}
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
          />
          <LocationContactSection
            settings={settings}
            onOpenAdmin={() => setAdminOpen(true)}
          />
        </main>

        <Footer settings={settings} onOpenAdmin={() => setAdminOpen(true)} />
        <FloatingWhatsApp whatsappNumber={settings.whatsappNumber} />

        <AdminModal
          isOpen={adminOpen}
          settings={settings}
          onSave={handleSaveSettings}
          onReset={handleResetSettings}
          onClose={() => setAdminOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
