import { useLanguage } from '@/i18n/LanguageContext';
import { mockBookings } from '@/data/mockData';
import { Calendar, Clock, CheckCircle2, XCircle, Loader2, Trophy } from 'lucide-react';

const statusIcons = {
  pending: Loader2,
  approved: CheckCircle2,
  rejected: XCircle,
  completed: Trophy,
};

const statusColors: Record<string, string> = {
  pending: 'bg-accent/20 text-accent-foreground',
  approved: 'bg-primary/20 text-primary',
  rejected: 'bg-destructive/20 text-destructive',
  completed: 'bg-muted text-muted-foreground',
};

const BookingsPage = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6">
        <h1 className="font-display text-3xl font-bold text-foreground">{t('nav.bookings')}</h1>
        <div className="mt-6 space-y-4">
          {mockBookings.map(b => {
            const Icon = statusIcons[b.status];
            return (
              <div key={b.id} className="rounded-2xl border-2 border-border bg-card p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground">{b.equipmentName}</h3>
                    <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{b.startDate}</span>
                      <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{b.duration} {b.unitType === 'hour' ? t('booking.hours') : t('booking.days')}</span>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium ${statusColors[b.status]}`}>
                    <Icon className="h-4 w-4" />
                    {t(`booking.${b.status}`)}
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                  <span className="text-sm text-muted-foreground">{t('booking.total')}</span>
                  <span className="font-display text-xl font-bold text-primary">₹{b.totalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BookingsPage;
