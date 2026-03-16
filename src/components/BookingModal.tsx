import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Equipment } from '@/data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, CheckCircle2 } from 'lucide-react';

interface Props {
  equipment: Equipment;
  onClose: () => void;
}

export const BookingModal = ({ equipment, onClose }: Props) => {
  const { t } = useLanguage();
  const [duration, setDuration] = useState(1);
  const [date, setDate] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const total = equipment.pricePerUnit * duration;

  const handleConfirm = () => {
    setConfirmed(true);
    setTimeout(onClose, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 sm:items-center" onClick={onClose}>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', damping: 25 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-md rounded-t-3xl bg-card p-6 sm:rounded-3xl"
      >
        <AnimatePresence mode="wait">
          {confirmed ? (
            <motion.div
              key="success"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center py-8"
            >
              <div className="animate-sprout">
                <CheckCircle2 className="h-20 w-20 text-primary" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-foreground">{t('booking.success')}</h3>
              <p className="mt-2 text-center text-muted-foreground">{t('booking.successMsg')}</p>
              {/* Seed to sprout animation */}
              <div className="mt-4 text-4xl animate-sprout" style={{ animationDelay: '0.3s' }}>🌱</div>
            </motion.div>
          ) : (
            <motion.div key="form">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-foreground">{t('booking.title')}</h3>
                <button onClick={onClose} className="rounded-full p-2 hover:bg-muted">
                  <X className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{equipment.name}</p>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
                    <Calendar className="h-4 w-4" /> {t('booking.date')}
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full rounded-xl border-2 border-border bg-background p-3 text-foreground outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
                    <Clock className="h-4 w-4" /> {t('booking.duration')} ({equipment.unitType === 'hour' ? t('booking.hours') : t('booking.days')})
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(d => (
                      <button
                        key={d}
                        onClick={() => setDuration(d)}
                        className={`flex-1 rounded-xl py-3 text-center font-bold transition-colors ${
                          duration === d
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-foreground'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl bg-muted p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">{t('booking.total')}</span>
                    <span className="font-display text-2xl font-bold text-primary">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    ₹{equipment.pricePerUnit} × {duration} {equipment.unitType === 'hour' ? t('booking.hours') : t('booking.days')}
                  </p>
                </div>
              </div>

              <button
                onClick={handleConfirm}
                disabled={!date}
                className="mt-6 w-full rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground transition-colors active:opacity-80 disabled:opacity-40"
              >
                {t('booking.confirm')}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
