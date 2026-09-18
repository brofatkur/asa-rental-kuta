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
            <span>Fasilitas & Layanan Unggulan Kuta</span>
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
              Gratis Antar Bandara & Sekitarnya
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Gratis pengantaran & pengambilan di Bandara Ngurah Rai Bali dan lokasi sekitarnya. (Luar area mengikuti tarif Gojek).
            </p>
          </div>

          {/* Card 2: Luggage Storage 100m Exit */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <MapPin size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1">
              <span>Titip Koper (70k/koper/hari)</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Penitipan koper aman hanya <strong>100 meter dari pintu keluar Bandara Ngurah Rai Bali</strong>.
            </p>
          </div>

          {/* Card 3: Fresh Up Shower */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              Fasilitas Mandi & Fresh Up Shower
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Mandi segar lengkap: termasuk handuk bersih, sabun, pasta gigi, & penutup kepala (shower cap).
            </p>
          </div>

          {/* Card 4: PT ASA & English Speaking CS */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <CheckCircle2 size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              PT ASA Resmi & English Speaking CS
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Rental motor resmi berbadan hukum PT ASA. Customer service ramah & lancar berbahasa Inggris.
            </p>
          </div>

          {/* Card 5: 2 Clean Helmets & Raincoats */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              2 Helm SNI Bersih + Jas Hujan
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Dua helm SNI dalam kondisi higienis dan wangi untuk kenyamanan berkendara berdua.
            </p>
          </div>

          {/* Card 6: Phone Holder */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <Smartphone size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              Phone Holder Kokoh (Google Maps)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Setiap motor dilengkapi holder HP kuat untuk kemudahan navigasi GPS Google Maps.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default KutaServices;
