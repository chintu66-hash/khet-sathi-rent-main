import { useState, useMemo } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { mockEquipment, Equipment } from '@/data/mockData';
import { EquipmentCard } from '@/components/EquipmentCard';
import { BookingModal } from '@/components/BookingModal';
import { Search, SlidersHorizontal } from 'lucide-react';

const categories = [
  'all', 'Tractor', 'Harvester', 'Rotavator', 'Cultivator', 'Seeder', 'Sprayer', 'Plough',
  'Power Tiller', 'Paddy Transplanter', 'Thresher', 'Sugarcane Harvester',
  'Laser Land Leveler', 'Mulcher', 'Disc Harrow', 'Seed Drill',
  'Fertilizer Spreader', 'Boom Sprayer', 'Potato Harvester', 'Maize Sheller',
  'Reaper', 'Bale Loader', 'Chaff Cutter', 'Water Pump', 'Tractor Trailer',
  'Soil Cultivator', 'Rotary Tiller', 'Post Hole Digger',
] as const;

const categoryKeys: Record<string, string> = {
  all: 'equipment.all', Tractor: 'equipment.tractor', Harvester: 'equipment.harvester',
  Rotavator: 'equipment.rotavator', Cultivator: 'equipment.cultivator', Seeder: 'equipment.seeder',
  Sprayer: 'equipment.sprayer', Plough: 'equipment.plough',
  'Power Tiller': 'equipment.powerTiller', 'Paddy Transplanter': 'equipment.paddyTransplanter',
  Thresher: 'equipment.thresher', 'Sugarcane Harvester': 'equipment.sugarcaneHarvester',
  'Laser Land Leveler': 'equipment.laserLandLeveler', Mulcher: 'equipment.mulcher',
  'Disc Harrow': 'equipment.discHarrow', 'Seed Drill': 'equipment.seedDrill',
  'Fertilizer Spreader': 'equipment.fertilizerSpreader', 'Boom Sprayer': 'equipment.boomSprayer',
  'Potato Harvester': 'equipment.potatoHarvester', 'Maize Sheller': 'equipment.maizeSheller',
  Reaper: 'equipment.reaper', 'Bale Loader': 'equipment.baleLoader',
  'Chaff Cutter': 'equipment.chaffCutter', 'Water Pump': 'equipment.waterPump',
  'Tractor Trailer': 'equipment.tractorTrailer', 'Soil Cultivator': 'equipment.soilCultivator',
  'Rotary Tiller': 'equipment.rotaryTiller', 'Post Hole Digger': 'equipment.postHoleDigger',
};

const EquipmentPage = () => {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  const filtered = useMemo(() => {
    return mockEquipment.filter(e => {
      if (category !== 'all' && e.category !== category) return false;
      if (availableOnly && !e.isAvailable) return false;
      if (search && !e.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [search, category, availableOnly]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6">
        <h1 className="font-display text-3xl font-bold text-foreground">{t('equipment.title')}</h1>

        {/* Search */}
        <div className="mt-4 flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={t('equipment.search')}
              className="w-full rounded-xl border-2 border-border bg-card py-3 pl-11 pr-4 text-foreground outline-none focus:border-primary"
            />
          </div>
          <button
            onClick={() => setAvailableOnly(!availableOnly)}
            className={`flex items-center gap-2 rounded-xl border-2 px-4 py-3 font-medium transition-colors ${
              availableOnly ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-foreground'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {t('equipment.available')}
          </button>
        </div>

        {/* Category Chips */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-foreground hover:bg-border'
              }`}
            >
              {t(categoryKeys[cat])}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(item => (
            <EquipmentCard key={item.id} item={item} onRent={setSelectedEquipment} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 text-center">
            <p className="text-lg text-muted-foreground">{t('equipment.noResults')}</p>
            <button className="mt-4 rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground">
              {t('equipment.notify')}
            </button>
          </div>
        )}
      </div>

      {selectedEquipment && (
        <BookingModal equipment={selectedEquipment} onClose={() => setSelectedEquipment(null)} />
      )}
    </div>
  );
};

export default EquipmentPage;
