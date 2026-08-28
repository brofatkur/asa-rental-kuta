import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const translations: Record<Language, Record<string, string>> = {
  id: {
    // Nav
    'nav.home': 'Beranda',
    'nav.fleet': 'Armada',
    'nav.calc': 'Kalkulator',
    'nav.services': 'Layanan Kuta',
    'nav.location': 'Lokasi & Kontak',
    'nav.whatsapp': 'Booking WA',

    // Promo
    'promo.flash_badge': 'FLASH SALE DISKON 10%',
    'promo.banner_title': 'Promo Spesial Kuta Bali: Diskon 10% Sewa Motor Hari Ini!',
    'promo.code_badge': 'KODE: ASAKUTA10',
    'promo.timer_label': 'Promo Berakhir Dalam:',

    // Hero
    'hero.badge': 'Gratis Antar Hotel Kuta, Legian & Bandara Bali',
    'hero.google_badge': 'Google 5.0 ★ (850+ Ulasan Puas)',
    'hero.title_p1': 'Liburan Bebas Macet di Kuta Bali?',
    'hero.title_p2': 'Sewa Motor Matic Prima di ASA Kuta!',
    'hero.subtitle': 'ASA Rental Motor Kuta - Solusi sewa motor praktis, cepat & murah di area Pantai Kuta, Legian, Seminyak & Bandara Ngurah Rai. Antar jemput lobi hotel gratis, 2 helm bersih, jas hujan & bensin full tank. Tanpa kartu kredit (Bayar di Tempat)!',
    'hero.cta_calc': '⚡ Hitung Harga & Klaim Diskon 10%',
    'hero.cta_wa': '💬 Chat WhatsApp (07.00 - 21.00 WITA)',
    'hero.benefit_delivery': 'Gratis Antar Hotel Kuta & Legian',
    'hero.benefit_helmets': '2 Helm SNI Bersih + Jas Hujan',
    'hero.benefit_fuel': 'Bensin Full Tank',
    'hero.benefit_nocc': 'Tanpa Kartu Kredit (COD)',
    'hero.stock_warning': '⚠️ Perhatian: Slot armada motor matic untuk liburan di Kuta terbatas hari ini!',

    // Kuta Highlight Banner
    'kuta.badge': 'SOLUSI BEBAS MACET LIBURAN BALI',
    'kuta.title': 'Keliling Kuta, Legian & Seminyak Bebas Macet & Bebas Pusing!',
    'kuta.desc': 'Jalanan Kuta & Seminyak sering padat merayap. Naik motor matic prima dari ASA Kuta adalah cara terbaik jelajah pantai, cafe hits, dan pusat oleh-oleh tanpa buang waktu di jalan!',
    'kuta.f1': 'Gratis Antar-Jemput Hotel & Villa',
    'kuta.f2': 'Buka Setiap Hari 07.00 - 21.00 WITA',
    'kuta.f3': 'Holder HP Kokoh Siap Navigasi Maps',
    'kuta.f4': 'Mesin Prima Diservis Rutin Bengkel Resmi',

    // Proof
    'proof.live_badge': 'Aktivitas Sewa Motor Kuta Real-Time',
    'proof.booked': 'baru saja pesan',
    'proof.for': 'selama',
    'proof.viewers': 'wisatawan sedang melihat ketersediaan armada di Kuta saat ini',

    // Calc
    'calc.title': 'Kalkulator Sewa Motor ASA Kuta',
    'calc.subtitle': 'Hitung estimasi biaya sewa transparan. Diskon 10% terpotong otomatis tanpa biaya tersembunyi!',
    'calc.step1': '1. Pilih Model Motor Matic',
    'calc.tab_all': 'Semua Unit',
    'calc.tab_standard': 'Matic Standard (110-125cc)',
    'calc.tab_premium': 'Maxi / Premium (155-160cc)',
    'calc.step2': '2. Pilih Durasi Sewa',
    'calc.type_24h': 'Hitungan Per 24 Jam',
    'calc.type_24h_sub': 'Full 24 Jam / Hari',
    'calc.type_sameday': 'Paket Same Day',
    'calc.type_sameday_sub': 'Maksimal 8 Jam (Lebih Hemat)',
    'calc.days_label': 'Jumlah Hari Sewa:',
    'calc.step3': '3. Waktu Ambil & Kembali',
    'calc.pickup_time': 'Waktu Ambil:',
    'calc.return_time': 'Estimasi Waktu Kembali:',
    'calc.step4': '4. Layanan Tambahan Kuta (Diskon Promo)',
    'calc.summary_title': 'Rincian Tagihan ASA Kuta & Promo 10%',
    'calc.unit_label': 'Unit Motor Dipilih:',
    'calc.duration_label': 'Durasi Sewa:',
    'calc.rate_normal': 'Tarif Normal:',
    'calc.subtotal_normal': 'Total Harga Normal:',
    'calc.discount_applied': 'Potongan Diskon Flash Sale (10%):',
    'calc.addons_total': 'Layanan Tambahan Kuta:',
    'calc.final_total': 'TOTAL BAYAR DI TEMPAT (COD):',
    'calc.save_amount': '🎉 Selamat! Anda hemat ',
    'calc.save_sub': 'dengan promo Flash Sale ASA Kuta hari ini!',
    'calc.btn_book_wa': 'AMBIL DISKON 10% & PESAN VIA WA',
    'calc.cta_guarantee': '🔒 Garansi Unit Siap Pakai · Respon Cepat 07.00 - 21.00 WITA · Bayar di Tempat',

    // Fleet
    'fleet.title': 'Katalog Armada Motor Terbaru ASA Kuta',
    'fleet.subtitle': 'Semua motor diservis rutin di bengkel resmi, mesin prima, ban tebal & bensin full tank.',
    'fleet.filter_all': 'Semua Unit',
    'fleet.filter_std': 'Matic Standard',
    'fleet.filter_prem': 'Maxi / Premium',
    'fleet.day': '/hari (24 Jam)',
    'fleet.sameday_badge': 'Tersedia Paket 8 Jam',
    'fleet.book_now': 'Pilih Unit Ini',
    'fleet.low_stock': 'Sisa Unit Terbatas',

    // Kuta Services
    'services.title': 'Layanan Utama ASA Rental Motor Kuta',
    'services.subtitle': 'Melayani area Pantai Kuta, Legian, Seminyak, Sunset Road & Bandara Bali.',
    'services.delivery_title': 'Gratis Antar-Jemput Hotel Kuta',
    'services.delivery_desc': 'Motor diantar dan dijemput langsung di lobi hotel atau villa Anda di area Kuta & Legian.',
    'services.airport_title': 'Serah Terima Bandara Bali',
    'services.airport_desc': 'Layanan penjemputan motor langsung di area Bandara Ngurah Rai saat Anda mendarat.',
    'services.helmets_title': '2 Helm SNI Bersih & Wangi',
    'services.helmets_desc': 'Dua helm SNI dalam kondisi higienis dan wangi untuk kenyamanan berkendara berdua.',
    'services.holder_title': 'Phone Holder Kokoh',
    'services.holder_desc': 'Setiap motor dilengkapi holder HP kuat untuk kemudahan GPS navigasi Google Maps.',

    // Reviews
    'reviews.title': 'Dipercaya 850+ Wisatawan di Kuta Bali',
    'reviews.subtitle': 'Rating 5.0 Sempurna di Google Maps dari pelancong domestik & mancanegara.',
    'reviews.google_rating': '5.0 Rating Sempurna',
    'reviews.google_verified': 'Google Verified Business',
    'reviews.criteria_motor': 'Kondisi Motor Mulus',
    'reviews.criteria_service': 'Respon WA Super Cepat',
    'reviews.criteria_ontime': 'Antar Hotel Tepat Waktu',

    // Location
    'location.title': 'HUBUNGI KAMI & LOKASI KANTOR KUTA',
    'location.subtitle': 'Kantor Kuta Hub — Buka Setiap Hari (07.00 – 21.00 WITA)',
    'location.address_title': 'HUBUNGI KAMI',
    'location.address_text': 'Jl. Raya Kuta No.88, Kuta, Kabupaten Badung, Bali 80361 (Antar-Jemput Gratis Hotel Kuta, Legian & Bandara Ngurah Rai)',
    'location.gmaps_btn': 'Petunjuk via Google Maps',
    'location.pay_title': 'Metode Pembayaran Fleksibel (COD):',
    'location.pay_desc': 'Bayar langsung saat serah terima dan cek fisik motor di lobi hotel Anda.',

    // FAQ
    'faq.title': 'Pertanyaan yang Sering Diajukan (FAQ)',
    'faq.subtitle': 'Informasi seputar sewa motor di Kuta, Legian & Seminyak Bali.',

    // Footer
    'footer.copyright': '© 2026 ASA Rental Motor Kuta. Hak Cipta Dilindungi.',
    'footer.tagline': 'Sewa Motor Kuta, Legian & Seminyak · Bebas Macet & Liburan Nyaman di Bali!',
  },

  en: {
    'nav.home': 'Home',
    'nav.fleet': 'Fleet',
    'nav.calc': 'Calculator',
    'nav.services': 'Services',
    'nav.location': 'Contact & Map',
    'nav.whatsapp': 'Book WA',

    'promo.flash_badge': 'FLASH SALE 10% OFF',
    'promo.banner_title': 'Kuta Special Promo: 10% OFF Motorbike Rental Today!',
    'promo.code_badge': 'CODE: ASAKUTA10',
    'promo.timer_label': 'Promo Expires In:',

    'hero.badge': 'Free Kuta, Legian Hotel & Bali Airport Delivery',
    'hero.google_badge': 'Google 5.0 ★ (850+ Top Reviews)',
    'hero.title_p1': 'Want Traffic-Free Holidays in Kuta Bali?',
    'hero.title_p2': 'Rent Scooter at ASA Kuta!',
    'hero.subtitle': 'ASA Rental Motor Kuta - The premier scooter rental service in Kuta Beach, Legian, Seminyak & Ngurah Rai Airport. Free hotel lobby delivery, 2 clean helmets, raincoats & full tank. No credit card needed (Pay on Handover)!',
    'hero.cta_calc': '⚡ Calculate Price & Claim 10% OFF',
    'hero.cta_wa': '💬 Chat WhatsApp (07:00 - 21:00)',
    'hero.benefit_delivery': 'Free Kuta & Legian Hotel Delivery',
    'hero.benefit_helmets': '2 Clean Helmets + Raincoats',
    'hero.benefit_fuel': 'Full Tank Petrol',
    'hero.benefit_nocc': 'No Credit Card Required (COD)',
    'hero.stock_warning': '⚠️ High Demand: Limited scooter availability in Kuta today!',

    'kuta.badge': 'TRAFFIC-FREE BALI TRAVEL SOLUTION',
    'kuta.title': 'Explore Kuta, Legian & Seminyak Without Traffic Hassles!',
    'kuta.desc': 'Kuta & Seminyak roads can get heavily congested. Riding a pristine automatic scooter from ASA Kuta is the best way to explore beaches, beach clubs, and shopping spots easily!',
    'kuta.f1': 'Free Hotel & Villa Lobby Handover',
    'kuta.f2': 'Open Daily 07:00 - 21:00 WITA',
    'kuta.f3': 'Sturdy Phone Holder for Google Maps',
    'kuta.f4': 'Pristine Engine Serviced at Official Shops',

    'proof.live_badge': 'Real-Time Kuta Rental Activity',
    'proof.booked': 'just booked',
    'proof.for': 'for',
    'proof.viewers': 'travelers are viewing Kuta availability right now',

    'calc.title': 'ASA Kuta Scooter Calculator',
    'calc.subtitle': 'Transparent calculation with 10% promo discount automatically applied!',
    'calc.step1': '1. Choose Scooter Model',
    'calc.tab_all': 'All Fleet',
    'calc.tab_standard': 'Standard Matic (110-125cc)',
    'calc.tab_premium': 'Maxi / Premium (155-160cc)',
    'calc.step2': '2. Select Rental Duration',
    'calc.type_24h': 'Per 24 Hours Rate',
    'calc.type_24h_sub': 'Full 24 Hours / Day',
    'calc.type_sameday': 'Same Day Package',
    'calc.type_sameday_sub': 'Max 8 Hours (Save More)',
    'calc.days_label': 'Number of Rental Days:',
    'calc.step3': '3. Pick-up & Return Date & Time',
    'calc.pickup_time': 'Pick-up Time:',
    'calc.return_time': 'Estimated Return Time:',
    'calc.step4': '4. Optional Add-ons (Discounted)',
    'calc.summary_title': 'ASA Kuta Invoice Summary & 10% Promo',
    'calc.unit_label': 'Selected Model:',
    'calc.duration_label': 'Rental Duration:',
    'calc.rate_normal': 'Normal Rate:',
    'calc.subtotal_normal': 'Total Normal Price:',
    'calc.discount_applied': 'Flash Sale Discount (10%):',
    'calc.addons_total': 'Kuta Add-ons Total:',
    'calc.final_total': 'TOTAL PAY ON ARRIVAL (COD):',
    'calc.save_amount': '🎉 You save ',
    'calc.save_sub': 'with today\'s 10% ASA Kuta promo!',
    'calc.btn_book_wa': 'CLAIM 10% OFF & BOOK VIA WHATSAPP',
    'calc.cta_guarantee': '🔒 Guaranteed Reservation · Fast Support 07:00-21:00 · Pay on Handover',

    'fleet.title': 'Our Well-Maintained Kuta Fleet',
    'fleet.subtitle': 'All bikes serviced regularly at official workshops, reliable engines, thick tires & full petrol.',
    'fleet.filter_all': 'All Models',
    'fleet.filter_std': 'Standard Matic',
    'fleet.filter_prem': 'Maxi / Premium',
    'fleet.day': '/day (24 Hours)',
    'fleet.sameday_badge': '8-Hour Package Available',
    'fleet.book_now': 'Select This Bike',
    'fleet.low_stock': 'Low Stock Alert',

    'services.title': 'ASA Kuta Main Services',
    'services.subtitle': 'Serving Kuta Beach, Legian, Seminyak, Sunset Road & Bali Airport.',
    'services.delivery_title': 'Free Kuta Hotel Handover',
    'services.delivery_desc': 'Scooter delivered and picked up right at your hotel/villa lobby in Kuta & Legian.',
    'services.airport_title': 'Bali Airport Pickup',
    'services.airport_desc': 'Scooter handover directly at Ngurah Rai Airport when you land.',
    'services.helmets_title': '2 Clean & Sanitized Helmets',
    'services.helmets_desc': 'Two clean helmets provided for comfortable riding together.',
    'services.holder_title': 'Sturdy Phone Holder',
    'services.holder_desc': 'Every bike comes with a strong phone mount for easy Google Maps navigation.',

    'reviews.title': 'Trusted by 850+ Happy Travelers',
    'reviews.subtitle': 'Flawless 5.0 Star Rating on Google Maps from travelers touring Kuta & Bali.',
    'reviews.google_rating': '5.0 Star Rating',
    'reviews.google_verified': 'Google Verified Business',
    'reviews.criteria_motor': 'Pristine Bike Condition',
    'reviews.criteria_service': 'Super Fast WhatsApp Response',
    'reviews.criteria_ontime': 'On-Time Hotel Handover',

    'location.title': 'HUBUNGI KAMI / CONTACT & LOCATION',
    'location.subtitle': 'Kantor Kuta Hub — Open Daily (07:00 – 21:00 WITA)',
    'location.address_title': 'HUBUNGI KAMI',
    'location.address_text': 'Jl. Raya Kuta No.88, Kuta, Kabupaten Badung, Bali 80361 (Free Kuta, Legian & Bali Airport Delivery)',
    'location.gmaps_btn': 'Open in Google Maps',
    'location.pay_title': 'Flexible Payment (COD):',
    'location.pay_desc': 'Pay in cash, QRIS, credit/debit card, or bank transfer upon handover.',

    'faq.title': 'Frequently Asked Questions (FAQ)',
    'faq.subtitle': 'Everything you need to know about renting scooters in Kuta, Legian & Seminyak.',

    'footer.copyright': '© 2026 ASA Rental Motor Kuta. All rights reserved.',
    'footer.tagline': 'Scooter Rental Kuta, Legian & Seminyak · Ride & Explore Bali Traffic-Free!',
  },

  cn: {
    'nav.home': '首页',
    'nav.fleet': '车队',
    'nav.calc': '计算器',
    'nav.services': '库塔服务',
    'nav.location': '位置与联系',
    'nav.whatsapp': '微信/WA预订',

    'promo.flash_badge': '限时特惠 9折优惠 (10% OFF)',
    'promo.banner_title': '库塔特别优惠：今日租摩托车立享 10% 折扣！',
    'promo.code_badge': '优惠码: ASAKUTA10',
    'promo.timer_label': '优惠倒计时:',

    'hero.badge': '免费送至库塔、雷吉安酒店及巴厘岛机场',
    'hero.google_badge': '谷歌 5.0 星 (850+ 条好评)',
    'hero.title_p1': '想要在巴厘岛库塔畅行无阻？',
    'hero.title_p2': '在 ASA Kuta 租崭新踏板摩托车！',
    'hero.subtitle': 'ASA Rental Motor Kuta - 库塔海滩、雷吉安、水明漾及伍拉·赖机场专业租车服务。免费送至酒店大堂，配2顶清洁头盔、雨衣及满油箱。无需信用卡，支持到付！',
    'hero.cta_calc': '⚡ 计算价格并领取 10% 折扣',
    'hero.cta_wa': '💬 WhatsApp 咨询客服 (07:00-21:00)',
    'hero.benefit_delivery': '免费送至库塔与雷吉安酒店',
    'hero.benefit_helmets': '2顶清洁头盔 + 雨衣',
    'hero.benefit_fuel': '满油箱交付',
    'hero.benefit_nocc': '无需信用卡 (到付)',
    'hero.stock_warning': '⚠️ 热度提醒：今日库塔可用车辆有限，请尽快预订！',

    'kuta.badge': '巴厘岛避开拥堵出游方案',
    'kuta.title': '畅游库塔、雷吉安与水明漾，轻松避开堵车！',
    'kuta.desc': '库塔与水明漾道路经常拥堵。骑上 ASA Kuta 的崭新踏板车是打卡海滩、网红咖啡馆和购物中心的最佳选择！',
    'kuta.f1': '免费送至酒店及别墅大堂',
    'kuta.f2': '每日营业 07:00 - 21:00 WITA',
    'kuta.f3': '结实手机支架便于导航',
    'kuta.f4': '车辆定期官方保养，性能优异',

    'proof.live_badge': '库塔租车实时动态',
    'proof.booked': '刚刚预订了',
    'proof.for': '租期',
    'proof.viewers': '位旅客正在查看库塔可用车辆',

    'calc.title': 'ASA 库塔租车计算器',
    'calc.subtitle': '透明化报价，9折优惠自动抵扣，无隐形费用！',
    'calc.step1': '1. 选择摩托车型号',
    'calc.tab_all': '全部车型',
    'calc.tab_standard': '标准踏板车 (110-125cc)',
    'calc.tab_premium': '豪华大踏板 (155-160cc)',
    'calc.step2': '2. 选择租期模式',
    'calc.type_24h': '按 24 小时计费',
    'calc.type_24h_sub': '整整 24 小时/天',
    'calc.type_sameday': '当日还车套餐',
    'calc.type_sameday_sub': '最多8小时 (更划算)',
    'calc.days_label': '租车天数:',
    'calc.step3': '3. 取还车时间',
    'calc.pickup_time': '取车时间:',
    'calc.return_time': '预计还车时间:',
    'calc.step4': '4. 库塔增值服务 (特惠)',
    'calc.summary_title': 'ASA 库塔费用明细与 10% 优惠',
    'calc.unit_label': '所选车型:',
    'calc.duration_label': '租期:',
    'calc.rate_normal': '原价租金:',
    'calc.subtotal_normal': '总原价:',
    'calc.discount_applied': '限时特惠折扣 (10%):',
    'calc.addons_total': '增值服务费用:',
    'calc.final_total': '现场到付总额 (COD):',
    'calc.save_amount': '🎉 恭喜！您已立省 ',
    'calc.save_sub': '今日 ASA 库塔限时特惠专属折扣！',
    'calc.btn_book_wa': '领取 9折 优惠并通过 WA 预订',
    'calc.cta_guarantee': '🔒 保证留车 · 营业时间 07:00-21:00 · 验车后再付款',

    'fleet.title': 'ASA 库塔精选高品质车队',
    'fleet.subtitle': '所有车辆定期官方保养，性能卓越，配手机支架与满油箱。',
    'fleet.filter_all': '全部',
    'fleet.filter_std': '标准踏板',
    'fleet.filter_prem': '豪华踏板',
    'fleet.day': '/天 (24小时)',
    'fleet.sameday_badge': '支持8小时短租',
    'fleet.book_now': '预订此车',
    'fleet.low_stock': '库存紧张',

    'services.title': 'ASA 库塔核心服务',
    'services.subtitle': '覆盖库塔海滩、雷吉安、水明漾及巴厘岛机场。',
    'services.delivery_title': '库塔酒店免费送车',
    'services.delivery_desc': '工作人员在库塔与雷吉安酒店大堂免费准时交付车辆。',
    'services.airport_title': '巴厘岛机场准时交付',
    'services.airport_desc': '航班落地后在伍拉·赖机场直接办理取车手续。',
    'services.helmets_title': '2顶清洁消毒头盔',
    'services.helmets_desc': '提供2顶清洁卫生的印尼SNI标准头盔。',
    'services.holder_title': '结实手机支架',
    'services.holder_desc': '每部摩托车均配备牢固支架，方便导航。',

    'reviews.title': '850+ 位库塔游客的真实好评',
    'reviews.subtitle': '谷歌地图 5.0 满分好评，畅游库塔与巴厘岛的首选。',
    'reviews.google_rating': '5.0 满分好评',
    'reviews.google_verified': '谷歌认证商家',
    'reviews.criteria_motor': '车况崭新整洁',
    'reviews.criteria_service': '客服秒级回复',
    'reviews.criteria_ontime': '酒店送车准时',

    'location.title': 'HUBUNGI KAMI / 联系与位置',
    'location.subtitle': 'Kantor Kuta Hub — 营业时间：每天 07:00 – 21:00 WITA',
    'location.address_title': 'HUBUNGI KAMI',
    'location.address_text': 'Jl. Raya Kuta No.88, Kuta, Kabupaten Badung, Bali 80361 (免费送至库塔、雷吉安酒店及机场)',
    'location.gmaps_btn': '打开谷歌地图导航',
    'location.pay_title': '灵活付款 (现场付款):',
    'location.pay_desc': '支持现金、QRIS、刷卡或银行转账。',

    'faq.title': '常见问题解答 (FAQ)',
    'faq.subtitle': '关于库塔、雷吉安与水明漾租车的详细说明。',

    'footer.copyright': '© 2026 ASA Rental Motor Kuta. 版权所有。',
    'footer.tagline': '库塔、雷吉安与水明漾租车 · 避开拥堵畅游巴厘岛！',
  },

  ar: {
    'nav.home': 'الرئيسية',
    'nav.fleet': 'الأسطول',
    'nav.calc': 'الحاسبة',
    'nav.services': 'خدمات كوتا',
    'nav.location': 'الموقع والاتصال',
    'nav.whatsapp': 'واتساب',

    'promo.flash_badge': 'خصم خاص 10%',
    'promo.banner_title': 'عرض كوتا الخاص: خصم 10% على تأجير الدراجات اليوم!',
    'promo.code_badge': 'الكود: ASAKUTA10',
    'promo.timer_label': 'ينتهي العرض خلال:',

    'hero.badge': 'توصيل مجاني للفنادق ومطار بالي',
    'hero.google_badge': 'تقييم جوجل 5.0 (أكثر من 850 تقييم)',
    'hero.title_p1': 'تريد عطلة بدون زحام في كوتا بالي؟',
    'hero.title_p2': 'استأجر دراجة نارية من ASA Kuta!',
    'hero.subtitle': 'ASA Rental Motor Kuta - الخدمة الأفضل لتأجير الدراجات النارية في شاطئ كوتا وسيمينياك ومطار بالي. توصيل مجاني للفندق، خوذتان نظيفتان ومغلفة وخزان وقود ممتلئ.',
    'hero.cta_calc': '⚡ احسب السعر واحصل على خصم 10%',
    'hero.cta_wa': '💬 تواصل عبر واتساب (07:00-21:00)',
    'hero.benefit_delivery': 'توصيل مجاني لفنادق كوتا وليغيان',
    'hero.benefit_helmets': 'خوذتان نظيفتان + معطف مطر',
    'hero.benefit_fuel': 'خزان وقود ممتلئ',
    'hero.benefit_nocc': 'بدون بطاقة ائتمان (الدفع عند الاستلام)',
    'hero.stock_warning': '⚠️ تنبيه: عدد الدراجات المتاحة في كوتا محدود اليوم!',

    'kuta.badge': 'حل التنقل الذكي في بالي',
    'kuta.title': 'استكشف كوتا وسيمينياك بدون زحام مروري!',
    'kuta.desc': 'طرق كوتا وسيمينياك مزدحمة للغاية. استئجار دراجة نارية حديثة من ASA Kuta هو الطريق الأسهل للوصول للشواطئ والمقاهي والأماكن السياحية!',
    'kuta.f1': 'توصيل مجاني لفندقك مباشرة',
    'kuta.f2': 'مفتوح يومياً 07:00 - 21:00 WITA',
    'kuta.f3': 'حامل هاتف قوي للخرائط',
    'kuta.f4': 'دراجات مفحوصة في مراكز معتمدة',

    'proof.live_badge': 'نشاط تأجير الدراجات في كوتا',
    'proof.booked': 'قام للتو بحجز',
    'proof.for': 'لمدة',
    'proof.viewers': 'مسافر يشاهدون توفر الدراجات في كوتا الآن',

    'calc.title': 'حاسبة ASA كوتا لتأجير الدراجات',
    'calc.subtitle': 'حساب شفاف مع تطبيق خصم 10% تلقائياً وبدون رسوم خفية!',
    'calc.step1': '1. اختر نوع الدراجة',
    'calc.tab_all': 'الكل',
    'calc.tab_standard': 'عادي (110-125 سي سي)',
    'calc.tab_premium': 'بريميوم (155-160 سي سي)',
    'calc.step2': '2. اختر مدة الإيجار',
    'calc.type_24h': 'سعر لكل 24 ساعة',
    'calc.type_24h_sub': '24 ساعة كاملة / يوم',
    'calc.type_sameday': 'باقة نفس اليوم',
    'calc.type_sameday_sub': 'بحد أقصى 8 ساعات (توفير أكبر)',
    'calc.days_label': 'عدد أيام الإيجار:',
    'calc.step3': '3. وقت الاستلام والإرجاع',
    'calc.pickup_time': 'وقت الاستلام:',
    'calc.return_time': 'وقت الإرجاع المتوقع:',
    'calc.step4': '4. خدمات كوتا الإضافية',
    'calc.summary_title': 'تفاصيل السعر وخصم 10%',
    'calc.unit_label': 'الدراجة المختارة:',
    'calc.duration_label': 'مدة الإيجار:',
    'calc.rate_normal': 'السعر الأصلي:',
    'calc.subtotal_normal': 'الإجمالي الأصلي:',
    'calc.discount_applied': 'خصم العرض السريع (10%):',
    'calc.addons_total': 'الخدمات الإضافية:',
    'calc.final_total': 'الإجمالي للدفع عند الاستلام:',
    'calc.save_amount': '🎉 وفرت ',
    'calc.save_sub': 'مع عرض ASA كوتا اليوم!',
    'calc.btn_book_wa': 'احصل على الخصم واحجز عبر واتساب',
    'calc.cta_guarantee': '🔒 حجز مضمون · دعم 07:00-21:00 · الدفع بعد الفحص',

    'fleet.title': 'أسطول دراجات ASA في كوتا',
    'fleet.subtitle': 'صيانة دورية معتمدة، محركات بحالة ممتازة وخزان ممتلئ.',
    'fleet.filter_all': 'جميع الموديلات',
    'fleet.filter_std': 'عادي',
    'fleet.filter_prem': 'بريميوم',
    'fleet.day': '/يوم (24 ساعة)',
    'fleet.sameday_badge': 'باقة 8 ساعات متاحة',
    'fleet.book_now': 'اختر هذه الدراجة',
    'fleet.low_stock': 'الكمية محدودة',

    'services.title': 'خدمات ASA كوتا الرئيسية',
    'services.subtitle': 'نغطي شاطئ كوتا، ليغيان، سيمينياك ومطار بالي.',
    'services.delivery_title': 'توصيل مجاني لفنادق كوتا',
    'services.delivery_desc': 'توصيل واستلام الدراجة في فندقك مجاناً.',
    'services.airport_title': 'تسليم بمطار بالي',
    'services.airport_desc': 'تسليم الدراجة في المطار فور وصولك.',
    'services.helmets_title': 'خوذتان نظيفتان',
    'services.helmets_desc': 'خوذتان نظيفتان ومعقمتان لقيادة آمنة.',
    'services.holder_title': 'حامل هاتف قوي',
    'services.holder_desc': 'حامل هاتف في كل دراجة لتسهيل استخدام الخرائط.',

    'reviews.title': 'موثوق به من أكثر من 850 مسافر',
    'reviews.subtitle': 'تقييم 5.0 نجوم على خرائط جوجل من زوار كوتا وبالي.',
    'reviews.google_rating': 'تقييم 5.0 ممتاز',
    'reviews.google_verified': 'نشاط تجاري موثق في جوجل',
    'reviews.criteria_motor': 'دراجات بحالة ممتازة',
    'reviews.criteria_service': 'رد سريع على واتساب',
    'reviews.criteria_ontime': 'توصيل دقيق للفندق',

    'location.title': 'HUBUNGI KAMI / الموقع وطرق الدفع',
    'location.subtitle': 'Kantor Kuta Hub — مفتوح يومياً (07:00 – 21:00 WITA)',
    'location.address_title': 'HUBUNGI KAMI',
    'location.address_text': 'Jl. Raya Kuta No.88, Kuta, Kabupaten Badung, Bali 80361 (توصيل مجاني للفنادق ومطار بالي)',
    'location.gmaps_btn': 'فتح في خرائط جوجل',
    'location.pay_title': 'طرق دفع مرنة (عند الاستلام):',
    'location.pay_desc': 'نقداً، QRIS، بطاقات ائتمان أو تحويل بنكي.',

    'faq.title': 'الأسئلة الشائعة (FAQ)',
    'faq.subtitle': 'كل ما تحتاج لمعرفته حول خدمات تأجير الدراجات في كوتا وسيمينياك.',

    'footer.copyright': '© 2026 ASA Rental Motor Kuta. جميع الحقوق محفوظة.',
    'footer.tagline': 'تأجير دراجات كوتا وسيمينياك · استمتع بعطلتك في بالي بدون زحام!',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('id');

  useEffect(() => {
    const saved = localStorage.getItem('asa_kuta_lang') as Language;
    if (saved && ['id', 'en', 'cn', 'ar'].includes(saved)) {
      setLanguage(saved);
      document.documentElement.dir = saved === 'ar' ? 'rtl' : 'ltr';
    } else {
      setLanguage('id');
      document.documentElement.dir = 'ltr';
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('asa_kuta_lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  };

  const t = (key: string): string => {
    const langDict = translations[language] || translations['id'];
    return langDict[key] || translations['id'][key] || key;
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
