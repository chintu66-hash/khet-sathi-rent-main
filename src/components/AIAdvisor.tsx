import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { getRecommendation } from '@/data/mockData';
import { Bot, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AIAdvisor = () => {
  const { t } = useLanguage();
  const [crop, setCrop] = useState('rice');
  const [landSize, setLandSize] = useState('5');
  const [activity, setActivity] = useState('ploughing');
  const [result, setResult] = useState<{ equipment: string; reason: string } | null>(null);

  const crops = ['rice', 'wheat', 'sugarcane', 'cotton', 'maize'];
  const activities = ['ploughing', 'harvesting', 'sowing', 'spraying'];

  const handleAdvice = () => {
    const rec = getRecommendation(crop, parseFloat(landSize) || 1, activity);
    setResult(rec);
  };

  return (
    <section className="rounded-3xl bg-secondary p-6 text-secondary-foreground">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-lg bg-card/20 p-2">
          <Bot className="h-6 w-6" />
        </div>
        <h2 className="font-display text-xl font-bold">{t('ai.title')}</h2>
      </div>
      <p className="mb-4 opacity-90">{t('ai.subtitle')}</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <select
          value={crop}
          onChange={e => setCrop(e.target.value)}
          className="rounded-xl border border-card/20 bg-card/10 p-3 text-secondary-foreground outline-none"
        >
          {crops.map(c => (
            <option key={c} value={c} className="text-foreground">{t(`ai.${c}`)}</option>
          ))}
        </select>
        <input
          type="number"
          value={landSize}
          onChange={e => setLandSize(e.target.value)}
          placeholder={t('ai.landSize')}
          className="rounded-xl border border-card/20 bg-card/10 p-3 text-secondary-foreground placeholder:text-secondary-foreground/50 outline-none"
          min="1"
        />
        <select
          value={activity}
          onChange={e => setActivity(e.target.value)}
          className="rounded-xl border border-card/20 bg-card/10 p-3 text-secondary-foreground outline-none"
        >
          {activities.map(a => (
            <option key={a} value={a} className="text-foreground">{t(`ai.${a}`)}</option>
          ))}
        </select>
        <button
          onClick={handleAdvice}
          className="flex items-center justify-center gap-2 rounded-xl bg-card p-3 font-bold text-secondary transition-colors active:opacity-80"
        >
          <Sparkles className="h-5 w-5" />
          {t('ai.getAdvice')}
        </button>
      </div>
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 rounded-xl bg-card/20 p-4"
          >
            <p className="text-sm opacity-80">{t('ai.recommendation')}</p>
            <p className="mt-1 font-display text-2xl font-bold">{result.equipment}</p>
            <p className="mt-1 text-sm opacity-80">{result.reason}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
