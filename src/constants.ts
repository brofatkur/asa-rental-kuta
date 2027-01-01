import { Scooter, Review, AddonItem, LiveBookingEvent, FaqItem } from './types';

export const BRAND_NAME = "ASA Rental Motor Kuta";
export const BRAND_SHORT = "ASA Rental Kuta";
export const BRAND_TAGLINE = "Sewa Motor Kuta & Bandara Bali (Diskon 17% PROMO - 10% Flash Sale + 7% Klaim WA)";

export const WHATSAPP_NUMBER = "6285173003683";
export const WHATSAPP_PHONE_DISPLAY = "0851-7300-3683";
export const MAPS_LINK = "https://maps.app.goo.gl/qFWue4FPBQtbbEoV8";

export const OFFICE_NAME = "PT ASA (Rental Resmi) - Kuta Hub";
export const OPERATING_HOURS = "Buka Setiap Hari: 08.00 – 21.00 WITA";
export const ADDRESS_TEXT = "Jl. Dewi Sartika no 2 Kuta, Bali (100 meter dari pintu keluar Bandara Ngurah Rai)";
export const LOCATION_DISTANCE_INFO = "100 meter dari pintu keluar Bandara Ngurah Rai Bali";
export const GOJEK_RATE_NOTE = "Harga pengiriman di luar area Bandara dan sekitarnya akan dikonfirmasi admin (harga mengikuti tarif Gojek).";

export const PROMO_CODE = "ASAKUTA17";
export const DISCOUNT_RATE = 0.17; // 17% Discount (10% Flash Sale + 7% WA Claim)

// 13 Fleet Data from repository with exact original pricing & calculated 10% discount
export const FLEET_DATA: Scooter[] = [
  { 
    id: '1', 
    name: 'Honda Beat 110 CC', 
    cc: '110 CC', 
    priceOriginal: 90000, 
    priceSameDay: 70000,
    category: 'Standard',
    bestseller: true,
    tag: 'Paling Laris Kuta 🔥',
    tagI18n: { id: 'Paling Laris Kuta 🔥', en: 'Kuta Best Seller 🔥', cn: '库塔热销 🔥', ar: 'الأكثر مبيعاً في كوتا 🔥' },
    stockLeft: 2,
    viewersCount: 28,
    image: 'https://i.ibb.co.com/Y4XJBqq5/Beat-Sporty-1-11zon.png'
  },
  { 
    id: '2', 
    name: 'Honda Genio 110 CC', 
    cc: '110 CC', 
    priceOriginal: 90000, 
    priceSameDay: 70000,
    category: 'Standard',
    stockLeft: 3,
    viewersCount: 14,
    image: 'https://i.ibb.co.com/zhLMYtGM/Genio-8-11zon.png'
  },
  { 
    id: '3', 
    name: 'Yamaha Gear 125 CC', 
    cc: '125 CC', 
    priceOriginal: 90000, 
    priceSameDay: 70000,
    category: 'Standard',
    stockLeft: 4,
    viewersCount: 9,
    image: 'https://i.ibb.co.com/3yj5bvdM/Gear-7-11zon.png'
  },
  { 
    id: '4', 
    name: 'Honda Scoopy 110 CC', 
    cc: '110 CC', 
    priceOriginal: 110000, 
    priceSameDay: 85000,
    category: 'Standard',
    bestseller: true,
    tag: 'Favorit Turis Kuta 🌟',
    tagI18n: { id: 'Favorit Turis Kuta 🌟', en: 'Kuta Tourist Favorite 🌟', cn: '库塔游客最爱 🌟', ar: 'المفضلة لدى سياح كوتا 🌟' },
    stockLeft: 2,
    viewersCount: 42,
    image: 'https://i.ibb.co.com/HDLT2C0M/Scoppy-14-11zon.png'
  },
  { 
    id: '5', 
    name: 'Honda Vario 125 CC', 
    cc: '125 CC', 
    priceOriginal: 110000, 
    priceSameDay: 85000,
    category: 'Standard',
    bestseller: true,
    tag: 'Tangguh Kuta-Seminyak ⚡',
    tagI18n: { id: 'Tangguh Kuta-Seminyak ⚡', en: 'Tough for Kuta-Seminyak ⚡', cn: '库塔-水明漾可靠之选 ⚡', ar: 'قوية لمسار كوتا-سيمينياك ⚡' },
    stockLeft: 3,
    viewersCount: 21,
    image: 'https://i.ibb.co.com/bRbsvFWc/Vario-125-16-11zon.png'
  },
  { 
    id: '6', 
    name: 'Yamaha FreeGo 125 CC', 
    cc: '125 CC', 
    priceOriginal: 110000, 
    priceSameDay: 85000,
    category: 'Standard',
    stockLeft: 3,
    viewersCount: 11,
    image: 'https://i.ibb.co.com/G47t8FbS/Freego-6-11zon.png'
  },
  { 
    id: '7', 
    name: 'Yamaha Fazzio 125 CC', 
    cc: '125 CC', 
    priceOriginal: 110000, 
    priceSameDay: 85000,
    category: 'Standard',
    bestseller: true,
    tag: 'Retro Estetik Kuta ✨',
    tagI18n: { id: 'Retro Estetik Kuta ✨', en: 'Kuta Retro Style ✨', cn: '库塔复古风 ✨', ar: 'طراز ريترو في كوتا ✨' },
    stockLeft: 2,
    viewersCount: 26,
    image: 'https://i.ibb.co.com/Ng2RGP6Y/Fazzio-4-11zon.png'
  },
  { 
    id: '8', 
    name: 'Yamaha Filano 125 CC', 
    cc: '125 CC', 
    priceOriginal: 110000, 
    priceSameDay: 85000,
    category: 'Standard',
    tag: 'Bagasi Ekstra Luas 🧳',
    tagI18n: { id: 'Bagasi Ekstra Luas 🧳', en: 'Extra Large Storage 🧳', cn: '超大置物空间 🧳', ar: 'مساحة تخزين واسعة 🧳' },
    stockLeft: 3,
    viewersCount: 18,
    image: 'https://i.ibb.co.com/dJ7kXJdN/Filano-5-11zon.png'
  },
  { 
    id: '9', 
    name: 'Yamaha Lexi 125 CC', 
    cc: '125 CC', 
    priceOriginal: 120000, 
    priceSameDay: 90000,
    category: 'Standard',
    stockLeft: 2,
    viewersCount: 14,
    image: 'https://i.ibb.co.com/PvY72Vt6/Lexi-10-11zon.png'
  },
  { 
    id: '10', 
    name: 'Honda Stylo 160 CC', 
    cc: '160 CC', 
    priceOriginal: 130000, 
    priceSameDay: 100000,
    category: 'Premium',
    bestseller: true,
    tag: 'New Edition 160cc 💎',
    tagI18n: { id: 'Edisi Baru 160cc 💎', en: 'New Edition 160cc 💎', cn: '全新 160cc 💎', ar: 'إصدار جديد 160 سي سي 💎' },
    stockLeft: 1,
    viewersCount: 45,
    image: 'https://i.ibb.co.com/HDYX6G2m/Stylo-15-11zon.png'
  },
  { 
    id: '11', 
    name: 'Honda PCX 160 CC', 
    cc: '160 CC', 
    priceOriginal: 150000, 
    priceSameDay: 115000,
    category: 'Premium',
    bestseller: true,
    tag: 'Maxi Comfort Kuta 🏍️',
    tagI18n: { id: 'Maxi Comfort Kuta 🏍️', en: 'Maxi Comfort Kuta 🏍️', cn: '库塔舒适大踏板 🏍️', ar: 'راحة ماكسي في كوتا 🏍️' },
    stockLeft: 2,
    viewersCount: 31,
    image: 'https://i.ibb.co.com/qLmscps9/Pcx-12-11zon.png'
  },
  { 
    id: '12', 
    name: 'Yamaha NMAX 155 CC', 
    cc: '155 CC', 
    priceOriginal: 160000, 
    priceSameDay: 125000,
    category: 'Premium',
    bestseller: true,
    tag: 'Jelajah Canggu & Uluwatu 🚀',
    tagI18n: { id: 'Jelajah Canggu & Uluwatu 🚀', en: 'Explore Canggu & Uluwatu 🚀', cn: '畅游仓古与乌鲁瓦图 🚀', ar: 'استكشف كانغو وأولوواتو 🚀' },
    stockLeft: 1,
    viewersCount: 58,
    image: 'https://i.ibb.co.com/dsbYTg8q/Nmax-11-11zon.png'
  },
  { 
    id: '13', 
    name: 'Vespa Piaggio LX 125', 
    cc: '125 CC', 
    priceOriginal: 160000, 
    priceSameDay: 125000,
    category: 'Premium',
    bestseller: true,
    tag: 'Iconic Beach Style 🛵',
    tagI18n: { id: 'Gaya Pantai Ikonik 🛵', en: 'Iconic Beach Style 🛵', cn: '经典海滩风格 🛵', ar: 'أسلوب الشاطئ الأيقوني 🛵' },
    stockLeft: 1,
    viewersCount: 38,
    image: 'https://i.ibb.co.com/99TxzVct/Vespa-LX-2-11zon.png'
  },
];

// Add-on Upsells Kuta & Bandara (Layanan Antar, Titip Koper, Shower, SIM Card & Perlengkapan)
export const ADDON_ITEMS: AddonItem[] = [
  { 
    id: 'antar_bandara', 
    titleId: 'Gratis Antar-Jemput Bandara Ngurah Rai & Sekitarnya',
    titleEn: 'Free Airport & Nearby Area Delivery',
    title: {
      id: 'Gratis Antar-Jemput Bandara Ngurah Rai & Sekitarnya',
      en: 'Free Airport & Nearby Area Delivery',
      cn: '伍拉·赖机场及周边免费接送',
      ar: 'توصيل واستلام مجاني في مطار نغوراه راي والمناطق المجاورة',
    },
    priceOriginal: 50000, 
    priceDiscounted: 0, 
    discountPercent: 100, 
    unit: 'GRATIS',
    unitI18n: { id: 'GRATIS', en: 'FREE', cn: '免费', ar: 'مجاناً' },
    noteId: 'Antar-jemput gratis di Bandara Ngurah Rai & area sekitarnya (Luar area mengikuti tarif Gojek)',
    noteEn: 'Free delivery around Ngurah Rai Airport (Outside area follows Gojek rates)',
    note: {
      id: 'Antar-jemput gratis di Bandara Ngurah Rai & area sekitarnya (Luar area mengikuti tarif Gojek)',
      en: 'Free delivery around Ngurah Rai Airport (Outside area follows Gojek rates)',
      cn: '伍拉·赖机场及周边免费接送 (超出区域按 Gojek 费率计算)',
      ar: 'توصيل واستلام مجاني في مطار نغوراه راي والمناطق المجاورة (خارج المنطقة وفق تعرفة Gojek)',
    },
    isPopular: true
  },
  { 
    id: 'titip_koper', 
    titleId: 'Penitipan Koper Safe Storage (Diskon 20% Flash Sale)',
    titleEn: 'Luggage Storage Facility (20% OFF Flash Sale)',
    title: {
      id: 'Penitipan Koper Safe Storage (Diskon 20% Flash Sale)',
      en: 'Luggage Storage Facility (20% OFF Flash Sale)',
      cn: '安全行李寄存 (限时优惠 20%)',
      ar: 'حفظ الأمتعة الآمن (خصم 20% للعرض السريع)',
    },
    priceOriginal: 70000, 
    priceDiscounted: 56000, 
    discountPercent: 20, 
    unit: '/koper/hari',
    unitI18n: { id: '/koper/hari', en: '/bag/day', cn: '/件/天', ar: '/حقيبة/يوم' },
    noteId: 'Rp 56.000/koper/hari (Normal Rp 70.000). Bebas atur jumlah hari & koper terpisah dari durasi sewa motor!',
    noteEn: 'Rp 56.000/bag/day (Normal Rp 70.000). Customize luggage days separately from bike rental!',
    note: {
      id: 'Rp 56.000/koper/hari (Normal Rp 70.000). Bebas atur jumlah hari & koper terpisah dari durasi sewa motor!',
      en: 'Rp 56.000/bag/day (Normal Rp 70.000). Customize luggage days separately from bike rental!',
      cn: 'Rp 56.000/件/天 (原价 Rp 70.000)。行李天数和件数可与摩托车租期分开设置！',
      ar: 'Rp 56.000/حقيبة/يوم (السعر العادي Rp 70.000). يمكن ضبط أيام وعدد الحقائب بشكل منفصل عن مدة تأجير الدراجة!',
    },
    isPopular: true
  },
  { 
    id: 'mandi_shower', 
    titleId: 'Fasilitas Mandi & Fresh Up Shower (Diskon 10%)',
    titleEn: 'Fresh Up Shower & Rest Facility (10% OFF)',
    title: {
      id: 'Fasilitas Mandi & Fresh Up Shower (Diskon 10%)',
      en: 'Fresh Up Shower & Rest Facility (10% OFF)',
      cn: '淋浴与焕新设施 (优惠 10%)',
      ar: 'مرفق الاستحمام والانتعاش (خصم 10%)',
    },
    priceOriginal: 60000, 
    priceDiscounted: 54000, 
    discountPercent: 10, 
    unit: '/orang',
    unitI18n: { id: '/orang', en: '/person', cn: '/人', ar: '/شخص' },
    noteId: 'Rp 54.000/orang (Normal Rp 60.000). Termasuk Handuk Bersih, Sabun, Pasta Gigi & Penutup Kepala (Shower Cap)',
    noteEn: 'Rp 54.000/person (Normal Rp 60.000). Includes Clean Towel, Soap, Toothpaste & Shower Cap',
    note: {
      id: 'Rp 54.000/orang (Normal Rp 60.000). Termasuk Handuk Bersih, Sabun, Pasta Gigi & Penutup Kepala (Shower Cap)',
      en: 'Rp 54.000/person (Normal Rp 60.000). Includes Clean Towel, Soap, Toothpaste & Shower Cap',
      cn: 'Rp 54.000/人 (原价 Rp 60.000)。含干净毛巾、肥皂、牙膏和浴帽',
      ar: 'Rp 54.000/شخص (السعر العادي Rp 60.000). يشمل منشفة نظيفة وصابوناً ومعجون أسنان وغطاء رأس للاستحمام',
    },
  },
  { 
    id: 'simcard_telkomsel', 
    titleId: 'Tourist SIM Card Telkomsel 21GB Fast 5G/4G',
    titleEn: 'Telkomsel Tourist SIM Card 21GB Fast 5G/4G',
    title: {
      id: 'Tourist SIM Card Telkomsel 21GB Fast 5G/4G',
      en: 'Telkomsel Tourist SIM Card 21GB Fast 5G/4G',
      cn: 'Telkomsel 游客 SIM 卡 21GB 高速 5G/4G',
      ar: 'شريحة Telkomsel للسياح 21GB بسرعة 5G/4G',
    },
    priceOriginal: 300000, 
    priceDiscounted: 200000, 
    discountPercent: 33, 
    unit: '/pcs',
    unitI18n: { id: '/pcs', en: '/pcs', cn: '/张', ar: '/قطعة' },
    noteId: 'Rp 200.000/pcs (Normal Rp 300.000). Langsung aktif siap pakai dengan sinyal 5G/4G cepat di Bali',
    noteEn: 'Rp 200.000/pcs (Normal Rp 300.000). Ready to use with fast 5G/4G network across Bali',
    note: {
      id: 'Rp 200.000/pcs (Normal Rp 300.000). Langsung aktif siap pakai dengan sinyal 5G/4G cepat di Bali',
      en: 'Rp 200.000/pcs (Normal Rp 300.000). Ready to use with fast 5G/4G network across Bali',
      cn: 'Rp 200.000/张 (原价 Rp 300.000)。即开即用，巴厘岛 5G/4G 信号快速',
      ar: 'Rp 200.000/قطعة (السعر العادي Rp 300.000). جاهزة للاستخدام فوراً مع شبكة 5G/4G سريعة في بالي',
    },
  },
  { 
    id: 'helm_anak', 
    titleId: 'Helm SNI Anak Tambahan', 
    titleEn: 'Extra Kids SNI Helmet',
    title: {
      id: 'Helm SNI Anak Tambahan',
      en: 'Extra Kids SNI Helmet',
      cn: '额外儿童 SNI 头盔',
      ar: 'خوذة SNI إضافية للأطفال',
    },
    priceOriginal: 30000, 
    priceDiscounted: 15000, 
    discountPercent: 50, 
    unit: '/hari',
    unitI18n: { id: '/hari', en: '/day', cn: '/天', ar: '/يوم' },
    noteId: 'Helm khusus anak bersih & higienis untuk liburan keluarga di Kuta',
    noteEn: 'Clean, sanitized kids helmet for comfortable family trips in Kuta',
    note: {
      id: 'Helm khusus anak bersih & higienis untuk liburan keluarga di Kuta',
      en: 'Clean, sanitized kids helmet for comfortable family trips in Kuta',
      cn: '干净卫生的儿童专用头盔，适合在库塔的家庭出游',
      ar: 'خوذة أطفال نظيفة ومعقمة لرحلات عائلية مريحة في كوتا',
    },
  }
];

// Rich Google 5.0 Star Positive Reviews from Travelers in Kuta
export const REVIEWS_DATA: Review[] = [
  {
    id: 1,
    name: "Rizky & Amanda",
    cityOrCountry: "Bandung, Indonesia",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    date: "1 hari lalu",
    dateI18n: { id: '1 hari lalu', en: '1 day ago', cn: '1天前', ar: 'منذ يوم واحد' },
    bikeRented: "Honda Scoopy 110 CC",
    text: "Sewa motor di ASA Rental Kuta beneran praktis banget! Begitu landing di Bandara Ngurah Rai, motor Scoopy sudah siap diantar ke hotel di Legian. Kondisi motor super mulus, bensin full tank, dan helmnya wangi. Diskon 10%-nya juga motong langsung!",
    verified: true,
    locationArea: "Area Legian Kuta",
    locationAreaI18n: { id: 'Area Legian Kuta', en: 'Legian Kuta Area', cn: '雷吉安库塔区域', ar: 'منطقة ليغيان كوتا' },
  },
  {
    id: 2,
    name: "Liam & Sarah Jenkins",
    cityOrCountry: "Melbourne, Australia",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    date: "3 days ago",
    dateI18n: { id: '3 hari lalu', en: '3 days ago', cn: '3天前', ar: 'منذ 3 أيام' },
    bikeRented: "Yamaha NMAX 155 CC",
    text: "Renting Nmax from ASA Kuta made our Bali trip incredible. We rode all around Kuta Beach, Seminyak, and Uluwatu without stress. Delivery right to our hotel lobby was fast, no credit card hassle, and very affordable price with 10% off promo!",
    verified: true,
    locationArea: "Kuta Beach Hotel",
    locationAreaI18n: { id: 'Hotel Pantai Kuta', en: 'Kuta Beach Hotel', cn: '库塔海滩酒店', ar: 'فندق شاطئ كوتا' },
  },
  {
    id: 3,
    name: "Fajar Pratama",
    cityOrCountry: "Surabaya, Jawa Timur",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    date: "5 hari lalu",
    dateI18n: { id: '5 hari lalu', en: '5 days ago', cn: '5天前', ar: 'منذ 5 أيام' },
    bikeRented: "Honda Stylo 160 CC",
    text: "Motor Stylo 160cc-nya gres kinclong, tarikan responsif buat keliling Kuta-Canggu. Respon WhatsApp mas admin fast respon banget walau pesen dadakan pagi-pagi. Holder HP aman buat navigasi Google Maps. 10/10 recommended!",
    verified: true,
    locationArea: "Seminyak & Kuta",
    locationAreaI18n: { id: 'Seminyak & Kuta', en: 'Seminyak & Kuta', cn: '水明漾与库塔', ar: 'سيمينياك وكوتا' },
  },
  {
    id: 4,
    name: "Jessica Tan",
    cityOrCountry: "Singapore",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    date: "1 week ago",
    dateI18n: { id: '1 minggu lalu', en: '1 week ago', cn: '1周前', ar: 'منذ أسبوع' },
    bikeRented: "Vespa LX 125 CC",
    text: "Super cute Vespa LX rental in Kuta! Easy booking via WhatsApp, fast delivery to our villa in Seminyak, full petrol tank, and two clean helmets provided. Excellent service and cheap rates with promo code ASAKUTA10!",
    verified: true,
    locationArea: "Seminyak Villa",
    locationAreaI18n: { id: 'Villa Seminyak', en: 'Seminyak Villa', cn: '水明漾别墅', ar: 'فيلا سيمينياك' },
  }
];

// Live Social Proof Notification Events Area Kuta
export const SOCIAL_PROOF_EVENTS: LiveBookingEvent[] = [
  { id: '1', name: 'Bagas K.', location: 'Jakarta', bike: 'Honda Scoopy 110 CC', duration: '3 Hari', durationI18n: { id: '3 Hari', en: '3 Days', cn: '3天', ar: '3 أيام' }, timeAgo: '3 menit lalu', timeAgoI18n: { id: '3 menit lalu', en: '3 mins ago', cn: '3分钟前', ar: 'منذ 3 دقائق' }, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Antar Hotel Pantai Kuta', serviceTypeI18n: { id: 'Antar Hotel Pantai Kuta', en: 'Kuta Beach Hotel Delivery', cn: '库塔海滩酒店送达', ar: 'توصيل فندق شاطئ كوتا' } },
  { id: '2', name: 'Michael Brown', location: 'Australia', bike: 'Yamaha NMAX 155 CC', duration: '5 Days', durationI18n: { id: '5 Hari', en: '5 Days', cn: '5天', ar: '5 أيام' }, timeAgo: '6 mins ago', timeAgoI18n: { id: '6 menit lalu', en: '6 mins ago', cn: '6分钟前', ar: 'منذ 6 دقائق' }, avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Seminyak Villa Delivery', serviceTypeI18n: { id: 'Antar Villa Seminyak', en: 'Seminyak Villa Delivery', cn: '水明漾别墅送达', ar: 'توصيل فيلا سيمينياك' } },
  { id: '3', name: 'Putri & Teman', location: 'Surabaya', bike: 'Honda Stylo 160 CC', duration: '2 Hari', durationI18n: { id: '2 Hari', en: '2 Days', cn: '2天', ar: 'يومان' }, timeAgo: '9 menit lalu', timeAgoI18n: { id: '9 menit lalu', en: '9 mins ago', cn: '9分钟前', ar: 'منذ 9 دقائق' }, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Antar Bandara Ngurah Rai', serviceTypeI18n: { id: 'Antar Bandara Ngurah Rai', en: 'Ngurah Rai Airport Delivery', cn: '伍拉·赖机场送达', ar: 'توصيل مطار نغوراه راي' } },
  { id: '4', name: 'David Smith', location: 'UK', bike: 'Honda PCX 160 CC', duration: '4 Days', durationI18n: { id: '4 Hari', en: '4 Days', cn: '4天', ar: '4 أيام' }, timeAgo: '14 mins ago', timeAgoI18n: { id: '14 menit lalu', en: '14 mins ago', cn: '14分钟前', ar: 'منذ 14 دقيقة' }, avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Legian Hotel Handover', serviceTypeI18n: { id: 'Serah Terima Hotel Legian', en: 'Legian Hotel Handover', cn: '雷吉安酒店交车', ar: 'تسليم فندق ليغيان' } },
  { id: '5', name: 'Reza Fahlevi', location: 'Medan', bike: 'Honda Beat 110 CC', duration: '3 Hari', durationI18n: { id: '3 Hari', en: '3 Days', cn: '3天', ar: '3 أيام' }, timeAgo: '18 menit lalu', timeAgoI18n: { id: '18 menit lalu', en: '18 mins ago', cn: '18分钟前', ar: 'منذ 18 دقيقة' }, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Sewa Motor Kuta Central', serviceTypeI18n: { id: 'Sewa Motor Kuta Central', en: 'Central Kuta Scooter Rental', cn: '库塔中心租车', ar: 'تأجير دراجة وسط كوتا' } },
];

export const EXPERIENCE_GALLERY = [
  "https://goshowrental.com/wp-content/uploads/2025/11/2025-08-08.jpg",
  "https://goshowrental.com/wp-content/uploads/2025/11/2025-08-04.jpg",
  "https://goshowrental.com/wp-content/uploads/2025/11/2025-10-12.jpg",
  "https://goshowrental.com/wp-content/uploads/2025/11/2025-10-08.jpg"
];

// Frequently Asked Questions Kuta
export const FAQ_DATA: FaqItem[] = [
  {
    q: {
      id: "Apakah sewa motor di ASA Rental Kuta ada fasilitas gratis antar-jemput?",
      en: "Does ASA Rental Kuta offer free scooter delivery and pickup?",
      cn: "在 ASA Rental Kuta 租车是否提供免费接送？",
      ar: "هل يوفر ASA Rental Kuta توصيل واستلام الدراجة مجاناً؟",
    },
    a: {
      id: "Ya! Kami menyediakan gratis antar-jemput motor langsung ke lobi hotel / villa Anda di area Kuta, Legian, Seminyak, dan titik penjemputan Bandara Ngurah Rai Bali.",
      en: "Yes! We offer free delivery and pickup directly to your hotel/villa lobby in Kuta, Legian, Seminyak, and Ngurah Rai Airport Bali.",
      cn: "是的！我们在库塔、雷吉安、水明漾区域免费将摩托车送至您的酒店/别墅大堂，并提供巴厘岛伍拉·赖机场取还车点。",
      ar: "نعم! نوفر توصيل واستلام الدراجة مجاناً مباشرة إلى ردهة فندقك/فيلتك في كوتا وليغيان وسيمينياك، ونقطة الاستلام في مطار نغوراه راي بالي.",
    },
  },
  {
    q: {
      id: "Fasilitas apa saja yang didapatkan setiap sewa motor di Kuta?",
      en: "What free amenities are included with every scooter rental?",
      cn: "每次在库塔租车包含哪些免费设施？",
      ar: "ما المرافق المجانية المشمولة مع كل تأجير دراجة؟",
    },
    a: {
      id: "Setiap unit motor sudah termasuk 2 helm SNI bersih & wangi, jas hujan set, holder HP kokoh untuk navigasi Google Maps, dan bensin full tank.",
      en: "Every rental includes 2 clean SNI helmets, raincoat set, sturdy phone holder for Google Maps navigation, and a full tank of petrol.",
      cn: "每辆摩托车均含 2 顶干净清香的 SNI 头盔、雨衣套装、用于 Google Maps 导航的牢固手机支架，以及满油箱。",
      ar: "كل تأجير يشمل خوذتي SNI نظيفتين ومنعشتين، وطقم معطف مطر، وحامل هاتف قوي لملاحة Google Maps، وخزان وقود ممتلئ.",
    },
  },
  {
    q: {
      id: "Bagaimana cara klaim promo diskon 10%?",
      en: "How do I claim the 10% promo discount?",
      cn: "如何领取 10% 优惠折扣？",
      ar: "كيف أحصل على خصم العرض 10%؟",
    },
    a: {
      id: "Diskon 10% dengan kode promo ASAKUTA10 otomatis terhitung di kalkulator dan katalog kami. Cukup klik tombol 'Pesan via WhatsApp', dan harga promo langsung terkunci di invoice Anda.",
      en: "The 10% discount with promo code ASAKUTA10 is automatically calculated across our calculator and fleet cards. Simply click 'Book via WhatsApp', and your promo price is locked.",
      cn: "使用优惠码 ASAKUTA10 的 10% 折扣会在计算器和车队卡片中自动计算。只需点击“通过 WhatsApp 预订”，优惠价格即会锁定在您的账单中。",
      ar: "يُحسب خصم 10% برمز العرض ASAKUTA10 تلقائياً في الحاسبة وبطاقات الأسطول. يكفي النقر على زر الحجز عبر واتساب ليُثبَّت سعر العرض في فاتورتك.",
    },
  },
  {
    q: {
      id: "Apakah perlu kartu kredit untuk sewa motor di Kuta?",
      en: "Is a credit card required for renting a scooter in Kuta?",
      cn: "在库塔租摩托车需要信用卡吗？",
      ar: "هل يلزم وجود بطاقة ائتمان لاستئجار دراجة في كوتا؟",
    },
    a: {
      id: "Tidak perlu kartu kredit! Pembayaran sangat fleksibel dengan sistem Bayar di Tempat (COD), QRIS, Transfer Bank, atau Tunai saat motor diserahterimakan.",
      en: "No credit card required! Flexible payment on arrival (COD), QRIS, Bank Transfer, or Cash upon scooter handover.",
      cn: "无需信用卡！付款非常灵活，可在交车时选择到付 (COD)、QRIS、银行转账或现金。",
      ar: "لا حاجة لبطاقة ائتمان! الدفع مرن جداً عند التسليم (COD) أو QRIS أو التحويل البنكي أو نقداً عند تسليم الدراجة.",
    },
  },
  {
    q: {
      id: "Kapan jam operasional ASA Rental Kuta?",
      en: "What are the operating hours of ASA Rental Kuta?",
      cn: "ASA Rental Kuta 的营业时间是什么？",
      ar: "ما ساعات عمل ASA Rental Kuta؟",
    },
    a: {
      id: "Kami buka setiap hari mulai pukul 08.00 hingga 21.00 WITA untuk melayani pengantaran motor pagi hingga malam hari di area Kuta & sekitarnya.",
      en: "We are open daily from 08:00 AM to 09:00 PM WITA for morning to evening scooter handovers across Kuta and surrounding areas.",
      cn: "我们每天 08:00 至 21:00 WITA 营业，为库塔及周边提供从早到晚的摩托车交接服务。",
      ar: "نعمل يومياً من الساعة 08:00 حتى 21:00 WITA لتسليم الدراجات صباحاً ومساءً في كوتا والمناطق المحيطة.",
    },
  },
];
