import React from 'react';
import { Plane, MapPin, Smartphone, ShieldCheck, CheckCircle2, Navigation } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const KutaServices: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-10 px-3.5 bg-slate-50 dark:bg-slate-950/70 border-t border-blue-100 dark:border-blue-950/80 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Section Header */}
        <div className="text-center space-y-1.5 max-w-md mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-extrabold border border-blue-500/20">
            <Navigation size={13} className="text-blue-500" />
            <span>{t('services.badge')}</span>
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
            {t('services.title')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t('services.subtitle')}
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {/* Card 1: Free Airport Delivery */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Plane size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              {t('services.airport_card_title')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('services.airport_card_desc')}
            </p>
          </div>

          {/* Card 2: Luggage Storage 100m Exit */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <MapPin size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1">
              <span>{t('services.luggage_title')}</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('services.luggage_desc')}
            </p>
          </div>

          {/* Card 3: Fresh Up Shower */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              {t('services.shower_title')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('services.shower_desc')}
            </p>
          </div>

          {/* Card 4: PT ASA & English Speaking CS */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <CheckCircle2 size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              {t('services.legal_title')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('services.legal_desc')}
            </p>
          </div>

          {/* Card 5: 2 Clean Helmets & Raincoats */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              {t('services.helmets_card_title')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('services.helmets_card_desc')}
            </p>
          </div>

          {/* Card 6: Phone Holder */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <Smartphone size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              {t('services.holder_card_title')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('services.holder_card_desc')}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default KutaServices;
