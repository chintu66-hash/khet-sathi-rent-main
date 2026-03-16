import { useLanguage } from '@/i18n/LanguageContext';
import { mockEquipment } from '@/data/mockData';
import { EquipmentCard } from '@/components/EquipmentCard';
import { AIAdvisor } from '@/components/AIAdvisor';
import { WeatherWidget } from '@/components/WeatherWidget';
import { BookingModal } from '@/components/BookingModal';
import { Equipment } from '@/data/mockData';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

const Index = () => {
  const { t } = useLanguage();
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
  const featured = mockEquipment.filter(e => e.isAvailable).slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-transparent" />
        </div>
        <div className="container relative py-20 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-lg"
          >
            <h1 className="font-display text-4xl font-extrabold leading-tight text-card sm:text-5xl">
              {t('hero.title')}
            </h1>
            <p className="mt-4 text-lg text-card/80">{t('hero.subtitle')}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/equipment"
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-lg font-bold text-primary-foreground transition-colors active:opacity-80"
              >
                <Search className="h-5 w-5" />
                {t('hero.cta')}
              </Link>
              <Link
                to="/register"
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-card/30 bg-card/10 px-8 py-4 text-lg font-bold text-card backdrop-blur-sm transition-colors active:opacity-80"
              >
                {t('hero.ownerCta')}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <div className="container py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main - Equipment + AI */}
          <div className="space-y-8 lg:col-span-2">
            <AIAdvisor />

            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-foreground">{t('equipment.title')}</h2>
                <Link to="/equipment" className="flex items-center gap-1 text-sm font-medium text-primary">
                  View all <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {featured.map(item => (
                  <EquipmentCard key={item.id} item={item} onRent={setSelectedEquipment} />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <WeatherWidget />
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {selectedEquipment && (
        <BookingModal equipment={selectedEquipment} onClose={() => setSelectedEquipment(null)} />
      )}
    </div>
  );
};

export default Index;
