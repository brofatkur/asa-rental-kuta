import React, { useState, useEffect } from 'react';
import { 
  Calculator as CalcIcon, Check, Sparkles, Zap, 
  Clock, Calendar, MessageCircle, BadgeCheck, Luggage, ShowerHead, Wifi, Info, Tag
} from 'lucide-react';
import { FLEET_DATA, ADDON_ITEMS, WHATSAPP_NUMBER, PROMO_CODE, DISCOUNT_RATE, GOJEK_RATE_NOTE } from '../constants';
import { useLanguage } from '../context/LanguageContext';

interface CalculatorProps {
  selectedBikeId?: string;
  onBikeChange?: (bikeId: string) => void;
}

const triggerConfetti = () => {
  try {
    const count = 50;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      const colors = ['#2563eb', '#0284c7', '#06b6d4', '#3b82f6', '#facc15'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      particle.style.position = 'fixed';
      particle.style.zIndex = '9999';
      particle.style.width = `${Math.floor(Math.random() * 8) + 6}px`;
      particle.style.height = `${Math.floor(Math.random() * 8) + 6}px`;
      particle.style.backgroundColor = color;
      particle.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      particle.style.left = `${Math.random() * 80 + 10}vw`;
      particle.style.top = '70vh';
      particle.style.pointerEvents = 'none';
      particle.style.transition = 'all 1.2s cubic-bezier(0.25, 1, 0.5, 1)';
      document.body.appendChild(particle);

      requestAnimationFrame(() => {
        const destX = (Math.random() - 0.5) * 200;
        const destY = -(Math.random() * 250 + 100);
        particle.style.transform = `translate(${destX}px, ${destY}px) rotate(${Math.random() * 720}deg)`;
        particle.style.opacity = '0';
      });

      setTimeout(() => {
        particle.remove();
      }, 1300);
    }
  } catch (e) {
    // Fallback
  }
};

const formatRupiah = (num: number) => {
  return "Rp " + Math.round(num).toLocaleString('id-ID');
};

const Calculator: React.FC<CalculatorProps> = ({ selectedBikeId, onBikeChange }) => {
  const { t, language } = useLanguage();
  const isEn = language === 'en';

  const [category, setCategory] = useState<'All' | 'Standard' | 'Premium'>('All');
  const [activeBikeId, setActiveBikeId] = useState<string>(selectedBikeId || '1');
  const [rentalType, setRentalType] = useState<'24h' | 'sameday'>('24h');
  const [days, setDays] = useState(3);

  // Addons Custom Counters (Independent Luggage Days & Quantities)
  const [luggageCount, setLuggageCount] = useState(1);
  const [luggageDays, setLuggageDays] = useState(1); // INDEPENDENT LUGGAGE DAYS!
  const [showerCount, setShowerCount] = useState(1);
  const [simcardCount, setSimcardCount] = useState(1);

  const now = new Date();
  const pad = (n: number) => n.toString().padStart(2, '0');
  const defaultPickup = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T09:00`;
  
  const returnDateCalc = new Date(now.getTime() + (rentalType === '24h' ? days * 24 : 8) * 60 * 60 * 1000);
  const defaultReturn = `${returnDateCalc.getFullYear()}-${pad(returnDateCalc.getMonth() + 1)}-${pad(returnDateCalc.getDate())}T${pad(returnDateCalc.getHours())}:${pad(returnDateCalc.getMinutes())}`;

  const [pickupDate, setPickupDate] = useState(defaultPickup);
  const [returnDate, setReturnDate] = useState(defaultReturn);

  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>({
    antar_bandara: true,
    titip_koper: false,
    mandi_shower: false,
    simcard_telkomsel: false,
    helm_anak: false
  });

  useEffect(() => {
    if (selectedBikeId) {
      setActiveBikeId(selectedBikeId);
      const bike = FLEET_DATA.find(b => b.id === selectedBikeId);
      if (bike) {
        setCategory(bike.category);
      }
    }
  }, [selectedBikeId]);

  const filteredBikes = category === 'All' 
    ? FLEET_DATA 
    : FLEET_DATA.filter(b => b.category === category);

  const currentBike = FLEET_DATA.find(b => b.id === activeBikeId) || FLEET_DATA[0];

  const dailyNormalRate = rentalType === '24h' ? currentBike.priceOriginal : currentBike.priceSameDay;
  const subtotalNormal = rentalType === '24h' ? dailyNormalRate * days : dailyNormalRate;
  
  // 17% Total Motor Discount (10% Flash Sale + 7% WA Claim)
  const discountAmount = Math.round(subtotalNormal * DISCOUNT_RATE);
  const bikeTotalDiscounted = subtotalNormal - discountAmount;

  // Compute Addons Total with Dynamic Multipliers (Koper 56k, Shower 54k, SIM Card 200k)
  const addonsTotal = ADDON_ITEMS.reduce((acc, item) => {
    if (selectedAddons[item.id]) {
      if (item.id === 'titip_koper') {
        return acc + (56000 * luggageCount * luggageDays);
      }
      if (item.id === 'mandi_shower') {
        return acc + (54000 * showerCount);
      }
      if (item.id === 'simcard_telkomsel') {
        return acc + (200000 * simcardCount);
      }
      if (item.id === 'helm_anak') {
        const dayMultiplier = rentalType === '24h' ? days : 1;
        return acc + (item.priceDiscounted * dayMultiplier);
      }
      return acc + item.priceDiscounted;
    }
    return acc;
  }, 0);

  const finalTotalCOD = bikeTotalDiscounted + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleBikeSelect = (id: string) => {
    setActiveBikeId(id);
    if (onBikeChange) onBikeChange(id);
  };

  const generateWhatsAppMessage = () => {
    const datePickupFormatted = pickupDate.replace('T', ' ');
    const dateReturnFormatted = returnDate.replace('T', ' ');
    const typeLabel = rentalType === '24h' ? `${days} Hari (24 Jam Full per hari)` : `Paket Same Day (Maks 8 Jam)`;
    
    const chosenAddonList = ADDON_ITEMS
      .filter(item => selectedAddons[item.id])
      .map(item => {
        let detailsStr = '';
        if (item.id === 'titip_koper') {
          const totalKoper = 56000 * luggageCount * luggageDays;
          detailsStr = ` (${luggageCount} Koper x ${luggageDays} hari = ${formatRupiah(totalKoper)} - Diskon 20%)`;
        } else if (item.id === 'mandi_shower') {
          const totalShower = 54000 * showerCount;
          detailsStr = ` (${showerCount} Orang = ${formatRupiah(totalShower)} - Diskon 10%)`;
        } else if (item.id === 'simcard_telkomsel') {
          const totalSim = 200000 * simcardCount;
          detailsStr = ` (${simcardCount} pcs = ${formatRupiah(totalSim)})`;
        } else {
          detailsStr = ` (${item.priceDiscounted === 0 ? 'GRATIS' : formatRupiah(item.priceDiscounted)})`;
        }
        return `- ${isEn ? item.titleEn : item.titleId}${detailsStr}`;
      })
      .join('\n');

    const msg = `Halo ASA Rental Motor Kuta Bali (PT ASA)! 🛵\n\nSaya ingin memesan sewa motor dengan *TOTAL DISKON 17% (10% Flash Sale + 7% Klaim WA - Kode: ${PROMO_CODE})*:\n\n` +
      `📋 *Rincian Booking Kuta & Bandara:*\n` +
      `• Unit Motor: *${currentBike.name} (${currentBike.cc})*\n` +
      `• Durasi Sewa Motor: *${typeLabel}*\n` +
      `• Waktu Ambil: *${datePickupFormatted}*\n` +
      `• Waktu Kembali: *${dateReturnFormatted}*\n` +
      (chosenAddonList ? `• Layanan / Add-ons Dipilih:\n${chosenAddonList}\n` : '') +
      `\n💰 *Perhitungan Harga Promo:* \n` +
      `• Harga Normal Motor: ${formatRupiah(subtotalNormal)}\n` +
      `• Diskon Total 17% (Motor): -${formatRupiah(discountAmount)}\n` +
      (addonsTotal > 0 ? `• Total Add-ons: +${formatRupiah(addonsTotal)}\n` : '') +
      `👉 *TOTAL BAYAR DI TEMPAT (COD): ${formatRupiah(finalTotalCOD)}*\n\n` +
      `ℹ️ *Catatan:* Pengantaran gratis di Bandara Ngurah Rai & sekitarnya. (Luar area mengikuti tarif Gojek).\n\n` +
      `Mohon konfirmasi ketersediaan unit. Terima kasih! 🙏`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  const handleBookingSubmit = (e: React.MouseEvent) => {
    triggerConfetti();
    setTimeout(() => {
      window.open(generateWhatsAppMessage(), '_blank');
    }, 250);
  };

  return (
    <section id="calculator" className="py-8 px-3.5 bg-slate-50 dark:bg-slate-950/60 transition-colors duration-300">
      <div className="max-w-md mx-auto space-y-4">
        
        {/* Section Header */}
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/15 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-extrabold border border-blue-500/30">
            <Zap size={13} className="text-yellow-500 fill-yellow-500 animate-pulse" />
            <span>Klaim Promo Diskon 17% (10% + 7% WA)</span>
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
            {t('calc.title')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
            {t('calc.subtitle')}
          </p>
        </div>

        {/* Info Banner: Total Diskon 17% + Aturan 24 Jam */}
        <div className="bg-gradient-to-r from-blue-700 via-sky-600 to-blue-800 text-white rounded-2xl p-3 shadow-md space-y-1.5 text-xs border border-yellow-300/40">
          <div className="flex items-center justify-between gap-1 font-extrabold">
            <span className="flex items-center gap-1.5 text-yellow-300">
              <BadgeCheck size={16} fill="currentColor" className="text-blue-950" />
              <span>TOTAL DISKON 17% SEWA MOTOR</span>
            </span>
            <span className="bg-yellow-300 text-blue-950 text-[10px] px-2 py-0.5 rounded-full font-black animate-pulse">
              10% + 7% WA
            </span>
          </div>
          <p className="text-[11px] text-blue-100 leading-relaxed">
            Dapatkan diskon 10% Flash Sale + diskon tambahan 7% saat klaim via WhatsApp! (1 Hari Sewa = Full 24 Jam).
          </p>
        </div>

        {/* Main Interactive Calculator Card */}
        <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-950/80 rounded-3xl p-4 sm:p-5 shadow-app dark:shadow-app-dark space-y-5">
          
          {/* Step 1: Category Filter & Scooter Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">1</span>
                {t('calc.step1')}
              </label>
              <span className="text-[10px] font-black text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-950/60 px-2 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
                Hemat 17% Hari Ini!
              </span>
            </div>

            {/* Category Segmented Tabs */}
            <div className="grid grid-cols-3 gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl">
              {(['All', 'Standard', 'Premium'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`py-1.5 text-xs font-bold rounded-xl transition-all ${
                    category === cat
                      ? 'bg-blue-600 text-white shadow-sm font-extrabold'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cat === 'All' ? t('calc.tab_all') : cat === 'Standard' ? 'Standard Matic' : 'Maxi / Premium'}
                </button>
              ))}
            </div>

            {/* Bike Horizontal Cards Reel */}
            <div className="flex gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar snap-x snap-mandatory">
              {filteredBikes.map((bike) => {
                const isSelected = bike.id === currentBike.id;
                // 17% Total Discount Calculation
                const discountedPrice = Math.round(bike.priceOriginal * 0.83);

                return (
                  <div
                    key={bike.id}
                    onClick={() => handleBikeSelect(bike.id)}
                    className={`min-w-[125px] snap-center rounded-2xl p-2.5 text-center cursor-pointer transition-all relative flex flex-col items-center justify-between border-2 ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 shadow-md ring-2 ring-blue-500/20'
                        : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute -top-2 -right-1 bg-blue-600 text-white rounded-full p-0.5 shadow">
                        <Check size={12} />
                      </div>
                    )}
                    
                    <div className="w-14 h-14 my-1 flex items-center justify-center">
                      <img
                        src={bike.image}
                        alt={bike.name}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </div>

                    <div className="w-full">
                      <p className="text-[11px] font-bold text-slate-900 dark:text-white truncate">
                        {bike.name}
                      </p>
                      <p className="text-[9px] text-slate-400 font-medium">{bike.cc}</p>
                      <div className="mt-1 pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                        <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400">
                          {formatRupiah(discountedPrice)}
                        </span>
                        <span className="text-[8px] text-slate-400 block">/24 jam (-17%)</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Rental Mode & Duration */}
          <div className="space-y-2.5 pt-1 border-t border-slate-100 dark:border-slate-800">
            <label className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">2</span>
              {t('calc.step2')}
            </label>

            {/* Same Day vs 24h Selector */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setRentalType('24h')}
                className={`p-3 rounded-2xl border-2 text-left transition-all relative ${
                  rentalType === '24h'
                    ? 'border-blue-500 bg-blue-50/40 dark:bg-blue-950/20 text-slate-900 dark:text-white shadow-sm'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-black">{t('calc.type_24h')}</span>
                  {rentalType === '24h' && <BadgeCheck size={14} className="text-blue-500" />}
                </div>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                  1 Hari = Full 24 Jam
                </span>
                <span className="inline-block mt-1.5 bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[9px] font-bold px-1.5 py-0.5 rounded">
                  Paling Populer ⭐
                </span>
              </button>

              <button
                onClick={() => setRentalType('sameday')}
                className={`p-3 rounded-2xl border-2 text-left transition-all relative ${
                  rentalType === 'sameday'
                    ? 'border-blue-500 bg-blue-50/40 dark:bg-blue-950/20 text-slate-900 dark:text-white shadow-sm'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-black">{t('calc.type_sameday')}</span>
                  {rentalType === 'sameday' && <BadgeCheck size={14} className="text-blue-500" />}
                </div>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                  {t('calc.type_sameday_sub')}
                </span>
                <span className="inline-block mt-1.5 bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 text-[9px] font-bold px-1.5 py-0.5 rounded">
                  Day Trip Kuta ⚡
                </span>
              </button>
            </div>

            {/* Days Stepper for 24h Mode */}
            {rentalType === '24h' && (
              <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Jumlah Hari Sewa Motor:
                  </p>
                  <p className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">
                    1 Hari sewa = 24 Jam Full terhitung dari jam serah terima
                  </p>
                </div>
                
                <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1 rounded-xl shadow-xs">
                  <button
                    onClick={() => setDays(Math.max(1, days - 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 active:scale-95 transition-all flex items-center justify-center text-sm"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-heading font-black text-sm text-slate-900 dark:text-white">
                    {days}
                  </span>
                  <button
                    onClick={() => setDays(days + 1)}
                    className="w-8 h-8 rounded-lg bg-blue-600 font-bold text-white hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center text-sm"
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Step 3: Date & Time Selectors */}
          <div className="space-y-2.5 pt-1 border-t border-slate-100 dark:border-slate-800">
            <label className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">3</span>
              {t('calc.step3')}
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                  <Calendar size={12} className="text-blue-500" />
                  {t('calc.pickup_time')}
                </label>
                <input
                  type="datetime-local"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                  <Clock size={12} className="text-blue-500" />
                  {t('calc.return_time')}
                </label>
                <input
                  type="datetime-local"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Step 4: Optional Add-ons (Titip Koper 56k, Shower 54k, SIM Card 200k) */}
          <div className="space-y-2.5 pt-1 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">4</span>
                Layanan & Add-on Diskon (Titip Koper, Shower & SIM Card)
              </label>
              <span className="text-[10px] text-blue-700 dark:text-blue-300 font-bold bg-blue-100 dark:bg-blue-950/60 px-2 py-0.5 rounded">
                PT ASA Facility
              </span>
            </div>

            <div className="space-y-2">
              {ADDON_ITEMS.map((item) => {
                const isChecked = !!selectedAddons[item.id];
                return (
                  <div
                    key={item.id}
                    className={`p-3 rounded-2xl border transition-all space-y-2 ${
                      isChecked
                        ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/40 hover:border-slate-300'
                    }`}
                  >
                    <div 
                      onClick={() => toggleAddon(item.id)}
                      className="flex items-start justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex items-start gap-2.5">
                        <div className={`w-5 h-5 rounded-lg border flex items-center justify-center mt-0.5 shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900'
                        }`}>
                          {isChecked && <Check size={12} />}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <p className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1">
                              {item.id === 'titip_koper' && <Luggage size={14} className="text-blue-600" />}
                              {item.id === 'mandi_shower' && <ShowerHead size={14} className="text-sky-500" />}
                              {item.id === 'simcard_telkomsel' && <Wifi size={14} className="text-amber-500" />}
                              {isEn ? item.titleEn : item.titleId}
                            </p>
                            {item.isPopular && (
                              <span className="bg-emerald-500 text-white text-[8px] font-black px-1.5 py-0.2 rounded-full">
                                PROMO
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {isEn ? item.noteEn : item.noteId}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        {item.priceDiscounted === 0 ? (
                          <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                            GRATIS
                          </span>
                        ) : (
                          <>
                            <span className="text-[10px] text-slate-400 line-through block">
                              {formatRupiah(item.priceOriginal)}
                            </span>
                            <span className="text-xs font-black text-blue-600 dark:text-blue-400">
                              {formatRupiah(item.priceDiscounted)}
                              <span className="text-[9px] font-normal text-slate-400">{item.unit}</span>
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Interactive Steppers for Titip Koper (Indepentent Luggage Days & Luggage Count) */}
                    {isChecked && item.id === 'titip_koper' && (
                      <div className="pt-2 border-t border-blue-200/60 dark:border-blue-900/60 space-y-2 bg-white/80 dark:bg-slate-900/80 p-2.5 rounded-xl">
                        
                        {/* Stepper 1: Jumlah Koper */}
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-800 dark:text-slate-200">
                            Jumlah Koper:
                          </span>
                          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-300 dark:border-slate-700">
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setLuggageCount(Math.max(1, luggageCount - 1)); }}
                              className="w-6 h-6 rounded bg-white dark:bg-slate-700 font-bold text-slate-700 dark:text-slate-200 text-xs flex items-center justify-center hover:bg-slate-200"
                            >
                              -
                            </button>
                            <span className="w-6 text-center font-black text-xs text-blue-600 dark:text-blue-400">
                              {luggageCount}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setLuggageCount(luggageCount + 1); }}
                              className="w-6 h-6 rounded bg-blue-600 text-white font-bold text-xs flex items-center justify-center hover:bg-blue-700"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Stepper 2: Jumlah Hari Titip Koper (Independent from Bike Days) */}
                        <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100 dark:border-slate-800">
                          <div>
                            <span className="font-bold text-slate-800 dark:text-slate-200 block">
                              Jumlah Hari Titip Koper:
                            </span>
                            <span className="text-[9px] text-slate-400">
                              Terpisah dari durasi sewa motor
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-300 dark:border-slate-700">
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setLuggageDays(Math.max(1, luggageDays - 1)); }}
                              className="w-6 h-6 rounded bg-white dark:bg-slate-700 font-bold text-slate-700 dark:text-slate-200 text-xs flex items-center justify-center hover:bg-slate-200"
                            >
                              -
                            </button>
                            <span className="w-6 text-center font-black text-xs text-blue-600 dark:text-blue-400">
                              {luggageDays}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setLuggageDays(luggageDays + 1); }}
                              className="w-6 h-6 rounded bg-blue-600 text-white font-bold text-xs flex items-center justify-center hover:bg-blue-700"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Total Koper Calculation Display */}
                        <div className="pt-1 text-right text-[11px] font-extrabold text-blue-600 dark:text-blue-400">
                          Subtotal Koper: {formatRupiah(56000 * luggageCount * luggageDays)}{' '}
                          <span className="text-[9px] font-normal text-slate-500">
                            (Rp 56.000 x {luggageCount} koper x {luggageDays} hari - Diskon 20%)
                          </span>
                        </div>

                      </div>
                    )}

                    {/* Interactive Stepper for Mandi Shower */}
                    {isChecked && item.id === 'mandi_shower' && (
                      <div className="pt-2 border-t border-blue-200/60 dark:border-blue-900/60 flex items-center justify-between text-xs bg-white/70 dark:bg-slate-900/70 p-2 rounded-xl">
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          Jumlah Orang (Shower):
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-300 dark:border-slate-700">
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setShowerCount(Math.max(1, showerCount - 1)); }}
                              className="w-6 h-6 rounded bg-white dark:bg-slate-700 font-bold text-slate-700 dark:text-slate-200 text-xs flex items-center justify-center hover:bg-slate-200"
                            >
                              -
                            </button>
                            <span className="w-6 text-center font-black text-xs text-sky-600 dark:text-sky-400">
                              {showerCount}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setShowerCount(showerCount + 1); }}
                              className="w-6 h-6 rounded bg-blue-600 text-white font-bold text-xs flex items-center justify-center hover:bg-blue-700"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-[10px] font-extrabold text-sky-600 dark:text-sky-400">
                            = {formatRupiah(54000 * showerCount)} (Diskon 10%)
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Interactive Stepper for Tourist SIM Card */}
                    {isChecked && item.id === 'simcard_telkomsel' && (
                      <div className="pt-2 border-t border-blue-200/60 dark:border-blue-900/60 flex items-center justify-between text-xs bg-white/70 dark:bg-slate-900/70 p-2 rounded-xl">
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          Jumlah SIM Card (21GB):
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-300 dark:border-slate-700">
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setSimcardCount(Math.max(1, simcardCount - 1)); }}
                              className="w-6 h-6 rounded bg-white dark:bg-slate-700 font-bold text-slate-700 dark:text-slate-200 text-xs flex items-center justify-center hover:bg-slate-200"
                            >
                              -
                            </button>
                            <span className="w-6 text-center font-black text-xs text-amber-600 dark:text-amber-400">
                              {simcardCount}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setSimcardCount(simcardCount + 1); }}
                              className="w-6 h-6 rounded bg-blue-600 text-white font-bold text-xs flex items-center justify-center hover:bg-blue-700"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400">
                            = {formatRupiah(200000 * simcardCount)}
                          </span>
                        </div>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>

            {/* Gojek Shipping Rate Policy Notice */}
            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 p-2.5 rounded-xl flex items-start gap-2 text-[11px] text-amber-900 dark:text-amber-200">
              <Info size={15} className="text-amber-600 shrink-0 mt-0.5" />
              <p className="leading-tight font-medium">
                {GOJEK_RATE_NOTE}
              </p>
            </div>
          </div>

          {/* Step 5: High-Converting Transparent Invoice Breakdown */}
          <div className="bg-slate-900 text-white p-4 sm:p-5 rounded-2xl shadow-xl space-y-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-1.5">
                <Sparkles size={14} className="text-sky-400" />
                <span className="font-heading font-black text-sm tracking-wide text-sky-300">
                  Rincian Invoice ASA Kuta & Diskon 17%
                </span>
              </div>
              <span className="bg-yellow-300 text-blue-950 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
                <Tag size={10} fill="currentColor" /> DISKON 17% AKTIF
              </span>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Unit Motor Dipilih:</span>
                <span className="font-bold text-white">{currentBike.name}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Durasi Sewa Motor:</span>
                <span className="font-bold text-white">
                  {rentalType === '24h' ? `${days} Hari (24 Jam Full)` : 'Same Day (Max 8 Jam)'}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Harga Normal Motor:</span>
                <span className="line-through">{formatRupiah(subtotalNormal)}</span>
              </div>
              
              <div className="flex justify-between text-sky-400 font-bold bg-blue-950/40 border border-blue-800/60 p-2 rounded-xl">
                <span>Potongan Diskon Total 17% (10% + 7% WA):</span>
                <span>-{formatRupiah(discountAmount)}</span>
              </div>

              {addonsTotal > 0 && (
                <div className="flex justify-between text-yellow-300">
                  <span>Total Layanan / Add-ons:</span>
                  <span>+{formatRupiah(addonsTotal)}</span>
                </div>
              )}
            </div>

            {/* Total Pay on Arrival */}
            <div className="pt-2 border-t border-slate-800 flex items-baseline justify-between">
              <div>
                <span className="text-[11px] font-semibold text-slate-400 block">
                  {t('calc.final_total')}
                </span>
                <span className="text-[10px] text-sky-400 font-medium">
                  🎉 Anda hemat <span className="font-bold underline">{formatRupiah(discountAmount)}</span> (Diskon 17%)
                </span>
              </div>
              <div className="text-right">
                <span className="font-heading font-black text-2xl text-sky-400 tracking-tight">
                  {formatRupiah(finalTotalCOD)}
                </span>
              </div>
            </div>

            {/* WhatsApp Direct Action Button */}
            <button
              onClick={handleBookingSubmit}
              className="w-full btn-shimmer bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white font-heading font-black text-base py-3.5 px-4 rounded-xl shadow-glow-blue transform active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <MessageCircle size={20} fill="currentColor" />
              <span>KLAIM DISKON 17% & PESAN VIA WA</span>
            </button>

            <p className="text-[10px] text-slate-400 text-center leading-tight">
              🔒 Garansi Unit Siap Pakai · PT ASA Resmi · Respon Cepat 08.00-21.00 · Bayar di Tempat
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Calculator;
