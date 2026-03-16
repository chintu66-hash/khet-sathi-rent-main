import { motion } from 'framer-motion';
import { MapPin, Star } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Equipment } from '@/data/mockData';
import { equipmentImages } from '@/data/equipmentImages';

interface Props {
  item: Equipment;
  onRent?: (item: Equipment) => void;
}

export const EquipmentCard = ({ item, onRent }: Props) => {
  const { t } = useLanguage();
  const img = item.imageUrl || equipmentImages[item.category] || equipmentImages.Tractor;

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-2xl border-2 border-border bg-card shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative h-48 bg-muted">
        <img src={img} alt={item.name} className="h-full w-full object-contain p-4" />
        <div className="absolute right-3 top-3 rounded-full bg-card/90 px-3 py-1 text-sm font-bold text-primary">
          ₹{item.pricePerUnit}{item.unitType === 'hour' ? t('equipment.perHour') : t('equipment.perDay')}
        </div>
        {!item.isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/40">
            <span className="rounded-full bg-destructive px-4 py-2 text-sm font-bold text-destructive-foreground">
              {t('equipment.unavailable')}
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-display text-lg font-bold text-foreground">{item.name}</h3>
        <div className="mt-1 flex items-center gap-3">
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{item.distance} {t('equipment.kmAway')}</span>
          </div>
          <div className="flex items-center gap-1 text-accent">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-medium">{item.rating}</span>
            <span className="text-xs text-muted-foreground">({item.reviews})</span>
          </div>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{item.location}</p>
        <button
          onClick={() => onRent?.(item)}
          disabled={!item.isAvailable}
          className="mt-4 w-full rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground transition-colors active:opacity-80 disabled:opacity-40"
        >
          {item.isAvailable ? t('equipment.rentNow') : t('equipment.unavailable')}
        </button>
      </div>
    </motion.div>
  );
};
