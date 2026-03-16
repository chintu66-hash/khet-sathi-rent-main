import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/i18n/LanguageContext';
import { mockBookings, mockEquipment } from '@/data/mockData';
import { WeatherWidget } from '@/components/WeatherWidget';
import { AIAdvisor } from '@/components/AIAdvisor';
import { Navigate } from 'react-router-dom';
import { Users, Package, CalendarCheck, IndianRupee, CheckCircle2, XCircle, TrendingUp } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, color }: { icon: any; label: string; value: string; color: string }) => (
  <div className="rounded-2xl border-2 border-border bg-card p-4">
    <div className={`mb-2 inline-flex rounded-xl p-2 ${color}`}>
      <Icon className="h-6 w-6" />
    </div>
    <p className="text-sm text-muted-foreground">{label}</p>
    <p className="font-display text-2xl font-bold text-foreground">{value}</p>
  </div>
);

const FarmerDashboard = () => {
  const { t } = useLanguage();
  const farmerBookings = mockBookings.filter(b => b.farmerName === 'Raju Farmer');
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold text-foreground">{t('dash.farmer.title')}</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={CalendarCheck} label={t('dash.farmer.activeBookings')} value={String(farmerBookings.length)} color="bg-primary/10 text-primary" />
        <StatCard icon={Package} label={t('dash.farmer.nearby')} value={String(mockEquipment.filter(e => e.distance < 5).length)} color="bg-accent/10 text-accent-foreground" />
        <StatCard icon={IndianRupee} label={t('booking.total')} value={`₹${farmerBookings.reduce((s, b) => s + b.totalPrice, 0).toLocaleString('en-IN')}`} color="bg-secondary/10 text-secondary" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <AIAdvisor />
        <WeatherWidget />
      </div>
      <div>
        <h2 className="mb-3 font-display text-xl font-bold text-foreground">{t('dash.farmer.activeBookings')}</h2>
        <div className="space-y-3">
          {farmerBookings.map(b => (
            <div key={b.id} className="flex items-center justify-between rounded-xl border-2 border-border bg-card p-4">
              <div>
                <p className="font-medium text-foreground">{b.equipmentName}</p>
                <p className="text-sm text-muted-foreground">{b.startDate}</p>
              </div>
              <span className="font-display font-bold text-primary">₹{b.totalPrice.toLocaleString('en-IN')}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const OwnerDashboard = () => {
  const { t } = useLanguage();
  const pendingBookings = mockBookings.filter(b => b.status === 'pending');
  const totalEarnings = mockBookings.filter(b => b.status === 'completed').reduce((s, b) => s + b.totalPrice, 0);
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold text-foreground">{t('dash.owner.title')}</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={Package} label={t('dash.owner.myEquipment')} value="4" color="bg-primary/10 text-primary" />
        <StatCard icon={CalendarCheck} label={t('dash.owner.requests')} value={String(pendingBookings.length)} color="bg-accent/10 text-accent-foreground" />
        <StatCard icon={IndianRupee} label={t('dash.owner.earnings')} value={`₹${totalEarnings.toLocaleString('en-IN')}`} color="bg-secondary/10 text-secondary" />
      </div>
      <div>
        <h2 className="mb-3 font-display text-xl font-bold text-foreground">{t('dash.owner.requests')}</h2>
        <div className="space-y-3">
          {mockBookings.map(b => (
            <div key={b.id} className="rounded-xl border-2 border-border bg-card p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-foreground">{b.equipmentName}</p>
                  <p className="text-sm text-muted-foreground">{b.farmerName} • {b.startDate}</p>
                </div>
                <span className="font-display font-bold text-primary">₹{b.totalPrice.toLocaleString('en-IN')}</span>
              </div>
              {b.status === 'pending' && (
                <div className="mt-3 flex gap-2">
                  <button className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-primary py-3 font-medium text-primary-foreground">
                    <CheckCircle2 className="h-4 w-4" /> Accept
                  </button>
                  <button className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-destructive py-3 font-medium text-destructive-foreground">
                    <XCircle className="h-4 w-4" /> Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { t } = useLanguage();
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold text-foreground">{t('dash.admin.title')}</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label={t('dash.admin.totalUsers')} value="156" color="bg-primary/10 text-primary" />
        <StatCard icon={Package} label={t('dash.admin.totalEquipment')} value={String(mockEquipment.length)} color="bg-accent/10 text-accent-foreground" />
        <StatCard icon={CalendarCheck} label={t('dash.admin.activeBookings')} value={String(mockBookings.length)} color="bg-secondary/10 text-secondary" />
        <StatCard icon={TrendingUp} label={t('dash.admin.revenue')} value="₹2,45,000" color="bg-primary/10 text-primary" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 font-display text-xl font-bold text-foreground">{t('dash.admin.totalUsers')}</h2>
          <div className="space-y-2">
            {['Raju Farmer (Farmer)', 'Ramesh Kumar (Owner)', 'Suresh Patil (Owner)', 'Admin User (Admin)'].map((u, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl border border-border bg-card p-3">
                <span className="text-sm text-foreground">{u}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-3 font-display text-xl font-bold text-foreground">{t('dash.admin.activeBookings')}</h2>
          <div className="space-y-2">
            {mockBookings.map(b => (
              <div key={b.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-3">
                <div>
                  <span className="text-sm font-medium text-foreground">{b.equipmentName}</span>
                  <span className="ml-2 text-xs text-muted-foreground">{b.farmerName}</span>
                </div>
                <span className="text-sm font-bold text-primary">₹{b.totalPrice.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardPage = () => {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6">
        {user?.role === 'farmer' && <FarmerDashboard />}
        {user?.role === 'owner' && <OwnerDashboard />}
        {user?.role === 'admin' && <AdminDashboard />}
      </div>
    </div>
  );
};

export default DashboardPage;
