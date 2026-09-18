import { Scooter, Review, AddonItem, LiveBookingEvent } from './types';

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
    priceOriginal: 50000, 
    priceDiscounted: 0, 
    discountPercent: 100, 
    unit: 'GRATIS', 
    noteId: 'Antar-jemput gratis di Bandara Ngurah Rai & area sekitarnya (Luar area mengikuti tarif Gojek)',
    noteEn: 'Free delivery around Ngurah Rai Airport (Outside area follows Gojek rates)',
    isPopular: true
  },
  { 
    id: 'titip_koper', 
    titleId: 'Penitipan Koper Safe Storage (Diskon 20% Flash Sale)',
    titleEn: 'Luggage Storage Facility (20% OFF Flash Sale)',
    priceOriginal: 70000, 
    priceDiscounted: 56000, 
    discountPercent: 20, 
    unit: '/koper/hari', 
    noteId: 'Rp 56.000/koper/hari (Normal Rp 70.000). Bebas atur jumlah hari & koper terpisah dari durasi sewa motor!',
    noteEn: 'Rp 56.000/bag/day (Normal Rp 70.000). Customize luggage days separately from bike rental!',
    isPopular: true
  },
  { 
    id: 'mandi_shower', 
    titleId: 'Fasilitas Mandi & Fresh Up Shower (Diskon 10%)',
    titleEn: 'Fresh Up Shower & Rest Facility (10% OFF)',
    priceOriginal: 60000, 
    priceDiscounted: 54000, 
    discountPercent: 10, 
    unit: '/orang', 
    noteId: 'Rp 54.000/orang (Normal Rp 60.000). Termasuk Handuk Bersih, Sabun, Pasta Gigi & Penutup Kepala (Shower Cap)',
    noteEn: 'Rp 54.000/person (Normal Rp 60.000). Includes Clean Towel, Soap, Toothpaste & Shower Cap'
  },
  { 
    id: 'simcard_telkomsel', 
    titleId: 'Tourist SIM Card Telkomsel 21GB Fast 5G/4G',
    titleEn: 'Telkomsel Tourist SIM Card 21GB Fast 5G/4G',
    priceOriginal: 300000, 
    priceDiscounted: 200000, 
    discountPercent: 33, 
    unit: '/pcs', 
    noteId: 'Rp 200.000/pcs (Normal Rp 300.000). Langsung aktif siap pakai dengan sinyal 5G/4G cepat di Bali',
    noteEn: 'Rp 200.000/pcs (Normal Rp 300.000). Ready to use with fast 5G/4G network across Bali'
  },
  { 
    id: 'helm_anak', 
    titleId: 'Helm SNI Anak Tambahan', 
    titleEn: 'Extra Kids SNI Helmet',
    priceOriginal: 30000, 
    priceDiscounted: 15000, 
    discountPercent: 50, 
    unit: '/hari', 
    noteId: 'Helm khusus anak bersih & higienis untuk liburan keluarga di Kuta',
    noteEn: 'Clean, sanitized kids helmet for comfortable family trips in Kuta'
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
    bikeRented: "Honda Scoopy 110 CC",
    text: "Sewa motor di ASA Rental Kuta beneran praktis banget! Begitu landing di Bandara Ngurah Rai, motor Scoopy sudah siap diantar ke hotel di Legian. Kondisi motor super mulus, bensin full tank, dan helmnya wangi. Diskon 10%-nya juga motong langsung!",
    verified: true,
    locationArea: "Area Legian Kuta"
  },
  {
    id: 2,
    name: "Liam & Sarah Jenkins",
    cityOrCountry: "Melbourne, Australia",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    date: "3 days ago",
    bikeRented: "Yamaha NMAX 155 CC",
    text: "Renting Nmax from ASA Kuta made our Bali trip incredible. We rode all around Kuta Beach, Seminyak, and Uluwatu without stress. Delivery right to our hotel lobby was fast, no credit card hassle, and very affordable price with 10% off promo!",
    verified: true,
    locationArea: "Kuta Beach Hotel"
  },
  {
    id: 3,
    name: "Fajar Pratama",
    cityOrCountry: "Surabaya, Jawa Timur",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    date: "5 hari lalu",
    bikeRented: "Honda Stylo 160 CC",
    text: "Motor Stylo 160cc-nya gres kinclong, tarikan responsif buat keliling Kuta-Canggu. Respon WhatsApp mas admin fast respon banget walau pesen dadakan pagi-pagi. Holder HP aman buat navigasi Google Maps. 10/10 recommended!",
    verified: true,
    locationArea: "Seminyak & Kuta"
  },
  {
    id: 4,
    name: "Jessica Tan",
    cityOrCountry: "Singapore",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    date: "1 week ago",
    bikeRented: "Vespa LX 125 CC",
    text: "Super cute Vespa LX rental in Kuta! Easy booking via WhatsApp, fast delivery to our villa in Seminyak, full petrol tank, and two clean helmets provided. Excellent service and cheap rates with promo code ASAKUTA10!",
    verified: true,
    locationArea: "Seminyak Villa"
  }
];

// Live Social Proof Notification Events Area Kuta
export const SOCIAL_PROOF_EVENTS: LiveBookingEvent[] = [
  { id: '1', name: 'Bagas K.', location: 'Jakarta', bike: 'Honda Scoopy 110 CC', duration: '3 Hari', timeAgo: '3 menit lalu', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Antar Hotel Pantai Kuta' },
  { id: '2', name: 'Michael Brown', location: 'Australia', bike: 'Yamaha NMAX 155 CC', duration: '5 Days', timeAgo: '6 mins ago', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Seminyak Villa Delivery' },
  { id: '3', name: 'Putri & Teman', location: 'Surabaya', bike: 'Honda Stylo 160 CC', duration: '2 Hari', timeAgo: '9 menit lalu', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Antar Bandara Ngurah Rai' },
  { id: '4', name: 'David Smith', location: 'UK', bike: 'Honda PCX 160 CC', duration: '4 Days', timeAgo: '14 mins ago', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Legian Hotel Handover' },
  { id: '5', name: 'Reza Fahlevi', location: 'Medan', bike: 'Honda Beat 110 CC', duration: '3 Hari', timeAgo: '18 menit lalu', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100', serviceType: 'Sewa Motor Kuta Central' },
];

export const EXPERIENCE_GALLERY = [
  "https://goshowrental.com/wp-content/uploads/2025/11/2025-08-08.jpg",
  "https://goshowrental.com/wp-content/uploads/2025/11/2025-08-04.jpg",
  "https://goshowrental.com/wp-content/uploads/2025/11/2025-10-12.jpg",
  "https://goshowrental.com/wp-content/uploads/2025/11/2025-10-08.jpg"
];

// Frequently Asked Questions Kuta
export const FAQ_DATA = [
  {
    qId: "Apakah sewa motor di ASA Rental Kuta ada fasilitas gratis antar-jemput?",
    qEn: "Does ASA Rental Kuta offer free scooter delivery and pickup?",
    aId: "Ya! Kami menyediakan gratis antar-jemput motor langsung ke lobi hotel / villa Anda di area Kuta, Legian, Seminyak, dan titik penjemputan Bandara Ngurah Rai Bali.",
    aEn: "Yes! We offer free delivery and pickup directly to your hotel/villa lobby in Kuta, Legian, Seminyak, and Ngurah Rai Airport Bali."
  },
  {
    qId: "Fasilitas apa saja yang didapatkan setiap sewa motor di Kuta?",
    qEn: "What free amenities are included with every scooter rental?",
    aId: "Setiap unit motor sudah termasuk 2 helm SNI bersih & wangi, jas hujan set, holder HP kokoh untuk navigasi Google Maps, dan bensin full tank.",
    aEn: "Every rental includes 2 clean SNI helmets, raincoat set, sturdy phone holder for Google Maps navigation, and a full tank of petrol."
  },
  {
    qId: "Bagaimana cara klaim promo diskon 10%?",
    qEn: "How do I claim the 10% promo discount?",
    aId: "Diskon 10% dengan kode promo ASAKUTA10 otomatis terhitung di kalkulator dan katalog kami. Cukup klik tombol 'Pesan via WhatsApp', dan harga promo langsung terkunci di invoice Anda.",
    aEn: "The 10% discount with promo code ASAKUTA10 is automatically calculated across our calculator and fleet cards. Simply click 'Book via WhatsApp', and your promo price is locked."
  },
  {
    qId: "Apakah perlu kartu kredit untuk sewa motor di Kuta?",
    qIdEn: "Is a credit card required for renting a scooter in Kuta?",
    aId: "Tidak perlu kartu kredit! Pembayaran sangat fleksibel dengan sistem Bayar di Tempat (COD), QRIS, Transfer Bank, atau Tunai saat motor diserahterimakan.",
    aEn: "No credit card required! Flexible payment on arrival (COD), QRIS, Bank Transfer, or Cash upon scooter handover."
  },
  {
    qId: "Kapan jam operasional ASA Rental Kuta?",
    qEn: "What are the operating hours of ASA Rental Kuta?",
    aId: "Kami buka setiap hari mulai pukul 08.00 hingga 21.00 WITA untuk melayani pengantaran motor pagi hingga malam hari di area Kuta & sekitarnya.",
    aEn: "We are open daily from 08:00 AM to 09:00 PM WITA for morning to evening scooter handovers across Kuta and surrounding areas."
  }
];
