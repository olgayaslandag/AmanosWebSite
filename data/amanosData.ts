export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
  imageAlt: string;
}

export interface SeriesProductSpec {
  label: string;
  value: string;
}

export interface SeriesModelItem {
  id: string;
  code: string;
  name: string;
  badge: string;
  accentLabel: string;
  categoryKey: string;
  categoryLabel: string;
  summary: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  keyMetric: string;
  specs: SeriesProductSpec[];
  features: string[];
}

export interface ArchitecturalSeries {
  id: string;
  name: string;
  shortTag: string;
  categoryLabel: string;
  summary: string;
  description: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  specs: {
    uf: string;
    uw: string;
    glazing: string;
    waterTightness: string;
    airPermeability: string;
    windLoad: string;
  };
  highlights: string[];
  models: SeriesModelItem[];
}

export interface OutdoorSystem {
  id: string;
  name: string;
  shortTag: string;
  categoryLabel: string;
  summary: string;
  description: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  specs: {
    maxSpan: string;
    drainage: string;
    automation: string;
    windResistance: string;
  };
  highlights: string[];
  models: SeriesModelItem[];
}

export interface SolutionItem {
  id: string;
  title: string;
  category: 'mimari' | 'outdoor' | 'solar';
  categoryLabel: string;
  tagline: string;
  description: string;
  longDescription: string;
  relatedSeriesName: string;
  relatedHref: string;
  relatedSystemIds: string[];
  models: string[];
  highlights: string[];
  applicationAreas: string[];
  technicalOverview: { label: string; value: string }[];
  imageUrl: string;
  imageAlt: string;
}

export interface ArtosProduct {
  id: string;
  code: string;
  name: string;
  badge: string;
  badgeVariant: 'neutral' | 'emerald' | 'blue';
  accentLabel: string;
  accentColor: string;
  category: 'standart' | 'yalitimli' | 'kaldir-sur';
  description: string;
  imageUrl: string;
  imageAlt: string;
  detailHref?: string;
  specs: {
    frameDepth: string;
    sashWidth: string;
    maxSashWeight: string;
    maxSashHeight: string;
    glassThickness: string;
    thermalValue: string;
    openingOptions: string;
  };
  features: string[];
}

export interface ReferenceProject {
  id: string;
  title: string;
  locationCode: string;
  locationLabel: string;
  metricBadge: string;
  category: 'villa' | 'hotel' | 'commercial' | 'sports';
  categoryLabel: string;
  summary: string;
  systems: string[];
  imageUrl: string;
  imageAlt: string;
  caseStudy: {
    architecturalChallenge: string;
    engineeringSolution: string;
    areaOrScale: string;
    year: string;
    windResistance: string;
    acousticRating: string;
  };
}

export interface ReferenceInventoryRow {
  project: string;
  location: string;
  system: string;
  segment: string;
}

export const AMANOS_LOGO_PRIMARY = '/images/amanos-logo.png';

export const AMANOS_LOGO_LIGHT = '/images/amanos-logo.png';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'nepal',
    eyebrow: 'KATLANIR KAPI PENCERE',
    title: 'NEPAL SERİSİ',
    description:
      'Özel tasarlanmış profilleri ile içeri ve dışarı 8 kanada kadar toplanabilen FA 55 ve 16 mm ısı bariyerli FAT 70 katlanır kapı-pencere sistemleri.',
    ctaLabel: 'İNCELE',
    ctaHref: '/sistemler/nepal',
    imageUrl: '/images/hero-nepal.jpg',
    imageAlt: 'Nepal Serisi Katlanır Alüminyum Kapı ve Pencere Sistemi',
  },
  {
    id: 'artos',
    eyebrow: 'SÜRGÜLÜ PENCERE VE KAPI SİSTEMLERİ',
    title: 'ARTOS SERİSİ',
    description:
      '2 ile 8 kanat arası kasa seçenekleri, ayarlanabilir rulman ve çelik ray teknolojisiyle 400 kg kanat taşıma kapasitesine ulaşan sürme serisi.',
    ctaLabel: 'SERİYİ KEŞFET',
    ctaHref: '/sistemler/artos',
    imageUrl: '/images/hero-artos.jpg',
    imageAlt: 'Artos Serisi Minimalist Sürme Alüminyum Sistemleri',
  },
  {
    id: 'bromo',
    eyebrow: 'ALÜMİNYUM CEPHE SİSTEMLERİ',
    title: 'BROMO SERİSİ',
    description:
      'Kapaklı, yarı kapaklı, silikon ve ahşap/çelik taşıyıcılı CWA50 ailesiyle mimarlara sınırsız cephe tasarım özgürlüğü ve yüksek yalıtım.',
    ctaLabel: 'DETAYLARI İNCELE',
    ctaHref: '/sistemler/bromo',
    imageUrl: '/images/arch-01.jpg',
    imageAlt: 'Bromo Serisi CWA50 Alüminyum Giydirme Cephe Sistemi',
  },
];

export const ARCHITECTURAL_SERIES: ArchitecturalSeries[] = [
  {
    id: 'artos',
    name: 'ARTOS SERİSİ',
    shortTag: 'Sürme',
    categoryLabel: 'SÜRME SİSTEMLER',
    summary: '2–8 kanat arası minimalist & kaldır-sür sistemler',
    description:
      'Artos serisi sürme sistemlerinin farklı özellikteki ürünleri, 2 ile 8 kanat arası uygulamalara imkân veren kasa seçeneklerine sahiptir. Tüm ürünlerinde ayarlanabilir rulman ve çelik ray sistemi bulunan Artos sürme sistemleri, farklı ağırlıklarda taşıma kapasitesine ve çok noktalı kilitlemeye uygun profil tasarımlarına sahiptir.',
    href: '/sistemler/artos',
    imageUrl: '/images/arch-02.jpg',
    imageAlt: 'Artos Serisi Alüminyum Sürme Sistemleri',
    specs: {
      uf: '16 – 24 mm Polyamid Bariyer',
      uw: 'SSA / SLA / SLAT / SAT Serileri',
      glazing: '8 – 36 mm',
      waterTightness: 'EPDM Fitil & Silikon',
      airPermeability: 'Çok Noktalı Kilitleme',
      windLoad: '65 kg – 400 kg Kanat',
    },
    highlights: [
      '7 farklı ürün modeli: SSA 110, SSA 140, SSA 152, SLA 76, SLAT 64, SLAT 83 ve SAT 120',
      'SAT 120 S (250 kg) ve SAT 120 LS Kaldır-Sür (400 kg) ile 3.500 mm kanat yüksekliği',
      '90° köşeli sürme, eşiksiz alt kasa ve sineklik raylı kasa profilleri',
    ],
    models: [
      {
        id: 'ssa-110',
        code: 'SSA 110',
        name: 'SSA 110 Sürme Sistemi',
        badge: 'Eşiksiz Sürme',
        accentLabel: '3 & 5 Raylı',
        categoryKey: 'standart',
        categoryLabel: 'Standart Sürme',
        summary: '3 ve 5 raylı eşiksiz kasa, 65 kg kanat, 8–10 mm cam.',
        description: 'Eşiksiz alt kasa tasarımı ile geçişlerde maksimum rahatlık sunan 3 ve 5 raylı sürme sistemi.',
        imageUrl: '/images/products/ssa-110.jpg',
        imageAlt: 'SSA 110 Sürme Sistemi',
        keyMetric: 'Max 65 kg',
        specs: [
          { label: 'Alt Kasa Derinliği', value: '70,2 mm (3R) / 110 mm (5R)' },
          { label: 'Kanat Kapasitesi', value: '65 kg · 1000×2400 mm' },
          { label: 'Cam Kalınlığı', value: '8 mm & 10 mm' },
        ],
        features: ['3 ve 5 raylı eşiksiz alt kasa', '90° köşeli açılım olanağı'],
      },
      {
        id: 'ssa-140',
        code: 'SSA 140',
        name: 'SSA 140 Sürme Sistemi',
        badge: '4 Raylı Sürme',
        accentLabel: 'Silikon Camlama',
        categoryKey: 'standart',
        categoryLabel: 'Standart Sürme',
        summary: '4 raylı 140 mm kasa, 90° köşe dönüş, 8–22 mm cam.',
        description: 'Minimum alüminyum görüş hattıyla otel ve restoranlar için 4 raylı sürme sistemi.',
        imageUrl: '/images/products/ssa-140.jpg',
        imageAlt: 'SSA 140 Sürme Sistemi',
        keyMetric: 'Max 65 kg',
        specs: [
          { label: 'Alt Kasa Derinliği', value: '140 mm (4 Raylı)' },
          { label: 'Cam Kalınlığı', value: '8 mm & 22 mm' },
        ],
        features: ['Sağa veya sola toplanabilen kanatlar', 'Silikon camlama'],
      },
      {
        id: 'ssa-152',
        code: 'SSA 152',
        name: 'SSA 152 Sürme Sistemi',
        badge: 'Geniş Kasa',
        accentLabel: 'Otel & Teras',
        categoryKey: 'standart',
        categoryLabel: 'Standart Sürme',
        summary: '4 raylı 152 mm kasa, eşiksiz otel & teras geçişi.',
        description: '152 mm 4 raylı eşiksiz kasa ve 21 mm ince alt kasa yüksekliği sunan sürme çözümü.',
        imageUrl: '/images/products/ssa-152.jpg',
        imageAlt: 'SSA 152 Sürme Sistemi',
        keyMetric: 'Max 65 kg',
        specs: [
          { label: 'Alt Kasa Derinliği', value: '152 mm (4 Raylı)' },
          { label: 'Cam Kalınlığı', value: '8 mm & 22 mm' },
        ],
        features: ['21 mm eşiksiz alt kasa', '90° köşeli geçiş'],
      },
      {
        id: 'sla-76',
        code: 'SLA 76',
        name: 'SLA 76 Sürme Sistemi',
        badge: 'Minimal Sürme',
        accentLabel: 'Sineklik Raylı',
        categoryKey: 'standart',
        categoryLabel: 'Standart Sürme',
        summary: '2–3 raylı minimal/takviyeli kenet, 110 kg kanat, 20–24 mm cam.',
        description: 'Minimal kanat seçeneği ve iç/dış entegre sineklik rayı ile 110 kg kapasiteli sürme.',
        imageUrl: '/images/products/sla-76.jpg',
        imageAlt: 'SLA 76 Sürme Sistemi',
        keyMetric: 'Max 110 kg',
        specs: [
          { label: 'Kasa Derinliği', value: '76–126 mm' },
          { label: 'Cam Kalınlığı', value: '20 – 24 mm' },
        ],
        features: ['Entegre sineklik rayı', '110 kg kanat kapasitesi'],
      },
      {
        id: 'slat-64',
        code: 'SLAT 64',
        name: 'SLAT 64 Isı Yalıtımlı Sürme',
        badge: 'Isı Yalıtımlı',
        accentLabel: '18 mm Bariyer',
        categoryKey: 'yalitimli',
        categoryLabel: 'Isı Yalıtımlı',
        summary: '18 mm polyamid ısı bariyeri, 2–4 raylı, 120 kg kanat.',
        description: '18 mm polyamid ısı bariyeri ve 2–4 raylı kasa ile ısı yalıtımlı sürme sistemi.',
        imageUrl: '/images/products/slat-64.jpg',
        imageAlt: 'SLAT 64 Isı Yalıtımlı Sürme',
        keyMetric: 'Max 120 kg',
        specs: [
          { label: 'Isı Bariyeri', value: '18 mm Polyamid' },
          { label: 'Cam Kalınlığı', value: '20 – 24 mm' },
        ],
        features: ['İç-dış çift renk boyama', 'Sineklik raylı kasa'],
      },
      {
        id: 'slat-83',
        code: 'SLAT 83',
        name: 'SLAT 83 Isı Yalıtımlı Sürme',
        badge: 'Isı Yalıtımlı',
        accentLabel: 'Otel & Konut',
        categoryKey: 'yalitimli',
        categoryLabel: 'Isı Yalıtımlı',
        summary: '16–18 mm ısı bariyeri, 150 kg kanat, gömme havuz kol.',
        description: '150 kg taşıma kapasitesi ve gömme havuz kol ile çok noktalı kilitleme sunan sistem.',
        imageUrl: '/images/products/slat-83.jpg',
        imageAlt: 'SLAT 83 Isı Yalıtımlı Sürme',
        keyMetric: 'Max 150 kg',
        specs: [
          { label: 'Isı Bariyeri', value: '16 – 18 mm Polyamid' },
          { label: 'Cam Kalınlığı', value: '20 – 24 mm' },
        ],
        features: ['Gömme tip havuz kol', 'Pervazlı kasa seçeneği'],
      },
      {
        id: 'sat-120',
        code: 'SAT 120',
        name: 'SAT 120 S / LS Sürme & Kaldır-Sür',
        badge: 'Kaldır-Sür',
        accentLabel: '250 / 400 kg',
        categoryKey: 'kaldir-sur',
        categoryLabel: 'Kaldır-Sür',
        summary: '16–24 mm ısı bariyeri, 250–400 kg kanat, 2800×3500 mm.',
        description: 'SAT 120 S (250 kg) ve SAT 120 LS (400 kg) ile panoramik kaldır-sür çözümü.',
        imageUrl: '/images/products/sat-120.jpg',
        imageAlt: 'SAT 120 S / LS Sürme ve Kaldır-Sür',
        keyMetric: 'Max 400 kg',
        specs: [
          { label: 'Isı Bariyeri', value: '16 – 24 mm Polyamid' },
          { label: 'Cam Kalınlığı', value: '10 – 36 mm' },
        ],
        features: ['250 kg / 400 kg taşıma', '3.500 mm kanat yüksekliği'],
      },
    ],
  },
  {
    id: 'ural',
    name: 'URAL SERİSİ',
    shortTag: 'Çatı',
    categoryLabel: 'ÇATI & VERANDA SİSTEMLERİ',
    summary: 'Isıcam, lamine, polikarbon & solar çatı sistemleri',
    description:
      'Alüminyum çatı sistemleri Ural serisi; ısıcam, lamine ve polikarbon profillerin yanı sıra solar panellerin de kullanıldığı 11 farklı modeli ile estetik ve konforu bir araya getirir. Sınırsız mesafede dizayna uygun Ural çatı sistemleri; kış bahçeleri, cafe ve restoranlar başta olmak üzere ticari ve özel projelere değer katmaktadır.',
    href: '/sistemler/ural',
    imageUrl: '/images/systems/kis-bahcesi.jpg',
    imageAlt: 'Ural Serisi Alüminyum Çatı ve Kış Bahçesi Sistemleri',
    specs: {
      uf: '60 / 73 mm Mullion Genişliği',
      uw: '2° – 18° Tavan Eğimi',
      glazing: '8 – 40 mm Cam / 16 mm Polikarbon',
      waterTightness: 'Entegre Dahili Oluk Sistemi',
      airPermeability: 'Free Standing Bağımsız Montaj',
      windLoad: '4,5 m – 6,5 m Takviyesiz Açıklık',
    },
    highlights: [
      '11 ürün modeli: VRA 156, WGA 60, WGA 60+, WGA 73, WGA 73+, FVA 270, FVA 270 S, FBA 270 T, FBA 270 T-O, SA 65 ve SRA 150',
      'Lamine cam, ısıcam, sandviç panel, polikarbon ve cam solar panel entegrasyonuna tam uyum',
      'Entegre LED aydınlatma kanalları ve tüm RAL / eloksal yüzey işlem seçenekleri',
    ],
    models: [
      {
        id: 'vra-156',
        code: 'VRA 156',
        name: 'VRA 156 Veranda Sistem',
        badge: 'Eğimli Veranda',
        accentLabel: '5° – 7,5° Eğim',
        categoryKey: 'egimli',
        categoryLabel: 'Eğimli Veranda',
        summary: '55×96 mm mullion, düz/oval oluk kapağı, 4,5 m ayak açıklığı, lamine cam & polikarbon.',
        description:
          'Yatayda sınırsız mesafede uygulanabilen VRA 156 Veranda Sistem; taşıyıcı sistemle bütünleşik oluk, LED kanallı/standart mullion ve düz/oval oluk kapağı seçenekleriyle dış mekanlarda estetik çözümler sunar.',
        imageUrl: '/images/products/vra-156.jpg',
        imageAlt: 'URAL VRA 156 Veranda Sistem',
        keyMetric: '4,5 m Açıklık',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '55 mm × 96 mm' },
          { label: 'Ön / Arka Dikme', value: '100×120 mm / 100×120 mm' },
          { label: 'İki Ayak Arası Açıklık', value: '4,5 metreye kadar' },
          { label: 'Tavan Eğimi', value: '5° – 7,5°' },
          { label: 'Cam / Polikarbon Kalınlığı', value: '8–10 mm Cam / Max 16 mm Polikarbon' },
          { label: 'LED Aydınlatma & Yüzey', value: 'Var · Tüm RAL & Eloksal' },
        ],
        features: [
          'Taşıyıcı sistemle bütünleşik gizli yağmur oluğu ve düşük bakım gereksinimi',
          'LED kanallı ve standart olmak üzere iki farklı düşey taşıyıcı (mullion) seçeneği',
          'Düz ve oval oluk kapağı ile lamine cam / polikarbonat tavan opsiyonları',
        ],
      },
      {
        id: 'wga-60',
        code: 'WGA 60',
        name: 'WGA 60 Veranda Sistem',
        badge: 'Kış Bahçesi Çatısı',
        accentLabel: '60 mm Mullion',
        categoryKey: 'egimli',
        categoryLabel: 'Eğimli Veranda',
        summary: '60×89 mm mullion, 4 m derinlik × 5 m açıklık, 5°–18° eğimli lamine/polikarbon çatı.',
        description:
          'Yatay kayıt ile bölünebilir tavan yapısına ve free standing (bağımsız montaj) opsiyonuna sahip WGA 60 Veranda Sistem, lamine cam ve polikarbon tavan projeleri için tasarlanmıştır.',
        imageUrl: '/images/products/wga-60.jpg',
        imageAlt: 'URAL WGA 60 Veranda Sistem',
        keyMetric: '4 × 5 m Açıklık',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '60 mm × 89 mm' },
          { label: 'Ön / Arka Dikme', value: '170×125 mm / 110×125 mm' },
          { label: 'Takviyesiz Max Derinlik', value: '4 m' },
          { label: 'Takviyesiz Max Ayak Arası', value: '5 m' },
          { label: 'Tavan Eğimi', value: '5° – 18°' },
          { label: 'Cam / Polikarbon', value: '8–10 mm Cam / Max 16 mm Polikarbon' },
        ],
        features: [
          'Free standing (bağımsız montaj) ve yatay kayıt ile bölünebilir tavan yapısı',
          'Taşıyıcı sisteme entegre edilebilir oluk ve LED kanallı mullion opsiyonu',
          'Tüm RAL renklerinde elektrostatik toz boya ve eloksal seçenekleri',
        ],
      },
      {
        id: 'wga-60-plus',
        code: 'WGA 60+',
        name: 'WGA 60+ Veranda Sistem',
        badge: 'Isıcam & Sandviç',
        accentLabel: '20 – 30 mm Cam',
        categoryKey: 'egimli',
        categoryLabel: 'Eğimli Veranda',
        summary: '60×89 mm mullion, ısıcam & sandviç panel tavan desteği, 5°–18° eğim.',
        description:
          'WGA 60 serisinin 20–30 mm ısıcam ve sandviç panel tavan kombinasyonları için güçlendirilmiş versiyonudur; dört mevsim yalıtımlı kış bahçeleri için idealdir.',
        imageUrl: '/images/products/wga-60-plus.jpg',
        imageAlt: 'URAL WGA 60+ Veranda Sistem',
        keyMetric: '20–30 mm Isıcam',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '60 mm × 89 mm' },
          { label: 'Ön / Arka Dikme', value: '170×125 mm / 110×125 mm' },
          { label: 'Takviyesiz Max Derinlik', value: '4 m' },
          { label: 'Takviyesiz Max Ayak Arası', value: '5 m' },
          { label: 'Tavan Eğimi', value: '5° – 18°' },
          { label: 'Cam / Panel Kalınlığı', value: '20 – 30 mm Isıcam & Sandviç Panel' },
        ],
        features: [
          'Isıcam ve sandviç panel tavan uygulamalarıyla dört mevsim termal konfor',
          'Free standing montaj ve yatay kayıt ile bölünebilir tavan seçeneği',
          'LED aydınlatma kanalı ve tüm RAL / eloksal yüzey kaplamaları',
        ],
      },
      {
        id: 'wga-73',
        code: 'WGA 73',
        name: 'WGA 73 Veranda Sistem',
        badge: 'Geniş Açıklık',
        accentLabel: '73 mm Mullion',
        categoryKey: 'egimli',
        categoryLabel: 'Eğimli Veranda',
        summary: '73×89 mm mullion, takviyesiz 5 m derinlik × 5 m açıklık, lamine cam & polikarbon.',
        description:
          '73 mm genişliğinde taşıyıcı mullion profilleriyle 5 metreye kadar takviyesiz derinlik ve 5 metre ayak aralığı sunan ağır hizmet tipi eğimli veranda sistemi.',
        imageUrl: '/images/products/wga-73.jpg',
        imageAlt: 'URAL WGA 73 Veranda Sistem',
        keyMetric: '5 × 5 m Açıklık',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '73 mm × 89 mm' },
          { label: 'Ön / Arka Dikme', value: '170×125 mm / 110×125 mm' },
          { label: 'Takviyesiz Max Derinlik', value: '5 m' },
          { label: 'Takviyesiz Max Ayak Arası', value: '5 m' },
          { label: 'Tavan Eğimi', value: '5° – 18°' },
          { label: 'Cam / Polikarbon', value: '8–10 mm Cam / Max 16 mm Polikarbon' },
        ],
        features: [
          '73 mm taşıyıcı mullion ile takviyesiz 5×5 m geniş açıklık kabiliyeti',
          'Free standing kurulum ve yatay kayıt ile bölünebilir çatı tasarımı',
          'Entegre oluk ve LED aydınlatma entegrasyonu',
        ],
      },
      {
        id: 'wga-73-plus',
        code: 'WGA 73+',
        name: 'WGA 73+ Veranda Sistem',
        badge: 'Isıcam & Sandviç',
        accentLabel: '73 mm · 20–30 mm',
        categoryKey: 'egimli',
        categoryLabel: 'Eğimli Veranda',
        summary: '73×89 mm mullion, 20–30 mm ısıcam & sandviç panel tavanlı kış bahçesi.',
        description:
          '73 mm mullion mukavemeti ile 20–30 mm ısıcam ve sandviç panel uygulamalarını birleştiren üst segment kış bahçesi ve ticari teras çatı sistemi.',
        imageUrl: '/images/products/wga-73-plus.jpg',
        imageAlt: 'URAL WGA 73+ Veranda Sistem',
        keyMetric: '20–30 mm Isıcam',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '73 mm × 89 mm' },
          { label: 'Ön / Arka Dikme', value: '170×125 mm / 110×125 mm' },
          { label: 'Takviyesiz Max Derinlik', value: '4 m' },
          { label: 'Takviyesiz Max Ayak Arası', value: '5 m' },
          { label: 'Tavan Eğimi', value: '5° – 18°' },
          { label: 'Cam / Panel Kalınlığı', value: '20 – 30 mm Isıcam & Sandviç Panel' },
        ],
        features: [
          'Yüksek termal yalıtımlı ısıcam ve sandviç panel tavan desteği',
          'Taşıyıcı sisteme entegre edilebilir yağmur oluğu ve LED aydınlatma',
          'Free standing bağımsız montaj imkanı',
        ],
      },
      {
        id: 'fva-270',
        code: 'FVA 270',
        name: 'FVA 270 Flat Veranda Sistem',
        badge: 'Küp / Düz Çatı',
        accentLabel: '2° – 4° Gizli Eğim',
        categoryKey: 'kup',
        categoryLabel: 'Küp & Solar',
        summary: '270 mm flat şasi, 6 m derinlik × 6,5 m açıklık, gizli eğimli küp veranda.',
        description:
          'Yatayda sınırsız mesafede uygulama ve gizli eğim geometrisi sunan FVA 270 Flat Veranda; LED kanallı, standart ve geniş açıklıklara özel üç farklı mullion seçeneğiyle kübik mimari yaratır.',
        imageUrl: '/images/products/fva-270.jpg',
        imageAlt: 'URAL FVA 270 Flat Veranda Sistem',
        keyMetric: '6 × 6,5 m Açıklık',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '60 & 73 mm × 89 & 184 mm' },
          { label: 'Şasi Profil Derinlik / Yükseklik', value: '150 mm × 270 mm' },
          { label: 'Ön / Arka Dikme', value: '150×150 mm / 150×150 mm' },
          { label: 'Takviyesiz Derinlik × Açıklık', value: '6 m × 6,5 m' },
          { label: 'Tavan Eğimi & Cam', value: '2°–4° Gizli Eğim · 8–10 mm Cam' },
          { label: 'LED & Yüzey İşlem', value: 'Var · Tüm RAL (Mat/Parlak/Efekt) & Eloksal' },
        ],
        features: [
          'Taşıyıcı şasiye dahili oluk ve dışarıdan düz görünen 2°–4° gizli eğim',
          'Üç farklı mullion kesitiyle geniş açıklıklarda takviyesiz 6 × 6,5 m performans',
          'Free standing bağımsız montaj ile her zemine uyum',
        ],
      },
      {
        id: 'fva-270-s',
        code: 'FVA 270 S',
        name: 'FVA 270 S Solar Flat Veranda',
        badge: 'Solar Flat Çatı',
        accentLabel: 'Cam & Kasetli Solar',
        categoryKey: 'kup',
        categoryLabel: 'Küp & Solar',
        summary: '8 mm cam cama veya 30–40 mm kasetli solar güneş paneli uyumlu flat veranda.',
        description:
          'FVA 270 küp veranda altyapısını güneş enerjisi üretimiyle birleştiren FVA 270 S; 8 mm solar cam cama panel ve 30–40 mm kasetli solar panel montajına uygun profilleriyle enerji üreten çatılar oluşturur.',
        imageUrl: '/images/products/fva-270-s.jpg',
        imageAlt: 'URAL FVA 270 S Solar Flat Veranda',
        keyMetric: '8 / 30–40 mm Solar',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '60 & 73 mm × 89 & 184 mm' },
          { label: 'Şasi Profil Derinlik / Yükseklik', value: '150 mm × 270 mm' },
          { label: 'Ön / Arka Dikme', value: '150×150 mm / 150×150 mm' },
          { label: 'Takviyesiz Derinlik × Açıklık', value: '6 m × 6,5 m' },
          { label: 'Solar Cam Cama Panel', value: '8 mm' },
          { label: 'Solar Kasetli Panel', value: '30 mm & 40 mm' },
        ],
        features: [
          'Hem 8 mm yarı geçirgen cam-cama hem 30/40 mm kasetli solar panel desteği',
          '2°–4° gizli eğimli şasiye dahili oluk ve LED aydınlatma kanalları',
          'Takviyesiz 6 m derinlik ve 6,5 m ayak aralığında yüksek statik dayanım',
        ],
      },
      {
        id: 'fba-270-t',
        code: 'FBA 270 T',
        name: 'FBA 270 T Bioklimatik Sistem',
        badge: 'Bioklimatik Çatı',
        accentLabel: '90° Döner Lamel',
        categoryKey: 'bioklimatik',
        categoryLabel: 'Bioklimatik Çatı',
        summary: '300 mm motorlu 90° döner lamel tavan, 6,5 m derinlik × 4,5 m lamel genişliği.',
        description:
          'Mevcut konumunda 90° dönebilen 300 mm genişliğinde motorlu alüminyum lamel tavana sahip FBA 270 T, taşıyıcı şasiye dahili oluk ve bağımsız montaj avantajı ile kontrollü güneş ve havalandırma sağlar.',
        imageUrl: '/images/products/fba-270-t.jpg',
        imageAlt: 'URAL FBA 270 T Bioklimatik Veranda Sistem',
        keyMetric: '6,5 × 4,5 m',
        specs: [
          { label: 'Lamel Genişlik / Aks', value: '300 mm / 277 mm' },
          { label: 'Şasi Profil Derinlik / Yükseklik', value: '150 mm × 270 mm' },
          { label: 'Ön / Arka Dikme', value: '150×150 mm / 150×150 mm' },
          { label: 'Takviyesiz Max Derinlik', value: '6,5 m' },
          { label: 'Takviyesiz Lamel Uzunluğu', value: '4,5 m' },
          { label: 'LED & Yüzey İşlem', value: 'Var · Tüm RAL & Eloksal' },
        ],
        features: [
          'Mevcut ekseninde 90° dönebilen motorlu alüminyum lamel teknolojisi',
          'Taşıyıcı şasiye dahili yağmur oluğu ve entegre LED aydınlatma',
          'Free standing bağımsız kurulum ve düşük bakım gereksinimi',
        ],
      },
      {
        id: 'fba-270-t-o',
        code: 'FBA 270 T-O',
        name: 'FBA 270 T-O Toplanır Bioklimatik',
        badge: 'Bioklimatik Çatı',
        accentLabel: '90° Dönme & Toplanma',
        categoryKey: 'bioklimatik',
        categoryLabel: 'Bioklimatik Çatı',
        summary: '90° dönme ve arkaya toplanma hareketini eş zamanlı yapan motorlu bioklimatik çatı.',
        description:
          'FBA 270 T-O; 300 mm motorlu lamelleri hem 90° döndürebilen hem de eş zamanlı olarak arkaya tamamen toplayarak gökyüzünü açık hale getiren üst düzey bioklimatik veranda sistemidir.',
        imageUrl: '/images/products/fba-270-t-o.jpg',
        imageAlt: 'URAL FBA 270 T-O Bioklimatik Veranda Sistem',
        keyMetric: '6,5 × 4,5 m',
        specs: [
          { label: 'Lamel Genişlik / Aks', value: '300 mm / 277 mm' },
          { label: 'Şasi Profil Derinlik / Yükseklik', value: '150 mm × 270 mm' },
          { label: 'Ön / Arka Dikme', value: '150×150 mm / 150×150 mm' },
          { label: 'Takviyesiz Max Derinlik', value: '6,5 m' },
          { label: 'Takviyesiz Lamel Uzunluğu', value: '4,5 m' },
          { label: 'Hareket Tipi', value: '90° Dönme + Arkaya Toplanma' },
        ],
        features: [
          '90° açılanma ve tamamen arkaya toplanma hareketlerini eş zamanlı gerçekleştirir',
          'Taşıyıcı şasiye dahili su tahliyesi ve entegre LED ambiyans aydınlatması',
          'Free standing kurulum ile teras ve ticari mekanlara tam uyum',
        ],
      },
      {
        id: 'sa-65',
        code: 'SA 65',
        name: 'SA 65 Cam Tavan & Işıklık Sistemi',
        badge: 'Cam Tavan Işıklık',
        accentLabel: '65 mm Sistem',
        categoryKey: 'isiklik',
        categoryLabel: 'Işıklık & Sürgülü',
        summary: '65 mm cephe genişliği, 135° özel ışıklık profili, kızaklı çelik-alüminyum genleşme uyumu.',
        description:
          'Büyük açıklıklı cam tavan ve skylight (ışıklık) projeleri için geliştirilen SA 65; kızaklı montaj mekanizması sayesinde çelik-alüminyum genleşme farklarını absorbe eder, yoğun yoğuşma sularını özel kondens kanallarıyla dışarı tahliye eder.',
        imageUrl: '/images/products/sa-65.jpg',
        imageAlt: 'URAL SA 65 Cam Tavan Sistemi',
        keyMetric: '6 – 32 mm Cam',
        specs: [
          { label: 'Dış Görünüm Genişliği', value: '65 mm' },
          { label: 'Cam Kalınlığı', value: '6 mm – 32 mm' },
          { label: 'Profil Et Kalınlığı', value: '1,6 mm – 2,5 mm' },
          { label: 'Özel Açı Profili', value: '135° Işıklık Profili' },
          { label: 'Camlama Metodu', value: 'Silikon & EPDM Fitil' },
          { label: 'Tahliye & Havalandırma', value: 'Kondens Kanallı · Motorlu Kanat' },
        ],
        features: [
          'Çelik konstrüksiyonu gizleyen farklı derinliklerde iç kapak profilleri',
          'Havalandırma ve duman tahliyesi için motorlu açılır kanat entegrasyonu',
          'Kızaklı montaj ve eğimli yatay kapak ile sorunsuz yağmur yönlendirmesi',
        ],
      },
      {
        id: 'sra-150',
        code: 'SRA 150',
        name: 'SRA 150 Sürgülü Cam Tavan Sistemi',
        badge: 'Motorlu Sürgülü Tavan',
        accentLabel: '2–4 Kanat Açılır',
        categoryKey: 'isiklik',
        categoryLabel: 'Işıklık & Sürgülü',
        summary: 'Artırılabilir raylı 2–4 kanat motorlu açılır 30 mm ısıcam tavan, 4,5 × 4,5 m açıklık.',
        description:
          'Artırılabilir ray sistemiyle 2, 3 ve 4 kanatlı olarak uygulanabilen motorlu açılır cam tavan sistemi SRA 150; 30 mm ısıcam kullanımı, 5°–18° eğimi ve yatayda sınırsız uygulama esnekliği sunar.',
        imageUrl: '/images/products/sra-150.jpg',
        imageAlt: 'URAL SRA 150 Veranda Sistem',
        keyMetric: '4,5 × 4,5 m Açıklık',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '73 mm × 89 mm' },
          { label: 'Ön / Arka Dikme', value: '170×125 mm / 110×125 mm' },
          { label: 'Max Kanat Eni / Boyu', value: '1.300 mm × 2.000 mm' },
          { label: 'Takviyesiz Derinlik × Açıklık', value: '4,5 m × 4,5 m' },
          { label: 'Tavan Eğimi & Cam', value: '5°–18° · 30 mm Isıcam' },
          { label: 'LED & Yüzey', value: 'Var · Tüm RAL & Eloksal' },
        ],
        features: [
          'Artırılabilir ray sistemiyle 2, 3 ve 4 kanatlı motorlu açılır ısıcam tavan',
          'Free standing bağımsız montaj ve taşıyıcı sisteme entegre oluk',
          'Yatayda sınırsız mesafede uygulama ve entegre LED aydınlatma',
        ],
      },
    ],
  },
  {
    id: 'bromo',
    name: 'BROMO SERİSİ',
    shortTag: 'Cephe',
    categoryLabel: 'ALÜMİNYUM CEPHE SİSTEMLERİ',
    summary: 'Kapaklı, yarı kapaklı & silikon CWA50 cephe serisi',
    description:
      'Bromo serisi cephe sistemleri, farklı mekanlara hitap eden 6 ürün alternatifi, yüksek ısı yalıtımı (2,19 – 3,29 W/m²K) ve sızdırmazlık özellikleri ile mimarlara sınırsız cephe tasarım özgürlüğü sunar. 50 mm mulyon genişliğiyle 2S, 4S, 4S-U camlama ve Amanos doğrama entegrasyonunu destekler.',
    href: '/sistemler/bromo',
    imageUrl: '/images/arch-01.jpg',
    imageAlt: 'Bromo Serisi CWA50 Alüminyum Giydirme Cephe Sistemi',
    specs: {
      uf: '2,19 – 3,19 W/m²K',
      uw: '50 mm Mulyon & Transom',
      glazing: '8 – 40 mm',
      waterTightness: 'EPDM Fitil + Silikon',
      airPermeability: '2S, 4S, 4S-U Camlama',
      windLoad: '130 kg Maks. Kanat (80–200 mm Mulyon)',
    },
    highlights: [
      '6 özel cephe çözümü: CWA50, CWA50-EP, CWA50-HV (gizli kanat), CWA50-SG, CWA50-ST ve CWA50-TM',
      'Kapaklı, yarı kapaklı, kasetli silikon, çelik taşıyıcılı (ST) ve ahşap taşıyıcılı (TM) alternatifler',
      '80 mm – 200 mm mulyon yüksekliği ve iç-dış çift renk elektrostatik / eloksal yüzey',
    ],
    models: [
      {
        id: 'cwa-50',
        code: 'CWA 50',
        name: 'CWA 50 Cephe Sistemi',
        badge: 'Standart Cephe',
        accentLabel: '2,19–3,19 W/m²K',
        categoryKey: 'kapakli',
        categoryLabel: 'Kapaklı & Silikon',
        summary: 'Kapaklı, yarı kapaklı ve silikon giydirme cephe; 80–200 mm mulyon, 8–40 mm cam.',
        description:
          '2S, 4S ve 4S-U camlama yöntemlerini destekleyen, Amanos doğrama sistemleriyle tam entegre çalışabilen kapaklı, yarı kapaklı ve silikon cephe ailesinin temel sistemi.',
        imageUrl: '/images/products/cwa-50.jpg',
        imageAlt: 'BROMO CWA 50 Cephe Sistemi',
        keyMetric: 'Max 130 kg Kanat',
        specs: [
          { label: 'Isıl Geçirgenlik Katsayısı', value: '2,19 – 3,19 W/m²K' },
          { label: 'Max Kanat Ağırlığı / Ölçü', value: '130 kg · 1500×1800 mm' },
          { label: 'Mulyon Genişlik / Yükseklik', value: '50 mm × 80–200 mm' },
          { label: 'Transom Yükseklik / Et Kal.', value: '5–125 mm · 1,6–2,2 mm' },
          { label: 'Mulyon Et / Gaga Mesafesi', value: '1,8–5,0 mm · 21 mm' },
          { label: 'Cam Kalınlığı & Yöntem', value: '8–40 mm · EPDM Fitil / Silikon' },
        ],
        features: [
          'Kapaklı, yarı kapaklı ve silikon cephe tiplerine tek altyapıda çözüm',
          'Yalıtımlı ve yalıtımsız iki farklı kanat profili ve çeşitli cephe kapakları',
          'İç-dış çift renk, tüm RAL, ahşap desen transfer ve eloksal seçenekleri',
        ],
      },
      {
        id: 'cwa-50-ep',
        code: 'CWA 50 EP',
        name: 'CWA 50 EP Cephe Sistemi',
        badge: 'Ekonomik Seri',
        accentLabel: 'Minimum Fire',
        categoryKey: 'kapakli',
        categoryLabel: 'Kapaklı & Silikon',
        summary: 'Yatay ve düşeyde aynı taşıyıcı profil ile minimum fire ve hızlı imalat.',
        description:
          'Yatay ve düşey akslarda ortak taşıyıcı profil kesiti kullanarak kesim ve montaj firesini minimuma indiren ekonomik giydirme cephe çözümü.',
        imageUrl: '/images/products/cwa-50-ep.jpg',
        imageAlt: 'BROMO CWA 50 EP Cephe Sistemi',
        keyMetric: '50×60–120 mm',
        specs: [
          { label: 'Isıl Geçirgenlik Katsayısı', value: '2,39 – 3,29 W/m²K' },
          { label: 'Max Kanat Ağırlığı / Ölçü', value: '130 kg · 1500×1800 mm' },
          { label: 'Yatay/Düşey Profil', value: '50 mm × 60–120 mm' },
          { label: 'Mulyon Et / Gaga Mesafesi', value: '1,8–5,0 mm · 15,7 mm' },
          { label: 'Cam Kalınlığı', value: '8 mm & 40 mm' },
          { label: 'Camlama & Yüzey', value: 'EPDM Fitil (+Silikon) · Çift Renk/RAL' },
        ],
        features: [
          'Yatay ve düşeyde ortak taşıyıcı profil ile minimum fireli hızlı imalat',
          'Kapaklı, yarı kapaklı ve silikon 2S, 4S, 4S-U camlama desteği',
          'Amanos doğrama sistemleriyle doğrudan entegrasyon olanağı',
        ],
      },
      {
        id: 'cwa-50-hv',
        code: 'CWA 50 HV',
        name: 'CWA 50 HV Gizli Kanat Cephe',
        badge: 'Gizli Kanat',
        accentLabel: 'Yarım Mulyon',
        categoryKey: 'gizli',
        categoryLabel: 'Gizli Kanat & Kasetli',
        summary: 'Yalıtımlı gizli iç açılım kanat ve ekonomik yarım mulyonlu ince çerçeve görünümü.',
        description:
          'Dışarıdan bakıldığında sabit cam modülleriyle tamamen aynı çizgiyi koruyan yalıtımlı gizli iç açılım kanat ve ekonomik yarım mulyon profiliyle ince cephe çerçevesi sunar.',
        imageUrl: '/images/products/cwa-50-hv.jpg',
        imageAlt: 'BROMO CWA 50 HV Gizli Kanat Cephe Sistemi',
        keyMetric: 'Max 120 kg Kanat',
        specs: [
          { label: 'Isıl Geçirgenlik Katsayısı', value: '2,19 – 3,19 W/m²K' },
          { label: 'Max Kanat Ağırlığı / Ölçü', value: '120 kg · 1500×1800 mm' },
          { label: 'Yatay/Düşey Profil', value: '50 mm × 60–120 mm' },
          { label: 'Mulyon Et / Gaga Mesafesi', value: '1,8–5,0 mm · 15,7 mm' },
          { label: 'Cam Kalınlığı', value: '8 mm & 40 mm' },
          { label: 'Camlama Yöntemi', value: 'EPDM Fitil / Silikon' },
        ],
        features: [
          'Yalıtımlı iç açılım (gizli kanat) için özel tasarlanmış kanat ve gizli kasa',
          'Yarım mulyon tasarımıyla daha ekonomik ve ultra ince çerçeve görünümü',
          'Yatay-düşey ortak profil kullanımıyla düşük fireli üretim',
        ],
      },
      {
        id: 'cwa-50-sg',
        code: 'CWA 50 SG',
        name: 'CWA 50 SG Kasetli Silikon Cephe',
        badge: 'Strüktürel Silikon',
        accentLabel: 'EPDM Fitil Derzli',
        categoryKey: 'gizli',
        categoryLabel: 'Gizli Kanat & Kasetli',
        summary: 'EPDM fitil derzli kasetli strüktürel silikon giydirme cephe, 80–200 mm mulyon.',
        description:
          'Dış cephede alüminyum profil görünümünü tamamen gizleyen, EPDM fitil derzli kasetli sistem strüktürel silikon giydirme cephe çözümüdür.',
        imageUrl: '/images/products/cwa-50-sg.jpg',
        imageAlt: 'BROMO CWA 50 SG Kasetli Silikon Cephe',
        keyMetric: 'Max 130 kg Kanat',
        specs: [
          { label: 'Isıl Geçirgenlik Katsayısı', value: '2,19 – 3,19 W/m²K' },
          { label: 'Max Kanat Ağırlığı / Ölçü', value: '130 kg · 1500×1800 mm' },
          { label: 'Mulyon Genişlik / Yükseklik', value: '50 mm × 80–200 mm' },
          { label: 'Transom Yüksekliği', value: '5 mm – 125 mm' },
          { label: 'Mulyon Gaga Mesafesi', value: '21 mm' },
          { label: 'Cam & Fitil', value: '8–40 mm · EPDM Fitil Derzli Kaset' },
        ],
        features: [
          'EPDM fitil derzli kasetli sistem ile kesintisiz cam cephe görünümü',
          'Amanos pencere ve açılır kanat sistemleriyle sorunsuz entegrasyon',
          'İç-dış çift renk elektrostatik toz boya ve eloksal opsiyonları',
        ],
      },
      {
        id: 'cwa-50-st',
        code: 'CWA 50 ST',
        name: 'CWA 50 ST Çelik Taşıyıcılı Cephe',
        badge: 'Çelik Taşıyıcılı',
        accentLabel: 'Büyük Açıklıklar',
        categoryKey: 'tasiyicili',
        categoryLabel: 'Özel Taşıyıcılı',
        summary: 'Büyük ölçekli yüksek katlı ve geniş açıklıklı cepheler için çelik taşıyıcılı sistem.',
        description:
          'Yüksek rüzgar yüklerinin ve çok yüksek katlı galeri boşluklarının oluştuğu büyük ölçekli yapılarda çelik taşıyıcı konstrüksiyon üzerine uygulanan giydirme cephe sistemidir.',
        imageUrl: '/images/products/cwa-50-st.jpg',
        imageAlt: 'BROMO CWA 50 ST Çelik Taşıyıcılı Cephe',
        keyMetric: 'Çelik Konstrüksiyon',
        specs: [
          { label: 'Isıl Geçirgenlik Katsayısı', value: '2,19 – 3,19 W/m²K' },
          { label: 'Max Kanat Ağırlığı / Ölçü', value: '130 kg · 1500×1800 mm' },
          { label: 'Mulyon / Transom Genişlik', value: '50 mm × 5 mm Adaptör' },
          { label: 'Et Kalınlığı / Gaga', value: '1,8 mm · 15,7 mm' },
          { label: 'Cam Kalınlığı', value: '8 mm & 40 mm' },
          { label: 'Camlama Yöntemleri', value: '2S, 4S, 4S-U · EPDM + Silikon' },
        ],
        features: [
          'Çelik taşıyıcı sistem üzerine kapaklı, yarı kapaklı veya silikon montaj',
          'Yalıtımlı ve yalıtımsız kanat seçenekleriyle tam Amanos uyumu',
          'Büyük lobi, terminal ve kongre cephelerinde yüksek statik güvenlik',
        ],
      },
      {
        id: 'cwa-50-tm',
        code: 'CWA 50 TM',
        name: 'CWA 50 TM Ahşap Taşıyıcılı Cephe',
        badge: 'Ahşap Taşıyıcılı',
        accentLabel: 'Hibrit Mimari',
        categoryKey: 'tasiyicili',
        categoryLabel: 'Özel Taşıyıcılı',
        summary: 'İç mekanda sıcak ahşap taşıyıcı görünümü ve dışta alüminyum koruma bir arada.',
        description:
          'İç mekanda lamine ahşap taşıyıcı profillerle estetik ve sıcak bir mimari etki yaratırken dış cephede alüminyum giydirme cephe dayanıklılığı sunan hibrit cephe sistemidir.',
        imageUrl: '/images/products/cwa-50-tm.jpg',
        imageAlt: 'BROMO CWA 50 TM Ahşap Taşıyıcılı Cephe',
        keyMetric: 'Hibrit Ahşap-Alu',
        specs: [
          { label: 'Isıl Geçirgenlik Katsayısı', value: '2,19 – 3,19 W/m²K' },
          { label: 'Max Kanat Ağırlığı / Ölçü', value: '130 kg · 1500×1800 mm' },
          { label: 'Mulyon / Transom Genişlik', value: '50 mm' },
          { label: 'Et Kalınlığı / Gaga', value: '1,8 mm · 15,7 mm' },
          { label: 'Cam Kalınlığı', value: '8 mm & 40 mm' },
          { label: 'Camlama & Kapak', value: '2S, 4S, 4S-U · EPDM + Silikon' },
        ],
        features: [
          'İç mekanda doğal ahşap taşıyıcılarla sıcak ve prestijli atmosfer',
          'Dış ortamda alüminyum kapak profilleriyle sıfır bakım ve hava sızdırmazlığı',
          'Kapaklı, yarı kapaklı ve silikon cephe detaylarıyla uyumlu',
        ],
      },
    ],
  },
  {
    id: 'hekla',
    name: 'HEKLA SERİSİ',
    shortTag: 'Kapı & Pencere',
    categoryLabel: 'ALÜMİNYUM KAPI & PENCERE SİSTEMLERİ',
    summary: 'Eurogrove kanal yapılı yalıtımlı & yalıtımsız doğrama',
    description:
      'Hekla serisi pencere ve kapı sistemleri, tamamı Eurogrove kanal yapısına göre tasarlanmış 6 farklı ürün modelinden oluşur. İşlevsellik, estetik, 34 mm’ye kadar polyamid ısı bariyeri ve 1,67 W/m²K ısıl yalıtım değeriyle konut ve ticari yapılarda üstün performans sunar.',
    href: '/sistemler/hekla',
    imageUrl: '/images/systems/hekla-hero.jpg',
    imageAlt: 'Hekla Serisi Alüminyum Kapı ve Pencere Sistemleri',
    specs: {
      uf: '16 – 34 mm Polyamid Bariyer',
      uw: '1,67 – 2,22 W/m²K',
      glazing: '4 – 42 mm',
      waterTightness: 'EPDM Orta & Kasa Conta',
      airPermeability: 'Eurogrove Kanal Yapısı',
      windLoad: '100 – 150 kg Kanat (1600×2400 mm)',
    },
    highlights: [
      '6 model seçeneği: yalıtımsız WA 45, WA 55 ve ısı bariyerli WAT 55, WAT 63, WAT 73, WAT 73+',
      'Tek/çift açılım, vasistas açılım, pivot, iç/dış açılım ve köşe dönüşlü doğrama opsiyonları',
      'İç-dış çift renk uygulama, tüm RAL renkleri, ahşap transfer ve eloksal kaplama',
    ],
    models: [
      {
        id: 'wa-45',
        code: 'WA 45',
        name: 'WA 45 Kapı Pencere Sistemi',
        badge: 'Isı Yalıtımsız',
        accentLabel: '45 mm Kasa',
        categoryKey: 'yalitimsiz',
        categoryLabel: 'Isı Yalıtımsız',
        summary: '45 mm kasa derinliği, 100 kg kanat kapasitesi, 4–24 mm cam ve pivot açılım.',
        description:
          'İç açılım tek/çift açılım, vasistas, pivot ve köşe dönüşlü doğrama imkanı sunan ekonomik ve ince profilli 45 mm ısı yalıtımsız alüminyum kapı-pencere sistemidir.',
        imageUrl: '/images/products/wa-45.jpg',
        imageAlt: 'HEKLA WA 45 Kapı Pencere Sistemi',
        keyMetric: 'Max 100 kg',
        specs: [
          { label: 'Kasa / Kanat Derinliği', value: '45 mm / 54–61 mm' },
          { label: 'Max Kanat Ağırlığı', value: '100 kg' },
          { label: 'Kanat Ölçüleri (Max)', value: '1600 mm × 2400 mm' },
          { label: 'Kasa / Kanat Yüksekliği', value: '48,8–73,2 mm / 66,2–111,4 mm' },
          { label: 'Profil Et Kalınlığı', value: '1,4 mm & 1,6 mm' },
          { label: 'Cam Kalınlığı', value: '4 mm & 24 mm (EPDM Fitil)' },
        ],
        features: [
          'Tek/çift açılım, vasistas ve pivot pencere-kapı açılım opsiyonları',
          'Köşe dönüşlü doğrama ve 400×400 mm minimum kanat ölçüsü esnekliği',
          'Tüm RAL renklerinde elektrostatik toz boya ve eloksal yüzey',
        ],
      },
      {
        id: 'wa-55',
        code: 'WA 55',
        name: 'WA 55 Kapı Pencere Sistemi',
        badge: 'Isı Yalıtımsız',
        accentLabel: '55 mm Kasa',
        categoryKey: 'yalitimsiz',
        categoryLabel: 'Isı Yalıtımsız',
        summary: '55 mm kasa derinliği, 120 kg kanat, iç/dış açılım ve 4–32 mm cam desteği.',
        description:
          'Çeşitli et kalınlıklarında iç ve dış açılım kapı-pencere seçenekleri sunan, 32 mm cam kalınlığı ve 120 kg kanat kapasitesine sahip 55 mm alüminyum doğrama sistemidir.',
        imageUrl: '/images/products/wa-55.jpg',
        imageAlt: 'HEKLA WA 55 Kapı Pencere Sistemi',
        keyMetric: 'Max 120 kg',
        specs: [
          { label: 'Kasa / Kanat Derinliği', value: '55 mm / 64,5 mm' },
          { label: 'Polyamid Isı Bariyeri', value: 'Yok' },
          { label: 'Max Kanat Ağırlığı', value: '120 kg (1600×2400 mm)' },
          { label: 'Kasa / Kanat Yüksekliği', value: '61 mm / 77,7–100 mm' },
          { label: 'Profil Et Kalınlığı', value: '1,4 mm – 1,8 mm' },
          { label: 'Cam Kalınlığı', value: '4 mm & 32 mm (EPDM Fitil)' },
        ],
        features: [
          'İç açılım ve dış açılım kapı-pencere seçeneği',
          'Tek/çift açılım, vasistas, pivot ve köşe dönüşlü doğrama',
          'Ahşap desenli toz boya, tüm RAL ve eloksal yüzey işlemleri',
        ],
      },
      {
        id: 'wat-55',
        code: 'WAT 55',
        name: 'WAT 55 Isı Yalıtımlı Doğrama',
        badge: 'Isı Yalıtımlı',
        accentLabel: '16 mm Bariyer · 2,22 W/m²K',
        categoryKey: 'yalitimli',
        categoryLabel: 'Isı Yalıtımlı',
        summary: '16 mm polyamid ısı bariyeri, 2,22 W/m²K, 120 kg kanat ve sürme entegrasyonu.',
        description:
          '16 mm polyamid ısı bariyerli 55 mm kasa yapısıyla konut ve ticari binalar için optimize edilmiş, sabit geçiş kasasıyla sürme sistemlere entegre olabilen termal doğrama sistemidir.',
        imageUrl: '/images/products/wat-55.jpg',
        imageAlt: 'HEKLA WAT 55 Kapı Pencere Sistemi',
        keyMetric: '2,22 W/m²K',
        specs: [
          { label: 'Polyamid Isı Bariyeri', value: '16 mm' },
          { label: 'Isıl Geçirgenlik Katsayısı', value: '2,22 W/m²K' },
          { label: 'Max Kanat Ağırlığı', value: '120 kg (1600×2400 mm)' },
          { label: 'Kasa / Kanat Derinliği', value: '55 mm / 64,5 mm' },
          { label: 'Kasa / Kanat Yüksekliği', value: '50–74 mm / 60–100 mm' },
          { label: 'Sürme Entegrasyonu', value: 'Sabit Geçiş Kasası ile Uyumlu' },
        ],
        features: [
          'Sabit geçiş kasası sayesinde Artos sürme sistemleriyle doğrudan birleşim',
          'İç ve dış açılım kapı-pencere, vasistas, pivot ve köşe dönüşü',
          'İç-dış çift renk, RAL, ahşap transfer ve eloksal seçenekleri',
        ],
      },
      {
        id: 'wat-63',
        code: 'WAT 63',
        name: 'WAT 63 Isı Yalıtımlı Doğrama',
        badge: 'Isı Yalıtımlı',
        accentLabel: '24 mm Bariyer · 2,06 W/m²K',
        categoryKey: 'yalitimli',
        categoryLabel: 'Isı Yalıtımlı',
        summary: '24 mm polyamid ısı bariyeri, 2,06 W/m²K, 150 kg kanat kapasitesi.',
        description:
          '24 mm polyamid ısı bariyeri ve 63 mm kasa derinliği ile yüksek ısı yalıtımı (2,06 W/m²K) ve 150 kg ağır kanat taşıma kapasitesi sunan çok yönlü doğrama sistemidir.',
        imageUrl: '/images/products/wat-63.jpg',
        imageAlt: 'HEKLA WAT 63 Kapı Pencere Sistemi',
        keyMetric: '2,06 W/m²K · 150 kg',
        specs: [
          { label: 'Polyamid Isı Bariyeri', value: '24 mm' },
          { label: 'Isıl Geçirgenlik Katsayısı', value: '2,06 W/m²K' },
          { label: 'Max Kanat Ağırlığı', value: '150 kg (1600×2400 mm)' },
          { label: 'Kasa / Kanat Derinliği', value: '63 mm / 72,5 mm' },
          { label: 'Kasa / Kanat Yüksekliği', value: '50–74 mm / 60–100 mm' },
          { label: 'Min Kanat Ölçüleri', value: '500 mm × 500 mm' },
        ],
        features: [
          '150 kg kanat ağırlığı ve 24 mm polyamid termal bariyer ile üstün performans',
          'Sabit geçiş kasası ile sürme sistemlerle entegre kombinasyonlar',
          'İç-dış çift renk elektrostatik boya, ahşap transfer ve eloksal',
        ],
      },
      {
        id: 'wat-73',
        code: 'WAT 73',
        name: 'WAT 73 Yüksek Yalıtımlı Doğrama',
        badge: 'Yüksek Yalıtım',
        accentLabel: '34 mm Bariyer · 1,99 W/m²K',
        categoryKey: 'yalitimli',
        categoryLabel: 'Isı Yalıtımlı',
        summary: '34 mm polyamid bariyer, 1,99 W/m²K, 12–42 mm cam ve kendinden denizlikli kasa.',
        description:
          '34 mm genişliğinde polyamid ısı bariyeri ve 42 mm’ye kadar üçlü/ısıcam desteğiyle zorlu iklim koşulları için geliştirilen, iç mekandan monte edilebilen kendinden denizlikli doğrama sistemidir.',
        imageUrl: '/images/products/wat-73.jpg',
        imageAlt: 'HEKLA WAT 73 Kapı Pencere Sistemi',
        keyMetric: '1,99 W/m²K',
        specs: [
          { label: 'Polyamid Isı Bariyeri', value: '34 mm' },
          { label: 'Isıl Geçirgenlik Katsayısı', value: '1,99 W/m²K' },
          { label: 'Max Kanat Ağırlığı', value: '150 kg (1600×2400 mm)' },
          { label: 'Kasa / Kanat Derinliği', value: '67 mm / 82,5 mm' },
          { label: 'Profil Et Kalınlığı', value: '1,5 mm – 2,0 mm' },
          { label: 'Cam Kalınlığı', value: '12 mm & 42 mm' },
        ],
        features: [
          'İç mekandan monte edilebilir kendinden denizlikli kasa seçeneği',
          '34 mm polyamid bariyer ve 42 mm cam kalınlığı ile düşük enerji kaybı',
          'Köşe dönüşlü doğrama ve tek/çift/vasistas/pivot açılımlar',
        ],
      },
      {
        id: 'wat-73-plus',
        code: 'WAT 73+',
        name: 'WAT 73+ Ultra Yalıtımlı Doğrama',
        badge: 'Ultra Yalıtım',
        accentLabel: '1,67 W/m²K · 34 mm',
        categoryKey: 'yalitimli',
        categoryLabel: 'Isı Yalıtımlı',
        summary: '1,67 W/m²K sınıf lideri ısıl geçirgenlik, 34 mm bariyer ve EPDM köpük takviyesi.',
        description:
          'Hekla serisinin en yüksek termal izolasyon performansına (1,67 W/m²K) sahip amiral gemisi doğrama sistemidir. 34 mm polyamid bariyer, 82,5 mm kanat derinliği ve 42 mm cam kapasitesi sunar.',
        imageUrl: '/images/products/wat-73-plus.jpg',
        imageAlt: 'HEKLA WAT 73+ Kapı Pencere Sistemi',
        keyMetric: '1,67 W/m²K',
        specs: [
          { label: 'Polyamid Isı Bariyeri', value: '34 mm' },
          { label: 'Isıl Geçirgenlik Katsayısı', value: '1,67 W/m²K' },
          { label: 'Max Kanat Ağırlığı', value: '150 kg (1600×2400 mm)' },
          { label: 'Kasa / Kanat Derinliği', value: '67 mm / 82,5 mm' },
          { label: 'Profil Et Kalınlığı', value: '1,5 mm – 2,0 mm' },
          { label: 'Cam Kalınlığı', value: '12 mm & 42 mm' },
        ],
        features: [
          '1,67 W/m²K üstün ısıl geçirgenlik katsayısı ile pasif/yeşil bina uyumu',
          'İç mekandan monte edilebilir kendinden denizlikli kasa profili',
          'İç-dış çift renk uygulama, RAL toz boya, ahşap desen ve eloksal',
        ],
      },
    ],
  },
  {
    id: 'ida',
    name: 'İDA SERİSİ',
    shortTag: 'Ofis Bölme',
    categoryLabel: 'ALÜMİNYUM İÇ MEKAN BÖLME SİSTEMLERİ',
    summary: 'Modüler ofis bölme & IDA 48 iç kapı sistemleri',
    description:
      'IDA serisi; iç mekanlarda şıklığı, estetik ve konfor ile birleştiren 6 ofis bölme modeli ve 1 iç kapı sistemini içerir. Farklı derinlik ve yüksekliklere sahip profiller, 4 mm – 12 mm cam ile alüminyum, cam, kompozit panel ve ahşap kapı tiplerine tam uyum sağlar.',
    href: '/sistemler/ida',
    imageUrl: '/images/systems/ida-hero.jpg',
    imageAlt: 'İda Serisi Modüler Ofis Bölme Sistemi',
    specs: {
      uf: '30 – 101 mm Kasa Genişliği',
      uw: 'Tek & Çift Cam Ses Yalıtımı',
      glazing: '4 – 12 mm Tek / Çift Cam',
      waterTightness: '45° Köşe Takozu / 90° Bağlantı',
      airPermeability: 'EPDM Fitil & Silikon',
      windLoad: 'Max 1100 × 2500 mm Kanat',
    },
    highlights: [
      '7 modüler iç mekan modeli: IPA 30, IPA 30 M, IPA 45, IPA 80, IPA 100, IPA 101 ve IDA 48 İç Kapı',
      'Alüminyum, cam, kompozit panel ve ahşap kapı yüzeyleriyle tam modüler uyum',
      'Köşe dönüşlü doğrama ve tek/çift kanat açılım seçenekleriyle hızlı şantiye montajı',
    ],
    models: [
      {
        id: 'ipa-30',
        code: 'IPA 30',
        name: 'IPA 30 Ofis Bölme Sistemi',
        badge: 'Minimal Tek Cam',
        accentLabel: '30 mm Genişlik',
        categoryKey: 'bolme',
        categoryLabel: 'Ofis Bölme',
        summary: '30×34 mm sabit kasa, 8–10 mm tek/lamine cam ve 90° vidalı köşe bağlantısı.',
        description:
          'İnce 30 mm profil genişliğiyle çalışma alanlarında maksimum şeffaflık sunan, cam kapı ve panel/ahşap kapılar için ikişer özel kasa profiline sahip modüler bölme sistemidir.',
        imageUrl: '/images/products/ipa-30.jpg',
        imageAlt: 'İDA IPA 30 Ofis Bölme Sistemi',
        keyMetric: '30 mm · 8–10 mm Cam',
        specs: [
          { label: 'Sabit Kasa Genişlik / Yükseklik', value: '30 mm × 34 mm' },
          { label: 'Kanat Profili Genişlik / Yükseklik', value: '40 mm × 22 mm' },
          { label: 'Max Kanat Ölçüleri', value: '1.100 mm × 2.500 mm' },
          { label: 'Profil Et Kalınlığı', value: '1,3 mm – 2,0 mm' },
          { label: 'Cam Kalınlığı', value: '8 mm & 10 mm' },
          { label: 'Camlama Yöntemi', value: 'Kasa: EPDM Fitil · Kanat: Silikon' },
        ],
        features: [
          'Cam kapı ve alüminyum/ahşap kapılar için ikişer özel kasa tasarımı',
          'Köşe dönüşlü doğrama ve 90° vidalı pratik köşe bağlantısı',
          'Tek ve çift kanatlı kapı uygulama imkanı',
        ],
      },
      {
        id: 'ipa-30-m',
        code: 'IPA 30 M',
        name: 'IPA 30 M Orta Kayıtlı Bölme',
        badge: 'Orta Kayıtlı',
        accentLabel: 'Yatay & Düşey Kayıt',
        categoryKey: 'bolme',
        categoryLabel: 'Ofis Bölme',
        summary: '30 mm profil yapısında yatay ve düşey alüminyum orta kayıtlı bölme sistemi.',
        description:
          'IPA 30 sisteminin yatay ve düşey alüminyum orta kayıt profilleriyle güçlendirilmiş versiyonudur; bölmeli cam, kompozit veya endüstriyel loft tarzı ofis duvarları oluşturur.',
        imageUrl: '/images/products/ipa-30-m.jpg',
        imageAlt: 'İDA IPA 30 M Ofis Bölme Sistemi',
        keyMetric: '30×35 mm + Kayıt',
        specs: [
          { label: 'Sabit Kasa Genişlik / Yükseklik', value: '30 mm × 35 mm' },
          { label: 'Orta Kayıt Genişlik / Yükseklik', value: '30 mm × 34 mm' },
          { label: 'Max Kanat Ölçüleri', value: '1.100 mm × 2.500 mm' },
          { label: 'Kanat Profili', value: '40 mm × 22 mm' },
          { label: 'Cam Kalınlığı', value: '8 mm & 10 mm' },
          { label: 'Bağlantı Tipi', value: '90° Vidalı Köşe Bağlantısı' },
        ],
        features: [
          'Yatay ve düşey alüminyum orta kayıt opsiyonları ile geometrik tasarım',
          'Tek ve lamine cam uygulamalarıyla güvenli ofis ayrımı',
          'Tüm RAL renklerinde elektrostatik toz boya ve eloksal seçenekleri',
        ],
      },
      {
        id: 'ipa-45',
        code: 'IPA 45',
        name: 'IPA 45 Ofis Bölme Sistemi',
        badge: '45 mm Bölme',
        accentLabel: '3 Farklı Kapı Kasası',
        categoryKey: 'bolme',
        categoryLabel: 'Ofis Bölme',
        summary: '45×50 mm sabit kasa ve orta kayıt, üç farklı kapı kasası alternatifi.',
        description:
          '45 mm profil genişliği ve 50 mm yüksekliğiyle daha yüksek açıklıklarda mukavemet sağlayan, cam, alüminyum, panel ve ahşap kapılar için üçer farklı kapı kasasına sahip sistemdir.',
        imageUrl: '/images/products/ipa-45.jpg',
        imageAlt: 'İDA IPA 45 Ofis Bölme Sistemi',
        keyMetric: '45×50 mm Profil',
        specs: [
          { label: 'Sabit Kasa Genişlik / Yükseklik', value: '45 mm × 50 mm' },
          { label: 'Orta Kayıt Genişlik / Yükseklik', value: '45 mm × 50 mm' },
          { label: 'Max Kanat Ölçüleri', value: '1.100 mm × 2.500 mm' },
          { label: 'Profil Et Kalınlığı', value: '1,3 mm – 2,0 mm' },
          { label: 'Cam Kalınlığı', value: '8 mm & 10 mm (EPDM / Silikon)' },
          { label: 'Kapı Kasaları', value: '3 Farklı Kapı Kasa Profili' },
        ],
        features: [
          'Cam ve dolu kapılar için özel tasarlanmış üçer farklı kasa alternatifi',
          'Her ölçüye uygulanabilir modüler yapı ve köşe dönüşlü doğrama',
          'Mat, parlak, efekt RAL ve eloksal yüzey işlemleri',
        ],
      },
      {
        id: 'ipa-80',
        code: 'IPA 80',
        name: 'IPA 80 Çift Camlı Bölme Sistemi',
        badge: 'Akustik Çift Cam',
        accentLabel: '80 mm Genişlik',
        categoryKey: 'bolme',
        categoryLabel: 'Ofis Bölme',
        summary: '80 mm profil genişliğinde çift cam uygulaması ile yüksek ses yalıtımlı bölme.',
        description:
          'Toplantı odaları ve yönetici ofisleri için geliştirilen IPA 80; 80 mm genişlikte çift cam yerleşimiyle üstün akustik yalıtım sağlar.',
        imageUrl: '/images/products/ipa-80.jpg',
        imageAlt: 'İDA IPA 80 Ofis Bölme Sistemi',
        keyMetric: '80 mm Çift Cam',
        specs: [
          { label: 'Sabit Kasa Genişlik / Yükseklik', value: '80 mm × 35 mm' },
          { label: 'Orta Kayıt Genişlik / Yükseklik', value: '80 mm × 34 mm' },
          { label: 'Max Kanat Ölçüleri', value: '1.100 mm × 2.500 mm' },
          { label: 'Profil Et Kalınlığı', value: '1,3 mm – 2,0 mm' },
          { label: 'Cam Kalınlığı', value: '6 mm & 8 mm Çift Cam' },
          { label: 'Ses Yalıtımı', value: 'Çift Cam Akustik İzolasyon' },
        ],
        features: [
          'Çift cam uygulaması ile yüksek ses yalıtımı ve jaluzi uyumu',
          'Tek/çift kanat alüminyum, cam, panel ve ahşap kapı entegrasyonu',
          '90° vidalı köşe bağlantısı ve köşe dönüşlü doğrama',
        ],
      },
      {
        id: 'ipa-100',
        code: 'IPA 100',
        name: 'IPA 100 Modüler Ofis Bölme',
        badge: 'Akustik & Panel',
        accentLabel: '100 mm Genişlik',
        categoryKey: 'bolme',
        categoryLabel: 'Ofis Bölme',
        summary: '100×53 mm kasa, cam/kompozit/ahşap yüzeyler, 45° köşe takozlu bağlantı.',
        description:
          'Çift cam ses yalıtımının yanı sıra kompozit panel ve ahşap yüzey panellerini de taşıyabilen 100 mm genişlikteki ağır hizmet ofis bölme sistemidir.',
        imageUrl: '/images/products/ipa-100.jpg',
        imageAlt: 'İDA IPA 100 Ofis Bölme Sistemi',
        keyMetric: '100×53 mm Kasa',
        specs: [
          { label: 'Sabit Kasa Genişlik / Yükseklik', value: '100 mm × 53 mm' },
          { label: 'Orta Kayıt Genişlik / Yükseklik', value: '100 mm × 53 mm' },
          { label: 'Max Kanat Ölçüleri', value: '1.100 mm × 2.500 mm' },
          { label: 'Profil Et Kalınlığı', value: '1,2 mm – 1,5 mm' },
          { label: 'Cam Kalınlığı', value: '4 mm – 8 mm (U Fitil / Silikon)' },
          { label: 'Köşe Bağlantısı', value: 'Köşe Takozu ile 45° Bağlantı' },
        ],
        features: [
          'Cam, kompozit panel ve ahşap duvar yüzeylerinin bir arada kullanımı',
          'Çift cam ile yüksek akustik konfor ve 45° köşe takozlu hassas birleşim',
          'Tek ve çift kanat kapı seçenekleri',
        ],
      },
      {
        id: 'ipa-101',
        code: 'IPA 101',
        name: 'IPA 101 Ofis Bölme Sistemi',
        badge: 'Premium Çift Cam',
        accentLabel: '100×34 mm İnce Kasa',
        categoryKey: 'bolme',
        categoryLabel: 'Ofis Bölme',
        summary: '100 mm genişlik, 34 mm ince kasa yüksekliği, 8–10 mm cam ve 45° L bağlantı.',
        description:
          '100 mm çift cam duvar derinliğini sadece 34 mm kasa görünür yüksekliğiyle birleştiren IPA 101, yüksek tavanlı prestijli ofisler için minimalist çizgi sunar.',
        imageUrl: '/images/products/ipa-101.jpg',
        imageAlt: 'İDA IPA 101 Ofis Bölme Sistemi',
        keyMetric: '100×34 mm · 8–10 mm',
        specs: [
          { label: 'Sabit Kasa Genişlik / Yükseklik', value: '100 mm × 34 mm' },
          { label: 'Kanat Profili Genişlik / Yükseklik', value: '40 mm × 22 mm' },
          { label: 'Max Kanat Ölçüleri', value: '1.100 mm × 2.500 mm' },
          { label: 'Profil Et Kalınlığı', value: '1,2 mm – 2,0 mm' },
          { label: 'Cam Kalınlığı', value: '8 mm – 10 mm' },
          { label: 'Köşe Bağlantısı', value: 'L Bağlantı ile 45° Köşe' },
        ],
        features: [
          '34 mm ince kasa profili ile maksimum cam görüş alanı',
          'Çift cam ses yalıtımı, tek ve lamine cam uygulamaları',
          'L bağlantı elemanıyla 45° kusursuz köşe birleşimi',
        ],
      },
      {
        id: 'ida-48',
        code: 'IDA 48',
        name: 'IDA 48 İç Kapı Sistemi',
        badge: 'İç Kapı Sistemi',
        accentLabel: '60–190 mm Pervaz',
        categoryKey: 'kapi',
        categoryLabel: 'İç Kapı Sistemi',
        summary: '3 farklı kasa profili, 60–190 mm ayarlanabilir duvar pervazı ve 10 mm cam.',
        description:
          'Alüminyum, cam, panel ve ahşap kapı kanatlarını destekleyen IDA 48 İç Kapı Sistemi; pervaz profillerine eklenebilen adaptör sayesinde istenilen her duvar kalınlığına tam oturur.',
        imageUrl: '/images/products/ida-48.jpg',
        imageAlt: 'İDA 48 İç Kapı Sistemi',
        keyMetric: '60–190 mm Pervaz',
        specs: [
          { label: 'Kanat – Duvar Mesafesi', value: '22 mm' },
          { label: 'Kasa Profili Menteşe Mesafesi', value: '44 mm' },
          { label: 'Max Kanat Ölçüleri', value: '1.100 mm × 2.500 mm' },
          { label: 'Pervaz Seçenekleri', value: '60 mm – 190 mm + Duvar Adaptörü' },
          { label: 'Profil Et Kalınlığı', value: '1,3 mm – 1,8 mm' },
          { label: 'Cam Kalınlığı', value: '10 mm (Silikon Camlama)' },
        ],
        features: [
          'Üç farklı kapı kasa profili ve tek/çift kanat iç kapı seçeneği',
          'Adaptörlü pervaz ile farklı kalınlıktaki alçıpan/tuğla duvarlara tam uyum',
          'Köşe takozu ile 45° kasa ve kanat birleşimi',
        ],
      },
    ],
  },
  {
    id: 'logan',
    name: 'LOGAN SERİSİ',
    shortTag: 'Düşey Sürme',
    categoryLabel: 'MOTORLU DÜŞEY SÜRME (GİYOTİN) SİSTEMİ',
    summary: 'Motorlu zincirli & çelik kayışlı giyotin sistemleri',
    description:
      'Alüminyum giyotin sistemleri Logan serisi; otel, restoran, cafe, kış bahçesi ve balkon uygulamalarında aydınlık ve şık mekanlar yaratmak için estetik çözümler sunan motorlu, düşey sürme (giyotin) sistemler içerir. Otomatik motoru panellerin istenilen noktada durdurulmasını sağlar ve mekanik sistem zincir ya da çelik telli düz kayış ile üretilir.',
    href: '/sistemler/logan',
    imageUrl: '/images/systems/logan-hero.jpg',
    imageAlt: 'Logan Serisi Motorlu Düşey Sürme Giyotin Sistemi',
    specs: {
      uf: '96,8 – 127 mm Alt Kasa Derinliği',
      uw: '2, 3, 4 Kanat + 1 İlave',
      glazing: '8 mm Tek Cam & 22–26 mm Isıcam',
      waterTightness: 'Eşiksiz Alt Kasa İmkanı',
      airPermeability: 'Triger Kayış & Zincir Tahrik',
      windLoad: 'Max 4.500 × 4.000 mm',
    },
    highlights: [
      'GSAL 100 (125 kg motor başına taşıma, max 3500×4000 mm, 8/22 mm cam) ve GSA 130 (max 4500×4000 mm, 8/26 mm cam)',
      '3 raylı kasa + 1 ilave kanat seçeneği ve eşiksiz alt kasa tasarımı',
      'Çelik telli triger kayış veya zincirli sessiz tahrik, tüm RAL ve ahşap desen yüzey seçenekleri',
    ],
    models: [
      {
        id: 'gsal-100',
        code: 'GSAL 100',
        name: 'GSAL 100 Motorlu Düşey Sürme Sistemi',
        badge: 'Motorlu Giyotin',
        accentLabel: '125 kg Motor Kapasitesi',
        categoryKey: 'giyotin',
        categoryLabel: 'Motorlu Giyotin',
        summary: '96,8 mm alt kasa, motor başına 125 kg taşıma, max 3.500×4.000 mm ve 8/22 mm cam.',
        description:
          '2, 3 ve 4 kanatlı düşey sürme seçeneklerinin yanı sıra 3 raylı kasa + 1 ilave kanat opsiyonuna sahip GSAL 100; çelik telli triger kayış veya zincir aktarım ile sessiz, yüksek güvenli motorlu giyotin konforu sunar.',
        imageUrl: '/images/products/gsal-100.jpg',
        imageAlt: 'LOGAN GSAL 100 Motorlu Düşey Sürme Sistemi',
        keyMetric: 'Max 3500 × 4000 mm',
        specs: [
          { label: 'Motor Taşıma Kapasitesi', value: 'Her bir motor için 125 kg' },
          { label: 'Max Kanat Ölçüleri', value: 'Max En: 3.500 mm × Max Yükseklik: 4.000 mm' },
          { label: 'Alt Kasa Derinlik / Yükseklik', value: '96,8 mm / 13,9 mm (Eşiksiz)' },
          { label: 'Kanat Profili Derinlik / Yükseklik', value: '26,2 mm / 35 mm' },
          { label: 'Profil Et Kalınlığı', value: 'Min: 1,2 mm – Max: 2,2 mm' },
          { label: 'Cam Kalınlığı & Yöntem', value: '8 mm Tek Cam & 22 mm Isıcam · Silikon' },
        ],
        features: [
          '2, 3 ve 4 kanatlı düşey sürme veya 3 raylı kasa + 1 ilave kanat seçeneği',
          'Zeminle bütünleşen 13,9 mm yüksekliğinde eşiksiz alt kasa imkanı',
          'Çelik telli triger kayış ve zincir tahrik seçenekleri; tüm RAL, ahşap transfer ve eloksal',
        ],
      },
      {
        id: 'gsa-130',
        code: 'GSA 130',
        name: 'GSA 130 Motorlu Düşey Sürme Sistemi',
        badge: 'Geniş Açıklık Giyotin',
        accentLabel: 'Max 4.500 mm En',
        categoryKey: 'giyotin',
        categoryLabel: 'Motorlu Giyotin',
        summary: '127 mm alt kasa, 4.500 × 4.000 mm geniş açıklık, 9,8 mm eşik ve 8 / 26 mm ısıcam.',
        description:
          '4.500 mm’ye varan maksimum en ve 4.000 mm yükseklik değerleriyle büyük teras, otel ve restoran cepheleri için geliştirilen GSA 130; 4 mm’ye ulaşan profil et kalınlığı ve 26 mm ısıcam desteği ile yüksek statik rijitlik sunar.',
        imageUrl: '/images/products/gsa-130.jpg',
        imageAlt: 'LOGAN GSA 130 Motorlu Düşey Sürme Sistemi',
        keyMetric: 'Max 4500 × 4000 mm',
        specs: [
          { label: 'Tahrik & Kapasite', value: '25 kg profil/motor aktarım grubu · Ağır seri' },
          { label: 'Max Kanat Ölçüleri', value: 'Max En: 4.500 mm × Max Yükseklik: 4.000 mm' },
          { label: 'Alt Kasa Derinlik / Yükseklik', value: '127 mm / 9,8 mm (Eşiksiz)' },
          { label: 'Kanat Profili Derinlik / Yükseklik', value: '35 mm / 39,5 mm' },
          { label: 'Profil Et Kalınlığı', value: 'Min: 1,2 mm – Max: 4,0 mm' },
          { label: 'Cam Kalınlığı & Yöntem', value: '8 mm & 26 mm · Silikon Camlama' },
        ],
        features: [
          '4.500 mm tek açıklık genişliği ve sadece 9,8 mm ince eşiksiz alt kasa',
          '2, 3 ve 4 kanatlı açılım ile 3 raylı kasa + 1 ilave kanat opsiyonu',
          'Çelik telli triger kayış/zincir seçenekleri ve tüm RAL / ahşap / eloksal yüzeyler',
        ],
      },
    ],
  },
  {
    id: 'nepal',
    name: 'NEPAL SERİSİ',
    shortTag: 'Katlanır',
    categoryLabel: 'KATLANIR KAPI & PENCERE SİSTEMLERİ',
    summary: 'İç ve dış açılımlı 8 kanada kadar akordeon sistem',
    description:
      'Nepal serisi; özel tasarlanmış profilleri ile içeri ve dışarı toplanabilme olanağı sunan, özel ray, taşıyıcı rulman ve menteşeler ile üstün performans gösteren katlanır kapı-pencere sistemleridir. Yalıtımlı FAT 70 ve yalıtımsız FA 55 modellerinden oluşur.',
    href: '/sistemler/nepal',
    imageUrl: '/images/hero-nepal.jpg',
    imageAlt: 'Nepal Serisi FA 55 ve FAT 70 Katlanır Kapı Pencere Sistemi',
    specs: {
      uf: '16 mm Polyamid Bariyer (FAT 70)',
      uw: '55 mm & 70 mm Profil Derinliği',
      glazing: '4 – 54 mm Cam',
      waterTightness: 'EPDM Fitil & Gömme Eşik',
      airPermeability: 'Toplam 8 Kanat (2+0 .. 7+1)',
      windLoad: '150 kg Kanat (1000 × 3300 mm)',
    },
    highlights: [
      'FA 55 (55 mm derinlik, 4–32 mm cam, 3.000 mm yükseklik) ve FAT 70 (70 mm derinlik, 16 mm ısı bariyeri, 20–54 mm cam, 3.300 mm yükseklik)',
      'Zemin içine gömülerek eşiksiz alt kasa görünümü ve ayarlanabilir toleranslı kasa',
      'İçe ve dışa açılım seçenekleriyle 8 kanada kadar akordeon katlanma özgürlüğü',
    ],
    models: [
      {
        id: 'fa-55',
        code: 'FA 55',
        name: 'FA 55 Katlanır Kapı Pencere Sistemi',
        badge: 'Isı Yalıtımsız',
        accentLabel: '55 mm · 8 Kanat',
        categoryKey: 'katlanir',
        categoryLabel: 'Katlanır Sistem',
        summary: '55 mm profil derinliği, 150 kg kanat, max 1000×3000 mm ve 4–32 mm cam kalınlığı.',
        description:
          'İç ve dış açılım seçenekleriyle toplam 8 kanada kadar uygulanabilen FA 55; zemin içine gömülebilen 24,3 mm eşik profili ve 150 kg kanat taşıma kapasitesiyle kafe, restoran ve iç mekan açıklıklarında tam geçiş sağlar.',
        imageUrl: '/images/products/fa-55.jpg',
        imageAlt: 'NEPAL FA 55 Katlanır Kapı Pencere Sistemi',
        keyMetric: 'Max 150 kg · 3.000 mm',
        specs: [
          { label: 'Kasa / Kanat Derinliği', value: '55 mm / 55 mm' },
          { label: 'Max Kanat Ağırlığı', value: '150 kg' },
          { label: 'Max Kanat Ölçüleri', value: '1.000 mm × 3.000 mm' },
          { label: 'Alt / Üst Kasa Yüksekliği', value: '24,3 mm (Gömülebilir) / 65,5 mm' },
          { label: 'Profil Et Kalınlığı', value: 'Min: 1,6 mm – Max: 2,5 mm' },
          { label: 'Cam Kalınlığı', value: '4 mm & 32 mm (EPDM Fitil)' },
        ],
        features: [
          '2+0’dan 7+1’e kadar 20’den fazla pencere ve kapı akordeon açılım kombinasyonu',
          'Zemin içine gömülerek eşiksiz alt kasa görünümü oluşturan profil',
          'Tüm RAL renkleri, ahşap desenli toz boya ve eloksal seçenekleri',
        ],
      },
      {
        id: 'fat-70',
        code: 'FAT 70',
        name: 'FAT 70 Isı Yalıtımlı Katlanır Sistem',
        badge: 'Isı Yalıtımlı',
        accentLabel: '16 mm Bariyer · 3.300 mm',
        categoryKey: 'katlanir',
        categoryLabel: 'Katlanır Sistem',
        summary: '70 mm derinlik, 16 mm polyamid bariyer, 150 kg kanat ve 20–54 mm cam.',
        description:
          '16 mm polyamid ısı bariyeri ve 70 mm profil derinliğiyle üstün enerji tasarrufu sağlayan FAT 70; ayarlanabilir kasa profilleriyle toleranslı montaj imkanı sunar ve 3.300 mm yüksekliğe kadar 8 kanat katlanabilir.',
        imageUrl: '/images/products/fat-70.jpg',
        imageAlt: 'NEPAL FAT 70 Katlanır Kapı Pencere Sistemi',
        keyMetric: 'Max 150 kg · 3.300 mm',
        specs: [
          { label: 'Polyamid Isı Bariyeri', value: '16 mm' },
          { label: 'Kasa / Kanat Derinliği', value: '70 mm / 70 mm' },
          { label: 'Max Kanat Ağırlığı', value: '150 kg' },
          { label: 'Max Kanat Ölçüleri', value: '1.000 mm × 3.300 mm' },
          { label: 'Profil Et Kalınlığı', value: 'Min: 1,5 mm – Max: 2,5 mm' },
          { label: 'Cam Kalınlığı', value: '20 mm & 54 mm (EPDM Fitil)' },
        ],
        features: [
          'Ayarlanabilir kasa profili ile şantiyede toleranslı ve hızlı montaj',
          '54 mm’ye kadar üçlü ısıcam kombinasyonları ve zemin içi eşiksiz kasa',
          'İç-dış çift renk boyama, tüm RAL, ahşap transfer ve eloksal',
        ],
      },
    ],
  },
  {
    id: 'toros',
    name: 'TOROS SERİSİ',
    shortTag: 'Çit',
    categoryLabel: 'ALÜMİNYUM ÇİT VE KORKULUK SİSTEMLERİ',
    summary: '70’lik & 100’lük dikmeli 19 model modüler çit serisi',
    description:
      'Toros serisi, dayanıklılığı estetik ve zarafet ile birleştiren 19 farklı tasarıma sahip özel çit ve korkuluk sistemleridir. 70 mm ve 100 mm dikme profilleri, L / T / açılı / 4’lü bölme aparatları ve LED aydınlatma entegrasyonu ile bahçe, havuz ve teras çevrelerinde uzun ömürlü çözümler sunar.',
    href: '/sistemler/toros',
    imageUrl: '/images/systems/toros-hero.jpg',
    imageAlt: 'Toros Serisi Alüminyum Çit ve Korkuluk Sistemleri',
    specs: {
      uf: '70 mm & 100 mm Dikme Profili',
      uw: '1.200 – 1.800 mm Dikme Aralığı',
      glazing: 'Maks. 1.800 mm Çit Yüksekliği',
      waterTightness: 'Korozyon Dirençli Alaşım',
      airPermeability: 'L, T, Açılı & 4’lü Bölme',
      windLoad: 'LED Aydınlatma Uyumlu',
    },
    highlights: [
      '19 farklı tasarım: ALPHA, AXIS, ETA T1/T2, LINE, ROUND, TITAN, WALL GAMMA T1/T2, WALL T1–T5, ZETA T1–T5',
      'L tipi, açılı, T tipi ve 4’lü bölme birleşim aksesuarlarıyla her arazi geometrisine uyum',
      'LED aydınlatma kanalı, eloksal ve tüm RAL renklerinde elektrostatik toz boya',
    ],
    models: [
      {
        id: 'alpha',
        code: 'ALPHA',
        name: 'ALPHA Çit Sistemi',
        badge: 'Dikey Tasarım',
        accentLabel: 'Dairesel Hatlı',
        categoryKey: 'dikey',
        categoryLabel: 'Dikey & Modern',
        summary: 'Dairesel dikey çubuklar, 70/100 mm dikme, LED uygulanabilme ve 1.800 mm yükseklik.',
        description:
          'Zarif dairesel hatları ve şık dikey tasarımıyla modern görünümü geleneksel çit estetiğiyle birleştiren, LED aydınlatma entegrasyonuna uygun alüminyum çit sistemidir.',
        imageUrl: '/images/products/alpha.jpg',
        imageAlt: 'TOROS ALPHA Çit Sistemi',
        keyMetric: '70/100 mm · 1800 mm H',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.200 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'Bölme Seçenekleri', value: 'L Tipi · Açılı · T Tipi · 4’lü' },
        ],
        features: ['Dairesel kesitli şık dikey profil görünümü', 'LED aydınlatma ve tüm RAL / eloksal yüzeyler'],
      },
      {
        id: 'axis',
        code: 'AXIS',
        name: 'AXIS Çit Sistemi',
        badge: 'Dikey İnce Hat',
        accentLabel: 'Klasik Ötesi',
        categoryKey: 'dikey',
        categoryLabel: 'Dikey & Modern',
        summary: 'İnce dikey profillerle estetik görünümü güvenlikle buluşturan modern çit.',
        description:
          'Klasik tasarımlardan uzaklaşarak farklılık arayan mekanların güvenlik ihtiyaçlarını ince hatlı dikey profilleriyle karşılayan çit sistemidir.',
        imageUrl: '/images/products/axis.jpg',
        imageAlt: 'TOROS AXIS Çit Sistemi',
        keyMetric: '70/100 mm · 1200 mm Ara',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.200 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['Yüksek mukavemetli ince dikey çubuk dizilimi', 'Her açıya uyumlu modüler köşe bağlantıları'],
      },
      {
        id: 'line',
        code: 'LINE',
        name: 'LINE Çit Sistemi',
        badge: 'Minimal Dikey',
        accentLabel: 'Şehir & Doğa Uyumu',
        categoryKey: 'dikey',
        categoryLabel: 'Dikey & Modern',
        summary: 'Dikey çizgilerle tasarlanmış minimalist yapı, 70/100 mm dikme ve LED desteği.',
        description:
          'Yüksek kaliteli alüminyumdan üretilen LINE Çit Sistemi, modern şehir mimarisinden doğal peyzaja kadar geniş kullanım alanı sunan ferah bir sınırlama çözümüdür.',
        imageUrl: '/images/products/line.jpg',
        imageAlt: 'TOROS LINE Çit Sistemi',
        keyMetric: '70/100 mm · 1800 mm H',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.200 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['Minimalist dikey çizgisel ritim', 'Bakım gerektirmeyen korozyon dirençli yapı'],
      },
      {
        id: 'round',
        code: 'ROUND',
        name: 'ROUND Çit Sistemi',
        badge: 'Geçirgen Dikey',
        accentLabel: 'Yuvarlak Kesit',
        categoryKey: 'dikey',
        categoryLabel: 'Dikey & Modern',
        summary: 'İnce yuvarlak dikey profillerle şık ve geçirgen görünüm, korozyona tam direnç.',
        description:
          'Görsellik ve güvenliği bir araya getiren ince dikey dairesel profilleriyle bina ve bahçe koşullarına göre özelleştirilebilen uzun ömürlü çit sistemidir.',
        imageUrl: '/images/products/round.jpg',
        imageAlt: 'TOROS ROUND Çit Sistemi',
        keyMetric: '70/100 mm · 1200 mm Ara',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.200 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['Geçirgen mimari tasarım', 'LED aydınlatma ve tüm RAL renk seçenekleri'],
      },
      {
        id: 'titan',
        code: 'TITAN',
        name: 'TITAN Çit Sistemi',
        badge: 'Hibrit Dikey',
        accentLabel: 'Alpha + Round',
        categoryKey: 'dikey',
        categoryLabel: 'Dikey & Modern',
        summary: 'Alpha ve Round profil estetiğini birleştiren yüksek güvenlikli dikey çit.',
        description:
          'Alpha Fence ve Round Fence geometrilerini tek sistemde birleştiren Titan Çit Sistemi, geleneksel görkemi modern alüminyum işçiliğiyle sunar.',
        imageUrl: '/images/products/titan.jpg',
        imageAlt: 'TOROS TITAN Çit Sistemi',
        keyMetric: '70/100 mm · 1800 mm H',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.200 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['Alpha ve Round elemanlarının hibrit kombinasyonu', 'Yüksek güvenlik ve LED entegrasyonu'],
      },
      {
        id: 'eta-t1',
        code: 'ETA T1',
        name: 'ETA T1 Çit Sistemi',
        badge: 'Yatay İnce Çizgi',
        accentLabel: '1.800 mm Dikme Ara',
        categoryKey: 'dikey',
        categoryLabel: 'Dikey & Modern',
        summary: 'İnce yatay çizgileriyle doğayla bütünleşen 1.800 mm açıklıklı çit sistemi.',
        description:
          'Doğal çevreyle kusursuz bütünlük oluşturan ince alüminyum çizgileriyle yaşam alanlarına ferahlık katan modüler çit çözümüdür.',
        imageUrl: '/images/products/eta-t1.jpg',
        imageAlt: 'TOROS ETA T1 Çit Sistemi',
        keyMetric: '1800 mm Açıklık',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['1.800 mm geniş dikme aralığı', 'Doğa dostu ince yatay kesitler'],
      },
      {
        id: 'eta-t2',
        code: 'ETA T2',
        name: 'ETA T2 Çit Sistemi',
        badge: 'Modüler Yatay',
        accentLabel: '1.800 mm Açıklık',
        categoryKey: 'dikey',
        categoryLabel: 'Dikey & Modern',
        summary: 'Zarif çizgileri ve modüler bağlantılarıyla her mimari konseptle uyumlu çit.',
        description:
          'Güvenlik ve stili dengeleyen ETA T2; modüler köşe ve ara bağlantı elemanlarıyla her türlü bahçe duvarına veya zemine kolayca entegre edilir.',
        imageUrl: '/images/products/eta-t2.jpg',
        imageAlt: 'TOROS ETA T2 Çit Sistemi',
        keyMetric: '1800 mm Açıklık',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['Hızlı modüler kurulum ve LED desteği', 'Tüm RAL renkleri ve eloksal seçenekleri'],
      },
      {
        id: 'wall-gamma-t1',
        code: 'WALL GAMMA T1',
        name: 'WALL GAMMA T1 Louver Çit',
        badge: 'Yarı Geçirgen Louver',
        accentLabel: 'Değişken Lamel',
        categoryKey: 'wall',
        categoryLabel: 'Wall & Louver',
        summary: 'Yatay louver profilleriyle yarı geçirgen mahremiyet ve özelleştirilebilir lamel aralığı.',
        description:
          'Lameller arasındaki değişken mesafe seçeneği sayesinde hem hava sirkülasyonu hem görsel mahremiyet sunan şık louver çit sistemidir.',
        imageUrl: '/images/products/wall-gamma-t1.jpg',
        imageAlt: 'TOROS WALL GAMMA T1 Çit Sistemi',
        keyMetric: 'Yarı Geçirgen Louver',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['Değişken aralıklı yatay louver lamel dizilimi', 'Hareketli veya sabit yarı geçirgen panel'],
      },
      {
        id: 'wall-gamma-t2',
        code: 'WALL GAMMA T2',
        name: 'WALL GAMMA T2 Louver Çit',
        badge: 'Yarı Geçirgen Louver',
        accentLabel: '1.800 mm Açıklık',
        categoryKey: 'wall',
        categoryLabel: 'Wall & Louver',
        summary: 'Yatay yerleştirilmiş özelleştirilebilir paneller ile modern louver koruma.',
        description:
          'Değişken panel açıklıklarıyla dış etkenlere ve rüzgara karşı kontrollü geçirgenlik sağlayan modern yatay louver çit modelidir.',
        imageUrl: '/images/products/wall-gamma-t2.jpg',
        imageAlt: 'TOROS WALL GAMMA T2 Çit Sistemi',
        keyMetric: '1800 mm Açıklık',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['Hava akışını kesmeden mahremiyet sağlayan geometri', 'LED entegrasyonu'],
      },
      {
        id: 'wall-t1',
        code: 'WALL T1',
        name: 'WALL T1 Tam Mahremiyet Çiti',
        badge: 'Tam Mahremiyet',
        accentLabel: 'Düz & Kesintisiz',
        categoryKey: 'wall',
        categoryLabel: 'Wall & Louver',
        summary: 'Tam mahremiyet sağlayan düz kesintisiz yatay paneller, 1.800 mm yükseklik.',
        description:
          'Gizli ve korunaklı bahçe/teras alanları oluşturmak isteyenler için kesintisiz yatay alüminyum yüzeyler sunan tam kapalı çit modelidir.',
        imageUrl: '/images/products/wall-t1.jpg',
        imageAlt: 'TOROS WALL T1 Çit Sistemi',
        keyMetric: 'Tam Mahremiyet',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['Tam görünüm perdesi ile %100 mahremiyet', 'Modern kesintisiz yüzey estetiği'],
      },
      {
        id: 'wall-t2',
        code: 'WALL T2',
        name: 'WALL T2 Minimal Yatay Çit',
        badge: 'Tam Mahremiyet',
        accentLabel: 'Geniş Panel',
        categoryKey: 'wall',
        categoryLabel: 'Wall & Louver',
        summary: 'Geniş yüzeyli yüksek panel yapısı ve minimal yatay derz çizgileri.',
        description:
          'Minimal yatay çizgileriyle maksimum gizlilik sağlarken güçlü bir mimari duvar etkisi yaratan alüminyum panel çit sistemidir.',
        imageUrl: '/images/products/wall-t2.jpg',
        imageAlt: 'TOROS WALL T2 Çit Sistemi',
        keyMetric: 'Geniş Panel · 1800 mm',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['Geniş yatay panel modülleri', 'Rüzgar ve dış etkenlere karşı yüksek bariyer'],
      },
      {
        id: 'wall-t3',
        code: 'WALL T3',
        name: 'WALL T3 Cam Detaylı Çit',
        badge: 'Cam Detaylı',
        accentLabel: 'Şeffaf Şerit',
        categoryKey: 'wall',
        categoryLabel: 'Wall & Louver',
        summary: 'Düz yatay paneller arasında entegre şeffaf cam şeridi bulunan yüksek güvenlikli çit.',
        description:
          'Yatay panel profillerinin sadeliğini entegre cam detayıyla buluşturan WALL T3, tam güvenlik sağlarken mekânlara kontrollü görüş açısı ekler.',
        imageUrl: '/images/products/wall-t3.jpg',
        imageAlt: 'TOROS WALL T3 Çit Sistemi',
        keyMetric: 'Panel + Cam Detay',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['Yatay panel arasında mimari cam görüş şeridi', 'Paslanmaz yüksek güvenlikli konstrüksiyon'],
      },
      {
        id: 'wall-t4',
        code: 'WALL T4',
        name: 'WALL T4 Korozyon Dirençli Çit',
        badge: 'Yüksek Güvenlik',
        accentLabel: 'Sahil Uyumu',
        categoryKey: 'wall',
        categoryLabel: 'Wall & Louver',
        summary: 'Korozyona ve zorlu dış hava koşullarına karşı yüksek dayanımlı güvenlik çiti.',
        description:
          'Paslanmaz ve korozyona dirençli alüminyum alaşımı sayesinde sahil ve yüksek nemli bölgelerde uzun yıllar ilk günkü görünümünü korur.',
        imageUrl: '/images/products/wall-t4.jpg',
        imageAlt: 'TOROS WALL T4 Çit Sistemi',
        keyMetric: '70/100 mm · 1800 mm',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['Üstün sahil/nem korozyon direnci', 'Geniş RAL renk yelpazesi'],
      },
      {
        id: 'wall-t5',
        code: 'WALL T5',
        name: 'WALL T5 Cam & Panel Çit',
        badge: 'Cam & Panel',
        accentLabel: 'Ferah Görüş',
        categoryKey: 'wall',
        categoryLabel: 'Wall & Louver',
        summary: 'Zarif yatay paneller ve geniş cam detaylarıyla ferah sınır çözümü.',
        description:
          'Yüksek güvenlik gereksinimini zarif yatay panel profilleri ve ferah cam şeritleriyle birleştiren prestijli çevre çiti.',
        imageUrl: '/images/products/wall-t5.jpg',
        imageAlt: 'TOROS WALL T5 Çit Sistemi',
        keyMetric: 'Cam + Yatay Panel',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm / 100 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'LED & Bölme', value: 'L, T, Açılı, 4’lü · LED Uyumlu' },
        ],
        features: ['Ferah ve şeffaf üst görünüm', 'Modüler köşe ve T bağlantıları'],
      },
      {
        id: 'zeta-t1',
        code: 'ZETA T1',
        name: 'ZETA T1 Çit Sistemi',
        badge: 'Zeta Geometrik',
        accentLabel: '70 mm Dikme',
        categoryKey: 'zeta',
        categoryLabel: 'Zeta Serisi',
        summary: '70 mm ince dikme, 1.800 mm açıklık, gizli ve korunaklı alanlar için özgün tasarım.',
        description:
          'Estetiği güvenlik gereksinimleriyle buluşturan ZETA T1, 70 mm dikme profilleri üzerinde dış etkenlere tam koruma sağlar.',
        imageUrl: '/images/products/zeta-t1.jpg',
        imageAlt: 'TOROS ZETA T1 Çit Sistemi',
        keyMetric: '70 mm · 1800 mm Ara',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'Bölme & LED', value: 'L, T, Açılı Bölme · LED Uyumlu' },
        ],
        features: ['70 mm kompakt dikme kesiti', 'Gizli bahçe ve teras mahremiyeti'],
      },
      {
        id: 'zeta-t2',
        code: 'ZETA T2',
        name: 'ZETA T2 Çit Sistemi',
        badge: 'Zeta Geometrik',
        accentLabel: 'Havuz & Teras',
        categoryKey: 'zeta',
        categoryLabel: 'Zeta Serisi',
        summary: 'Gizli bahçeler, havuz başları ve özel teraslar için güçlü alüminyum bariyer.',
        description:
          'Sağlam yapısı ve modern çizgileriyle havuz kenarı ve özel teraslarda güvenliği en üst düzeye taşıyan alüminyum çit sistemidir.',
        imageUrl: '/images/products/zeta-t2.jpg',
        imageAlt: 'TOROS ZETA T2 Çit Sistemi',
        keyMetric: '70 mm · 1800 mm H',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'Bölme & LED', value: 'L, T, Açılı Bölme · LED Uyumlu' },
        ],
        features: ['Havuz başı ve nemli mekanlara uygun eloksal/boya', '1.800 mm geniş modül aralığı'],
      },
      {
        id: 'zeta-t3',
        code: 'ZETA T3',
        name: 'ZETA T3 Dekoratif Yatay Çit',
        badge: 'Zeta Dekoratif',
        accentLabel: 'Kolay Kurulum',
        categoryKey: 'zeta',
        categoryLabel: 'Zeta Serisi',
        summary: 'Dekoratif yatay formu ile estetik değer ve sürdürülebilir uzun ömürlü koruma.',
        description:
          'Kolay kurulan modüler profilleri ve dekoratif yatay formuyla peyzaj projelerinde estetik sınır oluşturan sürdürülebilir çit modelidir.',
        imageUrl: '/images/products/zeta-t3.jpg',
        imageAlt: 'TOROS ZETA T3 Çit Sistemi',
        keyMetric: '70 mm · Sürdürülebilir',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'Bölme & LED', value: 'L, T, Açılı Bölme · LED Uyumlu' },
        ],
        features: ['Dekoratif yatay lamel dokusu', 'Hızlı modüler montaj ve LED desteği'],
      },
      {
        id: 'zeta-t4',
        code: 'ZETA T4',
        name: 'ZETA T4 Oval Yatay Çit',
        badge: 'Oval Simetrik',
        accentLabel: 'Minimalist Çağdaş',
        categoryKey: 'zeta',
        categoryLabel: 'Zeta Serisi',
        summary: 'Oval yatay detaylarla oluşturulan simetrik düzen ve zorlu hava koşullarına direnç.',
        description:
          'Oval yatay lamellerin oluşturduğu simetrik doku ile cephe ve bahçe sınırlarına heykelsi ve zarif bir görünüm kazandırır.',
        imageUrl: '/images/products/zeta-t4.jpg',
        imageAlt: 'TOROS ZETA T4 Çit Sistemi',
        keyMetric: 'Oval Simetrik Profil',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'Bölme & LED', value: 'L, T, Açılı Bölme · LED Uyumlu' },
        ],
        features: ['Oval yatay simetrik lamel profili', 'Zorlu rüzgar ve yağış şartlarına dayanıklı'],
      },
      {
        id: 'zeta-t5',
        code: 'ZETA T5',
        name: 'ZETA T5 Çit Sistemi',
        badge: 'Zeta Koruma',
        accentLabel: '70 mm · 1800 mm',
        categoryKey: 'zeta',
        categoryLabel: 'Zeta Serisi',
        summary: 'Estetik ve mahremiyeti bir arada arayan bahçe ve villa çevreleri için tasarım.',
        description:
          'Yaşam alanlarını dış etkenlerden korurken şık çizgileri ve LED opsiyonuyla gece peyzajına değer katan ZETA T5 sistemidir.',
        imageUrl: '/images/products/zeta-t5.jpg',
        imageAlt: 'TOROS ZETA T5 Çit Sistemi',
        keyMetric: '70 mm · 1800 mm H',
        specs: [
          { label: 'Dikme Genişliği', value: '70 mm' },
          { label: 'Maks. Dikme Aralığı', value: '1.800 mm' },
          { label: 'Maks. Çit Yüksekliği', value: '1.800 mm' },
          { label: 'Bölme & LED', value: 'L, T, Açılı Bölme · LED Uyumlu' },
        ],
        features: ['Korunaklı ve gizli dış yaşam alanları', 'L, T, açılı bölme ve LED uyumu'],
      },
    ],
  },
];

export const OUTDOOR_SYSTEMS: OutdoorSystem[] = [
  {
    id: 'amber',
    name: 'AMBER',
    shortTag: 'Veranda',
    categoryLabel: 'AMBER VERANDA SİSTEMLERİ',
    summary: '4,5 – 6 metre açıklıklı cam, polikarbon ve solar tavanlı veranda.',
    description:
      'AMBER Serisi Veranda Sistemler; ısıcam, lamine ve polikarbon profillerin yanı sıra solar panellerin de kullanıldığı 2 farklı modeliyle estetik ve konforu bir araya getirir. LED kanallı ve standart iki farklı düşey taşıyıcı (mullion) ile düz/oval oluk kapağı seçenekleri sunar.',
    href: '/sistemler/amber',
    imageUrl: '/images/systems/amber-veranda.jpg',
    imageAlt: 'Amber Veranda Sistemi',
    specs: {
      maxSpan: '4,5 m (Amber 156) / 6,0 m (Amber 200)',
      drainage: 'Taşıyıcı Sistemle Bütünleşik Oluk',
      automation: 'Entegre LED Aydınlatma & Solar Uyum',
      windResistance: '8–10 mm Cam / Max 16 mm Polikarbon',
    },
    highlights: [
      'AMBER 156 (60×96 mm mullion, 4,5 m açıklık) ve AMBER 200 (60×125 mm mullion, çelik destekle 6 m açıklık)',
      '100×120 mm ön ve arka dikme kesitleri, 5°–7,5° tavan eğimi ve yatayda sınırsız uygulama',
      'Tek cam, ısıcam, solar cam ve polikarbon tavan seçenekleri ile düz veya oval oluk kapağı',
    ],
    models: [
      {
        id: 'amber-156',
        code: 'AMBER 156',
        name: 'AMBER 156 Veranda Sistem',
        badge: 'Klasik Veranda',
        accentLabel: '4,5 m Açıklık',
        categoryKey: 'veranda',
        categoryLabel: 'Veranda Sistemi',
        summary: '60×96 mm mullion, iki ayak arası 4,5 m açıklık, 5°–7,5° eğim ve lamine/polikarbon tavan.',
        description:
          'Yatayda sınırsız mesafede uygulama olanağı sunan AMBER 156; taşıyıcı sistemle bütünleşik oluk, LED kanallı/standart mullion ve düz/oval oluk kapağı seçenekleriyle konut teraslarına değer katar.',
        imageUrl: '/images/products/amber-156.jpg',
        imageAlt: 'AMBER 156 Veranda Sistem',
        keyMetric: '4,5 m Açıklık',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '60 mm × 96 mm' },
          { label: 'Ön / Arka Dikme', value: '100×120 mm / 100×120 mm' },
          { label: 'İki Ayak Arası Açıklık', value: '4,5 metreye kadar' },
          { label: 'Tavan Eğimi', value: '5° – 7,5°' },
          { label: 'Cam / Polikarbon Kalınlığı', value: '8–10 mm Lamine Cam / Max 16 mm Polikarbon' },
          { label: 'LED Aydınlatma & Yüzey', value: 'Var · Tüm RAL Renklerinde Toz Boya' },
        ],
        features: [
          'Taşıyıcı sistemle bütünleşik yağmur oluğu ve düşük bakım gereksinimi',
          'Düz ve oval olmak üzere iki farklı oluk kapağı tasarımı',
          'LED kanallı ve standart düşey taşıyıcı (mullion) opsiyonları',
        ],
      },
      {
        id: 'amber-200',
        code: 'AMBER 200',
        name: 'AMBER 200 Veranda Sistem',
        badge: 'Geniş Açıklık & Solar',
        accentLabel: '5 m (Çelik Destekle 6 m)',
        categoryKey: 'veranda',
        categoryLabel: 'Veranda Sistemi',
        summary: '60×125 mm güçlü mullion, çelik destekle 6 m açıklık; tek cam, ısıcam ve solar cam uyumlu.',
        description:
          'Güçlendirilmiş 125 mm yüksekliğindeki mullion profili sayesinde iki ayak arası 5 metre (çelik destek ile 6 metre) açıklık geçen AMBER 200; tek cam, ısıcam, solar cam ve polikarbon tavan alternatiflerini destekler.',
        imageUrl: '/images/products/amber-200.jpg',
        imageAlt: 'AMBER 200 Veranda Sistem',
        keyMetric: '5 m – 6 m Açıklık',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '60 mm × 125 mm' },
          { label: 'Ön / Arka Dikme', value: '100×120 mm / 100×120 mm' },
          { label: 'İki Ayak Arası Açıklık', value: '5 m (Çelik Destek ile 6 m)' },
          { label: 'Tavan Eğimi', value: '5° – 7,5°' },
          { label: 'Tavan Seçenekleri', value: 'Tek Cam, Isıcam, Solar Cam, Max 16 mm Polikarbon' },
          { label: 'LED Aydınlatma & Yüzey', value: 'Var · Tüm RAL Renklerinde Toz Boya' },
        ],
        features: [
          'Tek cam, ısıcam, solar cam ve polikarbon tavanlarla çok yönlü kullanım',
          'Çelik takviye opsiyonu ile iki dikme arası 6 metreye kadar kesintisiz manzara',
          'Düz/oval oluk kapağı ve entegre LED aydınlatma kanalları',
        ],
      },
    ],
  },
  {
    id: 'zircon',
    name: 'ZIRCON',
    shortTag: 'Küp Veranda',
    categoryLabel: 'ZIRCON KÜP VERANDA SİSTEMİ',
    summary: 'Kare hatlı, gizli eğimli ve düz çatılı premium küp veranda.',
    description:
      'ZIRCON Küp Veranda, modern ve şık kare hatları ve karakteristik düz çatısı ile ferah ve çağdaş bir dış mekan alanı yaratır. Free standing (bağımsız montaj) opsiyonu ve yatayda sınırsız mesafe uygulamasıyla lamine cam veya ısıcam tavan seçenekleri sunar.',
    href: '/sistemler/zircon',
    imageUrl: '/images/systems/zircon-kup.jpg',
    imageAlt: 'Zircon Küp Veranda Sistemi',
    specs: {
      maxSpan: '6,0 m Derinlik × 6,5 m Ayak Açıklığı',
      drainage: 'Taşıyıcı Şasiye Dahili Gizli Oluk',
      automation: 'LED Kanallı Mullion & 2°–4° Gizli Eğim',
      windResistance: '150×150 mm Dikme · 8–40 mm Cam',
    },
    highlights: [
      'ZIRCON 125 (60×125 mm mullion) ve ZIRCON 160 (73×162,5 mm mullion) ile 240 mm kübik şasi',
      '150 mm şasi profil derinliği, 240 mm şasi yüksekliği ve 150×150 mm ön/arka dikmeler',
      'Takviyesiz 6 m maksimum derinlik, 6,5 m ayak açıklığı ve 8–40 mm lamine/ısıcam desteği',
    ],
    models: [
      {
        id: 'zircon-125',
        code: 'ZIRCON 125',
        name: 'ZIRCON 125 Küp Veranda Sistem',
        badge: 'Küp Veranda',
        accentLabel: '60×125 mm Mullion',
        categoryKey: 'kup',
        categoryLabel: 'Küp Veranda',
        summary: '60×125 mm mullion, 6 m derinlik × 6,5 m açıklık, 2°–4° gizli eğim ve 8–40 mm cam.',
        description:
          'Dışarıdan tam düz kübik bir silüet sunarken kendi şasisi içinde 2°–4° gizli yağmur eğimi barındıran ZIRCON 125; LED kanallı, standart ve geniş açıklık mullion profilleriyle lamine ve ısıcam tavanlara uygundur.',
        imageUrl: '/images/products/zircon-125.jpg',
        imageAlt: 'ZIRCON 125 Küp Veranda Sistem',
        keyMetric: '6 × 6,5 m Açıklık',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '60 mm × 125 mm' },
          { label: 'Şasi Profil Derinlik / Yükseklik', value: '150 mm × 240 mm' },
          { label: 'Ön / Arka Dikme', value: '150×150 mm / 150×150 mm' },
          { label: 'Takviyesiz Max Derinlik × Açıklık', value: '6 m × 6,5 m' },
          { label: 'Gizli Tavan Eğimi & Cam', value: '2°–4° · 8–40 mm Lamine & Isıcam' },
          { label: 'LED & Yüzey İşlem', value: 'Var · Tüm RAL (Mat, Parlak, Efekt)' },
        ],
        features: [
          'Free standing (bağımsız montaj) ve yatayda sınırsız uygulama',
          'Taşıyıcı şasiye dahili gizli oluk ve 2°–4° görünmez su eğimi',
          'LED kanallı, standart ve geniş açıklığa özel 3 farklı mullion opsiyonu',
        ],
      },
      {
        id: 'zircon-160',
        code: 'ZIRCON 160',
        name: 'ZIRCON 160 Küp Veranda Sistem',
        badge: 'Ağır Seri Küp',
        accentLabel: '73×162,5 mm Mullion',
        categoryKey: 'kup',
        categoryLabel: 'Küp Veranda',
        summary: '73×162,5 mm güçlendirilmiş mullion, 6×6,5 m takviyesiz açıklık ve 8–40 mm ısıcam.',
        description:
          'Yüksek kar ve rüzgar yüklerinin bulunduğu coğrafyalar ile ağır 40 mm üçlü ısıcam tavanlar için tasarlanmış 73×162,5 mm ağır seri mullionlu ZIRCON 160 Küp Veranda sistemidir.',
        imageUrl: '/images/products/zircon-160.jpg',
        imageAlt: 'ZIRCON 160 Küp Veranda Sistem',
        keyMetric: '73×162,5 mm · 6×6,5 m',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '73 mm × 162,5 mm' },
          { label: 'Şasi Profil Derinlik / Yükseklik', value: '150 mm × 240 mm' },
          { label: 'Ön / Arka Dikme', value: '150×150 mm / 150×150 mm' },
          { label: 'Takviyesiz Max Derinlik × Açıklık', value: '6 m × 6,5 m' },
          { label: 'Gizli Tavan Eğimi & Cam', value: '2°–4° · 8–40 mm Lamine & Isıcam' },
          { label: 'LED & Yüzey İşlem', value: 'Var · Tüm RAL (Mat, Parlak, Efekt)' },
        ],
        features: [
          '162,5 mm mullion yüksekliğiyle ağır cam ve kar yüklerine karşı ekstra rijitlik',
          'Free standing bağımsız montaj, gizli eğim ve dahili oluk',
          'LED aydınlatma ve tüm RAL mat/parlak/efekt kaplamalar',
        ],
      },
    ],
  },
  {
    id: 'tornado',
    name: 'TORNADO',
    shortTag: 'Bioklimatik Pergola',
    categoryLabel: 'TORNADO BİOKLİMATİK PERGOLA',
    summary: '90° dönen ve arkaya toplanabilen motorlu alüminyum lamel tavan.',
    description:
      'Dış mekanlarınıza modern bir dokunuş katan TORNADO Bioklimatik Pergola, motorlu 300 mm alüminyum lamel tavanı sayesinde ışık ve hava akışını özgürce kontrol etmenize imkân sağlar. Bağımsız montaj (free standing), taşıyıcı şasiye dahili oluk ve entegre LED aydınlatma sunar.',
    href: '/sistemler/tornado',
    imageUrl: '/images/systems/tornado-bioklimatik.jpg',
    imageAlt: 'Tornado Bioklimatik Pergola Sistemi',
    specs: {
      maxSpan: '6,5 m Derinlik × 4,5 m Lamel Uzunluğu',
      drainage: 'Taşıyıcı Şasiye Dahili Oluk',
      automation: 'Motorlu 90° Dönme & Toplanma',
      windResistance: '150×150 mm Dikme · 300 mm Lamel',
    },
    highlights: [
      'TORNADO T (mevcut konumunda 90° dönebilen lamel) ve TORNADO 270 T-O (90° dönme + arkaya toplanma)',
      '300 mm lamel genişliği, 277 mm lamel aks mesafesi, 150×270 mm şasi ve 150×150 mm dikme kesiti',
      'Düşük bakım gereksinimi, LED aydınlatma, tüm RAL toz boya ve eloksal seçenekleri',
    ],
    models: [
      {
        id: 'tornado-t',
        code: 'TORNADO T',
        name: 'TORNADO T Bioklimatik Pergola Sistemi',
        badge: '90° Döner Lamel',
        accentLabel: '300 mm Lamel',
        categoryKey: 'bioklimatik',
        categoryLabel: 'Bioklimatik Pergola',
        summary: 'Mevcut konumunda 90° dönebilen motorlu alüminyum lamel tavan, 6,5 m × 4,5 m açıklık.',
        description:
          'Mevcut konumunda 90° dönebilen 300 mm genişliğinde motorlu alüminyum lamelleriyle doğal ışık ve hava sirkülasyonunu kusursuz kontrol eden free standing bioklimatik pergola sistemidir.',
        imageUrl: '/images/products/tornado-t.jpg',
        imageAlt: 'TORNADO T Bioklimatik Pergola Sistemi',
        keyMetric: '6,5 × 4,5 m Açıklık',
        specs: [
          { label: 'Lamel Genişlik / Aks Mesafesi', value: '300 mm / 277 mm' },
          { label: 'Şasi Profil Derinlik / Yükseklik', value: '150 mm × 270 mm' },
          { label: 'Ön / Arka Dikme', value: '150×150 mm / 150×150 mm' },
          { label: 'Takviyesiz Max Derinlik', value: '6,5 m' },
          { label: 'Takviyesiz Lamel Uzunluğu', value: '4,5 m' },
          { label: 'LED Aydınlatma & Yüzey', value: 'Var · Tüm RAL Toz Boya & Eloksal' },
        ],
        features: [
          'Mevcut konumunda 90° dönen motorlu alüminyum lamel tavan',
          'Taşıyıcı şasiye dahili yağmur oluğu ve düşük bakım gereksinimi',
          'Free standing bağımsız montaj ve entegre LED aydınlatma',
        ],
      },
      {
        id: 'tornado-to',
        code: 'TORNADO 270 T-O',
        name: 'TORNADO 270 T-O Toplanır Pergola',
        badge: 'Dönen & Toplanan',
        accentLabel: 'Tam Açık Gökyüzü',
        categoryKey: 'bioklimatik',
        categoryLabel: 'Bioklimatik Pergola',
        summary: '90° dönme ve arkaya toplanma hareketlerini eş zamanlı yapabilen motorlu bioklimatik pergola.',
        description:
          '300 mm motorlu lamelleriyle hem 90° gölgeleme açısı veren hem de tüm lamelleri arkaya toplayarak gökyüzünü tamamen açık hale getiren üst düzey bioklimatik pergola sistemidir.',
        imageUrl: '/images/products/tornado-to.jpg',
        imageAlt: 'TORNADO 270 T-O Bioklimatik Pergola Sistemi',
        keyMetric: '6,5 × 4,5 m Açıklık',
        specs: [
          { label: 'Lamel Genişlik / Aks Mesafesi', value: '300 mm / 277 mm' },
          { label: 'Şasi Profil Derinlik / Yükseklik', value: '150 mm × 270 mm' },
          { label: 'Ön / Arka Dikme', value: '150×150 mm / 150×150 mm' },
          { label: 'Takviyesiz Max Derinlik', value: '6,5 m' },
          { label: 'Takviyesiz Lamel Uzunluğu', value: '4,5 m' },
          { label: 'LED Aydınlatma & Yüzey', value: 'Var · Tüm RAL Toz Boya & Eloksal' },
        ],
        features: [
          '90° dönme ve arkaya toplanma hareketlerini eş zamanlı gerçekleştiren mekanizma',
          'Taşıyıcı şasiye dahili oluk ve free standing bağımsız kurulum',
          'Entegre LED aydınlatma ve tüm RAL / eloksal yüzey işlemleri',
        ],
      },
    ],
  },
  {
    id: 'lapis',
    name: 'LAPİS',
    shortTag: 'Sürgülü Cam Tavan',
    categoryLabel: 'LAPİS SÜRGÜLÜ CAM TAVAN',
    summary: '2, 3 ve 4 kanatlı uzaktan kumandalı motorlu ısıcam tavan.',
    description:
      'Özgürlüğü, estetiği ve mühendisliği bir araya getiren LAPİS 150, uzaktan kumanda ile açılıp kapanabilen artırılabilir ray sistemi sayesinde dört mevsim dış mekân konforu sunar. Free standing opsiyonu, ısıcam tavanı ve yatayda sınırsız uygulama olanağı ile teras ve kış bahçeleri için geliştirilmiştir.',
    href: '/sistemler/lapis',
    imageUrl: '/images/systems/lapis-150.jpg',
    imageAlt: 'Lapis 150 Sürgülü Cam Tavan Sistemi',
    specs: {
      maxSpan: '4,5 m Derinlik × 4,5 m Ayak Açıklığı',
      drainage: 'Taşıyıcı Sisteme Entegre Oluk',
      automation: '2, 3 ve 4 Kanatlı Motorlu Ray',
      windResistance: '30 mm Isıcam · 5°–18° Eğim',
    },
    highlights: [
      'Artırılabilir ray sistemiyle 2, 3 ve 4 kanatlı motorlu açılır ısıcam (30 mm) tavan uygulaması',
      '73×89 mm mullion profili, 170×125 mm ön dikme, 110×125 mm arka dikme',
      'Maksimum 1.300 mm kanat eni, 2.000 mm kanat boyu ve entegre LED aydınlatma',
    ],
    models: [
      {
        id: 'lapis-150',
        code: 'LAPIS 150',
        name: 'LAPIS 150 Sürgülü Cam Tavan Sistemi',
        badge: 'Motorlu Cam Tavan',
        accentLabel: '2, 3 & 4 Kanat',
        categoryKey: 'cam-tavan',
        categoryLabel: 'Sürgülü Cam Tavan',
        summary: '30 mm ısıcam, artırılabilir rayla 2–4 kanat motorlu açılım, 4,5×4,5 m takviyesiz açıklık.',
        description:
          'Uzaktan kumanda ile açılıp kapanabilen artırılabilir ray sistemine sahip LAPIS 150; 30 mm ısıcam tavanı, 5°–18° eğimi ve yatayda sınırsız mesafede uygulama özgürlüğüyle teras ve kış bahçelerini dönüştürür.',
        imageUrl: '/images/products/lapis-150.jpg',
        imageAlt: 'LAPIS 150 Sürgülü Cam Tavan Sistemi',
        keyMetric: '4,5 × 4,5 m · 30 mm Isıcam',
        specs: [
          { label: 'Mullion Genişlik / Yükseklik', value: '73 mm × 89 mm' },
          { label: 'Ön / Arka Dikme', value: '170×125 mm / 110×125 mm' },
          { label: 'Max Kanat Eni / Boyu', value: '1.300 mm × 2.000 mm' },
          { label: 'Takviyesiz Derinlik × Açıklık', value: '4,5 m × 4,5 m' },
          { label: 'Tavan Eğimi & Cam', value: '5°–18° · 30 mm Isıcam' },
          { label: 'LED & Yüzey İşlem', value: 'Var · Tüm RAL (Mat, Parlak, Efekt)' },
        ],
        features: [
          'Artırılabilir ray sistemiyle 2, 3 ve 4 kanatlı motorlu açılır cam tavan',
          'Free standing bağımsız montaj ve taşıyıcı sisteme entegre oluk',
          'Yatayda sınırsız uygulama ve entegre LED aydınlatma',
        ],
      },
    ],
  },
  {
    id: 'solar-veranda',
    name: 'SOLAR VERANDA',
    shortTag: 'Solar Veranda',
    categoryLabel: 'ENERJİ ÜRETEN VERANDA SİSTEMLERİ',
    summary: 'Cam güneş panelleriyle elektrik üreten ve kablolamayı gizleyen akıllı veranda.',
    description:
      'AMANOS Solar Veranda, güneş enerjisi teknolojileriyle birleşen modern veranda sistemleridir. Cam güneş panelleri sayesinde ışık geçirgenliğini korurken elektrik üreterek enerji tasarrufu sağlar. Özel tasarlanmış alüminyum profilleri kablolamayı tamamen gizleyerek şık bir mimari görünüm sunar.',
    href: '/sistemler/solar-veranda',
    imageUrl: '/images/systems/solar-veranda.jpg',
    imageAlt: 'Amanos Solar Veranda Sistemi',
    specs: {
      maxSpan: 'Yatayda Sınırsız Modüler Uygulama',
      drainage: 'Gizli Kablo Kanallı Profil & Oluk',
      automation: 'Yarı Şeffaf Cam Solar Paneller',
      windResistance: 'AMBER / URAL Taşıyıcı Altyapı',
    },
    highlights: [
      'Verandanızı yalnızca dinlenme alanı değil aynı zamanda temiz enerji üreten bir yatırıma dönüştürür',
      'Özel tasarlanmış profiller tüm solar kablolamayı ve bağlantı kutularını görünmez şekilde gizler',
      'Işık geçirgenliğini koruyan cam güneş panelleri ve tüm RAL renklerinde özelleştirme',
    ],
    models: [
      {
        id: 'solar-veranda',
        code: 'SOLAR VERANDA',
        name: 'Amanos Solar Veranda Sistemi',
        badge: 'Enerji Üreten Veranda',
        accentLabel: 'Yarı Şeffaf Cam Solar',
        categoryKey: 'solar',
        categoryLabel: 'Solar Sistem',
        summary: 'Cam güneş paneli entegreli, kablolaması gizli ve ışık geçirgenliğini koruyan veranda.',
        description:
          'Geleceğe değer katan akıllı yatırım olarak tasarlanan Amanos Solar Veranda; yarı geçirgen cam güneş panelleriyle gölgeleme ve gün ışığı dengesini korurken temiz elektrik üretir.',
        imageUrl: '/images/products/solar-veranda.jpg',
        imageAlt: 'Amanos Solar Veranda Sistemi',
        keyMetric: '8 / 30–40 mm Solar',
        specs: [
          { label: 'Panel Teknolojisi', value: 'Yarı Şeffaf Cam-Cama & Kasetli Solar' },
          { label: 'Kablo Gizleme', value: 'Özel Tasarım Gizli Profil Kanalı' },
          { label: 'Altyapı Seçenekleri', value: 'Amber 200 & Ural FVA 270 S Uyumlu' },
          { label: 'Yüzey İşlem', value: 'Tüm RAL Renkleri & Eloksal' },
        ],
        features: [
          'Tüm solar kablolamayı taşıyıcı profillerin içinde görünmez kılar',
          'Işık geçirgenliğini koruyarak alt mekanı karartmadan elektrik üretir',
          'Mülk değerini artıran sürdürülebilir, düşük bakımlı alüminyum yapı',
        ],
      },
    ],
  },
  {
    id: 'solar-carport',
    name: 'SOLAR CARPORT',
    shortTag: 'Solar Carport',
    categoryLabel: 'GÜNEŞ ENERJİLİ OTOPARK SİSTEMLERİ',
    summary: 'Elektrikli araç şarjı ve güneş enerjisi üretimini birleştiren otopark çözümü.',
    description:
      'Özel konutlar ve ticari alanlar için tasarlanmış çok yönlü ve ekonomik bir otopark çözümü olan AMANOS Solar Carport; güneş enerjisi üretimi ile elektrikli araç şarjını bir araya getirir. Karbon ayak izini azaltırken gölgeli veya kapalı park alanlarından elektrik üretimi sağlar.',
    href: '/sistemler/solar-carport',
    imageUrl: '/images/systems/solar-carport.jpg',
    imageAlt: 'Amanos Solar Carport Otopark Sistemi',
    specs: {
      maxSpan: 'Tekli Konut & Çoklu Ticari Park Modülü',
      drainage: 'Entegre Yağmur Tahliyesi & Kablo Kanalı',
      automation: 'EV Şarj İstasyonu & İnverter Uyumlu',
      windResistance: 'Yüksek Mukavemetli Alüminyum Taşıyıcı',
    },
    highlights: [
      'Güneş enerjisiyle temiz elektrik üretimi ve elektrikli araç (EV) şarj altyapısını birleştirir',
      'Konut garajlarından geniş ticari açık otoparklara kadar modüler ve ekonomik kurulum',
      'Araçları dolu, yağmur ve UV güneş ışınlarından korurken karbon ayak izini azaltır',
    ],
    models: [
      {
        id: 'solar-carport',
        code: 'SOLAR CARPORT',
        name: 'Amanos Solar Carport Otopark Sistemi',
        badge: 'EV Şarj & Güneş Enerjisi',
        accentLabel: 'Konut & Ticari Park',
        categoryKey: 'solar',
        categoryLabel: 'Solar Sistem',
        summary: 'Elektrikli araç şarj altyapısı ve güneş enerjisi üretimini birleştiren otopark çatısı.',
        description:
          'Otopark alanlarını çevre dostu enerji üretim merkezlerine dönüştüren Amanos Solar Carport; özel konutlar, siteler ve ticari açık otoparklar için tasarlanmış yüksek mukavemetli alüminyum konstrüksiyondur.',
        imageUrl: '/images/products/solar-carport.jpg',
        imageAlt: 'Amanos Solar Carport Sistemi',
        keyMetric: 'EV Şarj + Solar Çatı',
        specs: [
          { label: 'Kullanım Alanı', value: 'Özel Konut, Site & Ticari Açık Otoparklar' },
          { label: 'Entegrasyon', value: 'Elektrikli Araç (EV) Şarj & İnverter Altyapısı' },
          { label: 'Taşıyıcı Gövde', value: 'Korozyon Dirençli Alüminyum Konstrüksiyon' },
          { label: 'Yüzey İşlem', value: 'Tüm RAL Renklerinde Elektrostatik Toz Boya' },
        ],
        features: [
          'Güneş enerjisiyle doğrudan elektrikli araç şarjını birleştiren akıllı altyapı',
          'Araçları dolu, yağmur ve güneş hasarından koruyan modüler çatı',
          'Karbon ayak izini azaltan sürdürülebilir ve ekonomik otopark yatırımı',
        ],
      },
    ],
  },
];

export const SOLUTIONS_CATALOG: SolutionItem[] = [
  {
    id: 'artos-surme',
    title: 'ARTOS Sürme Sistemler',
    category: 'outdoor',
    categoryLabel: 'OUTDOOR & MİMARİ SÜRME ÇÖZÜMLERİ',
    tagline: 'Pergola, veranda ve kış bahçeleri için kesintisiz cam geçişler.',
    description:
      'Yaşam alanlarınıza özgürlük, ferahlık ve şıklık katmak için tasarlanan ARTOS Sürme Sistemler, pergola, veranda ve kış bahçesi gibi outdoor sistemlere doğrudan entegre edilebilir. Geniş cam yüzeyleriyle doğal ışığı içeri davet eder.',
    longDescription:
      'Artos Sürme Sistemler; 2 kanattan 8 kanada kadar uzanan modüler kasa seçenekleri, ayarlanabilir paslanmaz rulman takımları ve çelik ray teknolojisiyle hem dış mekan kapatmalarında hem de konut/ticari cephe açıklıklarında akıcı kullanım sunar. Eşiksiz alt kasa alternatifleri ile zemin kotunu bozmadan engelsiz geçiş sağlar.',
    relatedSeriesName: 'Artos Serisi (SSA 110 / SSA 152 / SAT 120)',
    relatedHref: '/sistemler/artos',
    relatedSystemIds: ['artos'],
    models: ['SSA 110', 'SSA 140', 'SSA 152', 'SLA 76', 'SLAT 64', 'SLAT 83', 'SAT 120'],
    highlights: [
      'Eşiksiz alt kasa tasarımı ile iç ve dış mekan arasında sıfır basamaklı geçiş',
      '3, 4 ve 5 raylı kasa seçenekleriyle sağa veya sola toplanabilen kanatlar',
      '90° köşeli açılım ve ticari/konut projelerine uygun ince profil kesiti',
    ],
    applicationAreas: [
      'Kış Bahçesi & Pergola Çevre Kapamaları',
      'Müstakil Villa & Teras Açıklıkları',
      'Otel, Restoran & Kafe Bahçe Bölümleri',
      'Geniş Açıklıklı Balkon Geçişleri',
    ],
    technicalOverview: [
      { label: 'Ray & Kasa Seçenekleri', value: '2 – 5 Ray (2 – 10 Kanat)' },
      { label: 'Maks. Kanat Ağırlığı', value: '65 kg – 400 kg' },
      { label: 'Cam Kalınlığı Desteği', value: '8 mm – 36 mm' },
      { label: 'Termal Yalıtım', value: '16 – 24 mm Polyamid' },
    ],
    imageUrl: '/images/hero-artos.jpg',
    imageAlt: 'ARTOS Sürme Sistemler Çözümü',
  },
  {
    id: 'logan-dusey-surme',
    title: 'LOGAN Düşey Sürme Sistemler',
    category: 'outdoor',
    categoryLabel: 'OTOMATİK GİYOTİN CAM ÇÖZÜMLERİ',
    tagline: 'Otel, restoran, kafe, balkon ve kış bahçelerinde motorlu giyotin konforu.',
    description:
      'Modern mimarinin inceliklerini taşıyan LOGAN Düşey Sürme Sistemler, motorlu yapısı sayesinde uzaktan kumandayla kolayca kullanılır. İster 8 mm tek cam ister 22–26 mm ısıcam alternatifiyle projelere esneklik sunar.',
    longDescription:
      'Logan Düşey Sürme (Giyotin) Sistemler; yüksek rüzgar direnci gerektiren teras, kafe, restoran ve pergola açıklıklarında dikey eksende motorlu hareket ederek tek dokunuşla tam açılım veya sabit cam küpeşte/korkuluk konumuna geçer. Sessiz çelik telli triger kayış veya zincirli aktarma mekanizmasıyla yoğun ticari kullanıma uygundur.',
    relatedSeriesName: 'Logan Serisi (GSAL 100 / GSA 130)',
    relatedHref: '/sistemler/logan',
    relatedSystemIds: ['logan'],
    models: ['GSAL 100', 'GSA 130'],
    highlights: [
      'Otomatik motor ile panellerin istenilen yükseklikte durdurulabilmesi',
      'Çelik telli triger kayış veya zincirli sessiz mekanik aktarım',
      'Açık konumda cam küpeşte/korkuluk işlevi ve eşiksiz alt kasa imkanı',
    ],
    applicationAreas: [
      'Restoran & Kafe Açık Alan Kapatmaları',
      'Bioklimatik Pergola Yan Cepheleri',
      'Otel Terasları & Roof Barlar',
      'Konut Balkon & Veranda Cepheleri',
    ],
    technicalOverview: [
      { label: 'Model Seçenekleri', value: 'GSAL 100 & GSA 130' },
      { label: 'Cam Kombinasyonu', value: '8 mm Tek / 22–26 mm Isıcam' },
      { label: 'Aktarım Mekanizması', value: 'Triger Kayış & Zincir' },
      { label: 'Otomasyon Kontrolü', value: 'Uzaktan Kumanda & Sensör' },
    ],
    imageUrl: '/images/systems/logan-hero.jpg',
    imageAlt: 'LOGAN Düşey Sürme Giyotin Sistemi',
  },
  {
    id: 'cephe-sistemleri',
    title: 'Cephe Sistemleri',
    category: 'mimari',
    categoryLabel: 'GİYDİRME CEPHE ÇÖZÜMLERİ',
    tagline: 'Ticari yapılar ve modern kuleler için kapaklı, yarı kapaklı ve silikon cepheler.',
    description:
      'Bromo CWA50 serisi etrafında şekillenen Amanos Cephe Sistemleri; dış görünümü korurken maksimum gün ışığı, yüksek ısı yalıtımı (2,19 – 3,19 W/m²K) ve rüzgar/su sızdırmazlığı sağlar.',
    longDescription:
      '50 mm düşey-yatay profil genişliğine sahip Bromo CWA50 Giydirme Cephe ailesi; kapaklı, yarı kapaklı, strüktürel silikon (SG), yüksek düşey mukavemetli (HV), çelik taşıyıcı üzeri (ST) ve ahşap taşıyıcı üzeri (TM) seçenekleriyle mimarlara her proje tipinde bütüncül cephe özgürlüğü sunar.',
    relatedSeriesName: 'Bromo Serisi (CWA50)',
    relatedHref: '/sistemler/bromo',
    relatedSystemIds: ['bromo'],
    models: ['CWA 50', 'CWA 50-EP', 'CWA 50-HV', 'CWA 50-SG', 'CWA 50-ST', 'CWA 50-TM'],
    highlights: [
      '2S, 4S, 4S-U camlama yöntemleri ve 8–40 mm cam kalınlığı desteği',
      'Gizli kanat (HV), çelik taşıyıcı (ST) ve ahşap taşıyıcı (TM) alternatifleri',
      'Hekla doğrama ve Artos sürme sistemleriyle tam entegrasyon',
    ],
    applicationAreas: [
      'Çok Katlı Ofis & İş Merkezleri',
      'Otel, Hastane & Kamu Yapıları',
      'Alışveriş Merkezleri & Showroomlar',
      'Geniş Açıklıklı Lobi & Atriyum Cepheleri',
    ],
    technicalOverview: [
      { label: 'Profil Görünüm Genişliği', value: '50 mm Standart Kesit' },
      { label: 'Uf Isı İletkenliği', value: '2,19 – 3,19 W/m²K' },
      { label: 'Cam Kalınlığı', value: '8 mm – 40 mm' },
      { label: 'Açılım Entegrasyonu', value: 'Gizli Kanat & Vasistas' },
    ],
    imageUrl: '/images/arch-01.jpg',
    imageAlt: 'Amanos Alüminyum Cephe Sistemleri',
  },
  {
    id: 'pencere-kapi',
    title: 'Kapı & Pencere Sistemleri',
    category: 'mimari',
    categoryLabel: 'DOĞRAMA ÇÖZÜMLERİ',
    tagline: 'Ahşap ve PVC’ye göre çok daha uzun ömürlü, yüksek ısıl verimli alüminyum doğramalar.',
    description:
      'Eurogrove kanal yapısına göre tasarlanan Hekla serisi pencere ve kapı sistemleri; çizilmeye ve paslanmaya karşı dirençli yapısı, tüm RAL renkleri ve Ahşap Transfer Atölyesi çözümleriyle ev ve ticari yapılara özel üretilir.',
    longDescription:
      'Hekla (WA / WAT) pencere-kapı sistemleri ile Nepal (FA 55 / FAT 70) katlanır kapı çözümleri; yalıtımsız iç/ticari uygulamalardan 34 mm polyamid ısı bariyerli yüksek enerji verimli konut projelerine kadar tüm beklentilere yanıt verir. Eurogroove aksesuar kanalı ile uluslararası kilit ve menteşe gruplarıyla %100 uyumludur.',
    relatedSeriesName: 'Hekla & Nepal Serileri',
    relatedHref: '/sistemler/hekla',
    relatedSystemIds: ['hekla', 'nepal'],
    models: ['WA 45', 'WA 55', 'WAT 55', 'WAT 63', 'WAT 73', 'WAT 73+', 'FA 55', 'FAT 70'],
    highlights: [
      '24 mm ve 34 mm polyamid ısı bariyeri seçenekleri ile üstün enerji tasarrufu',
      'Tüm RAL renkleri, eloksal ve ahşap desen transfer boyama olanağı',
      'Tek/çift açılım, vasistas, pivot ve katlanır kapı-pencere uygulamaları',
    ],
    applicationAreas: [
      'Lüks Konut & Rezidans Doğramaları',
      'Ticari Mağaza & Showroom Giriş Kapıları',
      'Eğitim, Sağlık & Kamu Binaları',
      'Katlanır Bahçe & Teras Geçişleri',
    ],
    technicalOverview: [
      { label: 'Isı Bariyer Seçenekleri', value: '16 – 34 mm Polyamid' },
      { label: 'Kasa Derinlikleri', value: '45 mm – 73 mm' },
      { label: 'Cam Kalınlığı', value: '4 mm – 54 mm' },
      { label: 'Aksesuar Kanalı', value: 'Standart Eurogroove' },
    ],
    imageUrl: '/images/systems/hekla-hero.jpg',
    imageAlt: 'Amanos Alüminyum Kapı ve Pencere Sistemleri',
  },
  {
    id: 'kis-bahcesi',
    title: 'Kış Bahçesi Sistemleri',
    category: 'outdoor',
    categoryLabel: 'DÖRT MEVSİM YAŞAM ALANLARI',
    tagline: 'Yatay ve eğimli çatı çözümleriyle restoran, kafe ve konut terasları.',
    description:
      'Amanos Kış Bahçesi Sistemleri, doğal ışığın tüm güzelliklerini içeri davet ederken dış dünyayla sınırları minimize eder. Tek cam ve ısıcam kombinasyonlarına uygun alüminyum taşıyıcı profiller özel dere ve LED kanallarıyla üretilir.',
    longDescription:
      'Ural Çatı Sistemleri (WGA, VRA, SA 65) ve Lapis 150 Kış Bahçesi altyapısı üzerine inşa edilen Amanos Kış Bahçesi çözümleri; kar yükü ve rüzgar statik hesaplarına uygun yüksek ataletli mertek/aşık profilleriyle dört mevsim tam konfor sağlar. Yan cephelerde Artos sürme, Nepal katlanır veya Logan giyotin camlarla bütünleşik çalışır.',
    relatedSeriesName: 'Ural Çatı & Lapis Serisi',
    relatedHref: '/sistemler/ural',
    relatedSystemIds: ['ural', 'lapis'],
    models: ['WGA 60+', 'WGA 73+', 'SA 65', 'VRA 156', 'LAPIS 150'],
    highlights: [
      'Yatay ve eğimli (5°–18°) çatı alternatifleriyle her yapıya uyum',
      'Özel dere, gizli drenaj ve entegre LED aydınlatma profilleri',
      'Katlanır (Nepal), sürme (Artos) ve giyotin (Logan) çevre kapamalarıyla bütünleşik',
    ],
    applicationAreas: [
      'Villa Bahçeleri & Müstakil Ev Terasları',
      'Otel & Restoran Açık Salonları',
      'Kafe & Pastane Dört Mevsim Alanları',
      'Çatı Katı & Penthouse Kapatmaları',
    ],
    technicalOverview: [
      { label: 'Çatı Eğim Aralığı', value: '5° – 45° Eğimli & Düz' },
      { label: 'Çatı Cam Kalınlığı', value: '8 mm – 36 mm Isıcam' },
      { label: 'Drenaj Sistemi', value: 'Entegre Gizli Dere & Dikme' },
      { label: 'Çevre Kapatma', value: 'Artos · Logan · Nepal Uyumlu' },
    ],
    imageUrl: '/images/systems/kis-bahcesi.jpg',
    imageAlt: 'Amanos Kış Bahçesi Sistemleri',
  },
  {
    id: 'veranda-sistemler',
    title: 'Veranda Sistemleri',
    category: 'outdoor',
    categoryLabel: 'DIŞ MEKAN VERANDA ÇÖZÜMLERİ',
    tagline: 'Duvara monte veya kendinden destekli cam ve polikarbon verandalar.',
    description:
      'Amanos Veranda Sistemleri, farklı RAL renk seçenekleri ve yatayda sınırsız uzunluk opsiyonuyla bahçe ve terasları evin bir parçasına dönüştürür. Gelişmiş drenaj sistemi ve LED aydınlatma kanallarıyla fonksiyonel şıklık sunar.',
    longDescription:
      'Amber 156/200 ve Zircon 125/160 serilerinden oluşan Amanos Veranda Sistemleri; bina duvarına montaj veya tamamen bağımsız (Free Standing) kurulum esnekliği sunar. Taşıyıcı ön dere içerisindeki gizli su tahliye kanalları ve gömme LED aydınlatma yuvaları sayesinde hem gündüz gölgeleme hem de gece konforlu yaşam alanı oluşturur.',
    relatedSeriesName: 'Amber & Zircon Serileri',
    relatedHref: '/sistemler/amber',
    relatedSystemIds: ['amber', 'zircon'],
    models: ['AMBER 156', 'AMBER 200', 'ZIRCON 125', 'ZIRCON 160'],
    highlights: [
      'Duvara monte veya Free Standing (kendinden destekli) montaj alternatifleri',
      'Tek cam, lamine cam, ısıcam, solar cam ve polikarbonat tavan opsiyonları',
      'Özel drenajlı taşıyıcı dikmeler ve gece konforu için entegre LED aydınlatma',
    ],
    applicationAreas: [
      'Ev Bahçe & Teras Verandaları',
      'Ticari Kafe & Restoran Sundurmaları',
      'Havuz Kenarı Dinlenme Alanları',
      'Bağımsız Bahçe Oturma Modülleri',
    ],
    technicalOverview: [
      { label: 'Taşıyıcı Profiller', value: '125 / 156 / 160 / 200 mm' },
      { label: 'Tavan Kaplaması', value: '8–10 mm Lamine & Polikarbon' },
      { label: 'Kurulum Tipi', value: 'Duvar & Free Standing' },
      { label: 'Aydınlatma & Drenaj', value: 'Dahili LED & Gizli Dere' },
    ],
    imageUrl: '/images/systems/balkon-kapama.jpg',
    imageAlt: 'Amanos Veranda Sistemleri',
  },
  {
    id: 'bioklimatik-sistemler',
    title: 'Bioklimatik Sistemler',
    category: 'outdoor',
    categoryLabel: 'AKILLI GÖLGELENDİRME ÇÖZÜMLERİ',
    tagline: '90° dönebilen ve tamamen arkaya toplanabilen motorlu alüminyum lameller.',
    description:
      'Bioklimatik Sistemler, motorlu alüminyum lamel tavanları sayesinde gün ışığı ve doğal hava akışını kontrol etmenizi sağlar. Dahili oluk sistemi yağmur suyunu etkili şekilde tahliye eder.',
    longDescription:
      'Tornado T, Tornado 270 T-O ve modüler Ural FBA/FVA bioklimatik lamel sistemleri; uzaktan kumanda ile 90° açıyla dönebilen ve istenildiğinde tamamen arkaya toplanabilen alüminyum panelleriyle her iklim koşulunda kontrollü gölgeleme ve doğal havalandırma sağlar. Yağmur, rüzgar ve güneş sensörleriyle otomatik çalışabilir.',
    relatedSeriesName: 'Tornado Serisi (T / T-O)',
    relatedHref: '/sistemler/tornado',
    relatedSystemIds: ['tornado', 'ural'],
    models: ['TORNADO T', 'TORNADO 270 T-O', 'FBA 270 T', 'FVA 270'],
    highlights: [
      '90° dönme ve arkaya toplanma hareketlerini eş zamanlı yapabilen mekanizma',
      'Bağımsız (free standing) montaj ve düşük bakım gereksinimi',
      'Dahili LED aydınlatma ve tüm RAL / eloksal yüzey işlemleri',
    ],
    applicationAreas: [
      'Lüks Villa Terasları & Havuz Başları',
      '5 Yıldızlı Otel & Beach Club Alanları',
      'Yüksek Kapasiteli Restoran Pergolaları',
      'Kurumsal Sosyal Tesis & Rooftop Alanları',
    ],
    technicalOverview: [
      { label: 'Lamel Hareketi', value: '90° Dönüş & Geri Toplanma' },
      { label: 'Modül Genişliği', value: '4.500 mm × 7.000 mm+' },
      { label: 'Su Tahliyesi', value: '360° Çevresel Dere + Dikme' },
      { label: 'Otomasyon', value: 'Somfy / Sensör & LED Kontrol' },
    ],
    imageUrl: '/images/systems/bioklimatik.jpg',
    imageAlt: 'Amanos Bioklimatik Pergola Sistemleri',
  },
  {
    id: 'ofis-bolme',
    title: 'Ofis Bölme Sistemleri',
    category: 'mimari',
    categoryLabel: 'MODÜLER İÇ MEKAN ÇÖZÜMLERİ',
    tagline: 'Çalışma alanları için hızlı monte edilen, ekonomik ve akustik bölmeler.',
    description:
      'Amanos Ofis Bölme Sistemleri, odanın her boyutuna göre geçici veya kalıcı bölme çözümleri sunar. Hafif alüminyum profiller, cam/panel bölmeler ve entegre iç kapılar ile modern ve sessiz çalışma ortamları yaratır.',
    longDescription:
      'İda Serisi (IPA 30, IPA 30-M, IPA 45, IPA 80, IPA 100, IPA 101 ve İDA 48) etrafında geliştirilen ofis bölme sistemleri; minimalist cam bölmelerden gizli jaluzili çift camlı yüksek akustik bölümlere, cam-kompozit-ahşap kapı kasalarından hızlı demontaj özellikli modüler ofis duvarlarına kadar esnek iç mekan çözümleri sunar.',
    relatedSeriesName: 'İda Serisi (IPA / IDA)',
    relatedHref: '/sistemler/ida',
    relatedSystemIds: ['ida'],
    models: ['IPA 30', 'IPA 30-M', 'IPA 45', 'IPA 80', 'IPA 100', 'IPA 101', 'İDA 48'],
    highlights: [
      'Tek cam ve ses yalıtımlı çift cam bölme seçenekleri',
      'Alüminyum, cam, kompozit panel ve ahşap kapı kombinasyonları',
      'Pratik köşe dönüşleri ve hızlı demontaj-montaj avantajı',
    ],
    applicationAreas: [
      'Kurumsal Genel Merkez & Ofis Katları',
      'Toplantı Odaları & Yönetici Süitleri',
      'Banka Şubeleri & Sağlık Klinikleri',
      'Eğitim Kampüsleri & Ortak Çalışma Alanları',
    ],
    technicalOverview: [
      { label: 'Sistem Kalınlıkları', value: '30 mm – 101 mm' },
      { label: 'Cam Seçenekleri', value: 'Tek Cam / Çift Cam + Jaluzi' },
      { label: 'Kapı Entegrasyonu', value: 'Cam, Ahşap & Alüminyum Kanat' },
      { label: 'Köşe Dönüşü', value: '90° & Değişken Açılı Profil' },
    ],
    imageUrl: '/images/systems/ida-hero.jpg',
    imageAlt: 'Amanos Alüminyum Ofis Bölme Sistemleri',
  },
  {
    id: 'balkon-kapama',
    title: 'Balkon Kapama & Çit',
    category: 'outdoor',
    categoryLabel: 'BALKON, BAHÇE & ÇEVRE ÇÖZÜMLERİ',
    tagline: 'Sürme/katlanır balkon kapama ve yüksek mukavemetli Toros alüminyum çitler.',
    description:
      'Balkon ve terasları 4 mevsim kullanılabilir konfor alanlarına dönüştüren sürme/katlanır balkon kapama çözümleri ile bahçe ve cephe sınırlarına prestij katan Toros alüminyum çit modülleri.',
    longDescription:
      'Balkon ve dış çevre sınırları için geliştirilen Amanos Balkon Kapama & Çit çözümleri; 70 mm ve 100 mm dikme altyapılı 19 farklı Toros alüminyum çit modelini (Alpha, Axis, Line, Round, Titan, Eta, Wall, Zeta) ve Artos SLA/SSA ince kesitli sürme balkon kapama profillerini tek konseptte birleştirir.',
    relatedSeriesName: 'Toros & Artos Serileri',
    relatedHref: '/sistemler/toros',
    relatedSystemIds: ['toros'],
    models: ['ALPHA', 'AXIS', 'LINE', 'ROUND', 'TITAN', 'WALL T1–T5', 'ZETA T1–T5'],
    highlights: [
      'Kapaklar, bağlantı parçaları ve kirişlerden oluşan esnek modüler yapı',
      '70’lik ve 100’lük dikme profilleri ile bakım gerektirmeyen alüminyum dayanıklılığı',
      'Eloksal ve tüm RAL renklerinde yüksek korozyon direnci',
    ],
    applicationAreas: [
      'Müstakil Villa & Site Çevre Güvenlik Çitleri',
      'Havuz Kenarı & Bahçe Teras Sınırları',
      'Dört Mevsim Camlı Balkon Dönüşümleri',
      'Peyzaj Aydınlatmalı (LED) Cephe Duvarları',
    ],
    technicalOverview: [
      { label: 'Çit Model Çeşidi', value: '19 Özgün Modüler Tasarım' },
      { label: 'Dikme Profilleri', value: '70 mm & 100 mm Alüminyum' },
      { label: 'Bölme Aparatları', value: 'L Tipi · Açılı · T Tipi · 4’lü' },
      { label: 'Yüzey & Aydınlatma', value: 'RAL · Eloksal · Dahili LED' },
    ],
    imageUrl: '/images/systems/toros-hero.jpg',
    imageAlt: 'Amanos Balkon Kapama ve Alüminyum Çit Sistemleri',
  },
  {
    id: 'solar-sistemler',
    title: 'Solar Veranda & Solar Carport',
    category: 'solar',
    categoryLabel: 'ENERJİ ÜRETEN DIŞ MEKAN ÇÖZÜMLERİ',
    tagline: 'Güneş enerjisi üretimi ve elektrikli araç şarjını modern mimariyle birleştirin.',
    description:
      'Amanos Solar Sistemler; ışık geçirgen cam güneş panelleriyle veranda çatılarından ve konut/ticari otopark alanlarından temiz elektrik üreterek karbon ayak izini azaltır ve sürdürülebilir yaşam alanları oluşturur.',
    longDescription:
      'Solar Veranda ve Solar Carport sistemleri; fotovoltaik cam panelleri taşıyacak yüksek statik kapasiteli alüminyum kirişler, kabloları tamamen görünmez kılan gizli kablo kanalları ve yağmur suyunu yöneten entegre drenaj dikmeleri ile tasarlanmıştır. Konut garajlarından kurumsal filoların EV şarj istasyonlarına kadar her ölçeğe ölçeklenebilir.',
    relatedSeriesName: 'Solar Veranda & Solar Carport',
    relatedHref: '/sistemler/solar-carport',
    relatedSystemIds: ['solar-veranda', 'solar-carport'],
    models: ['SOLAR VERANDA', 'SOLAR CARPORT'],
    highlights: [
      'Kablolamayı tamamen gizleyen özel tasarlanmış alüminyum taşıyıcı profiller',
      'Elektrikli araç (EV) şarj istasyonları ile doğrudan entegrasyona uygun otopark çatıları',
      'Konut ve ticari park alanlarında gölgeleme ile temiz enerji üretimini bir arada sunar',
    ],
    applicationAreas: [
      'Elektrikli Araç (EV) Şarjlı Otopark Alanları',
      'Müstakil Konut Garaj & Veranda Çatıları',
      'Fabrika, AVM & Kurumsal Kampüs Otoparkları',
      'Otel & Sosyal Tesis Enerji Üreten Gölgelikler',
    ],
    technicalOverview: [
      { label: 'Panel Entegrasyonu', value: 'Işık Geçirgen PV Cam Panel' },
      { label: 'Kablo Yönetimi', value: 'Profil İçi Tam Gizli Kanal' },
      { label: 'EV Şarj Uyumu', value: 'AC / DC İstasyon Entegre' },
      { label: 'Modüler Kurulum', value: 'Tek Araçtan Çoklu Filo Parka' },
    ],
    imageUrl: '/images/systems/solar-carport.jpg',
    imageAlt: 'Amanos Solar Carport ve Solar Veranda Çözümleri',
  },
];

export const ARTOS_PRODUCTS: ArtosProduct[] = [
  {
    id: 'ssa-110',
    code: 'SSA 110',
    name: 'SSA 110 Sürme Sistemi',
    badge: 'Eşiksiz Sürme',
    badgeVariant: 'neutral',
    accentLabel: '3 & 5 Raylı',
    accentColor: 'text-emerald-600',
    category: 'standart',
    description:
      'Eşiksiz alt kasa tasarımı ile geçişlerde maksimum rahatlık sunan, 3 ve 5 raylı kasa seçeneklerine sahip zarif ve aydınlık sürme sistemi.',
    imageUrl: '/images/products/ssa-110.jpg',
    imageAlt: 'ARTOS SSA 110 Sürme Sistemi Profil Kesiti',
    specs: {
      frameDepth: '70,2 mm (3 Raylı) / 110 mm (5 Raylı)',
      sashWidth: '16,4 mm',
      maxSashWeight: '65 kg',
      maxSashHeight: '2.400 mm (Max En: 1.000 mm)',
      glassThickness: '8 mm & 10 mm (EPDM U Fitil)',
      thermalValue: 'Eşiksiz Alt Kasa (21 mm Yükseklik)',
      openingOptions: '2, 3, 4, 5, (2+2)..(5+5) & 90° Köşe',
    },
    features: [
      '3 ve 5 raylı kasa seçenekleri ile 10 kanada kadar uygulama olanağı',
      'Zeminle bütünleşen 21 mm yükseklikte eşiksiz alt kasa konforu',
      'Tüm RAL renkleri, ahşap desenli toz boya ve eloksal yüzey işlemleri',
    ],
  },
  {
    id: 'ssa-140',
    code: 'SSA 140',
    name: 'SSA 140 Sürme Sistemi',
    badge: '4 Raylı Sürme',
    badgeVariant: 'neutral',
    accentLabel: 'Silikon Camlama',
    accentColor: 'text-blue-600',
    category: 'standart',
    description:
      'Minimum alüminyum görüş hattı ve geniş açıklıklarıyla oteller, restoranlar ve kafeler için tasarlanmış 4 raylı, sağa veya sola toplanabilen sürme sistemi.',
    imageUrl: '/images/products/ssa-140.jpg',
    imageAlt: 'ARTOS SSA 140 Sürme Sistemi Profil Kesiti',
    specs: {
      frameDepth: '140 mm (4 Raylı Kasa)',
      sashWidth: '26 mm',
      maxSashWeight: '65 kg',
      maxSashHeight: '2.400 mm (Max En: 1.000 mm)',
      glassThickness: '8 mm & 22 mm (Silikon Camlama)',
      thermalValue: 'Eşiksiz Alt Kasa (26,5 mm Yükseklik)',
      openingOptions: '2, 3, 4, (2+2), (3+3), (4+4) & 90° Köşe',
    },
    features: [
      'Sırayla açılıp sağa veya sola birbiri üzerinde toplanabilen kanat mekanizması',
      '8 mm tek cam veya 22 mm ısıcam için silikon camlama uyumu',
      '90° köşeli kesintisiz teras ve kafe cephesi çözümü',
    ],
  },
  {
    id: 'ssa-152',
    code: 'SSA 152',
    name: 'SSA 152 Sürme Sistemi',
    badge: 'Geniş Kasa Sürme',
    badgeVariant: 'neutral',
    accentLabel: 'Otel & Teras',
    accentColor: 'text-purple-600',
    category: 'standart',
    description:
      'Otel, restoran ve geniş yaşam alanları için 152 mm 4 raylı eşiksiz kasa ve 21 mm ince alt kasa yüksekliği sunan panoramik sürme çözümü.',
    imageUrl: '/images/products/ssa-152.jpg',
    imageAlt: 'ARTOS SSA 152 Sürme Sistemi Profil Kesiti',
    specs: {
      frameDepth: '152 mm (4 Raylı Kasa)',
      sashWidth: '26 mm',
      maxSashWeight: '65 kg',
      maxSashHeight: '2.400 mm (Max En: 1.000 mm)',
      glassThickness: '8 mm & 22 mm (Silikon Camlama)',
      thermalValue: 'Eşiksiz Alt Kasa (21 mm Yükseklik)',
      openingOptions: '2, 3, 4, (2+2), (3+3), (4+4) & 90° Köşe',
    },
    features: [
      '152 mm 4 raylı kasa ile yüksek taşıma stabilitesi ve 21 mm ince alt kasa',
      'İsteğe bağlı sağa/sola toplanabilen şeffaf iç-dış geçiş panelleri',
      'Silikon camlama yöntemiyle minimum alüminyum görüş hattı',
    ],
  },
  {
    id: 'sla-76',
    code: 'SLA 76',
    name: 'SLA 76 Sürme Sistemi',
    badge: 'Minimal Sürme',
    badgeVariant: 'neutral',
    accentLabel: 'Sıcak İklim & İç Mekan',
    accentColor: 'text-amber-600',
    category: 'standart',
    description:
      'Minimal kanat seçeneği ile panoramik görünüm sunan, 6 adede kadar kanat ve iç/dış sineklik uygulamasına olanak tanıyan 110 kg kapasiteli sürme sistemi.',
    imageUrl: '/images/products/sla-76.jpg',
    imageAlt: 'ARTOS SLA 76 Sürme Sistemi Profil Kesiti',
    specs: {
      frameDepth: '76–94 mm (2 Ray) / 126 mm (3 Ray)',
      sashWidth: '32 mm',
      maxSashWeight: '110 kg',
      maxSashHeight: '2.500 mm (Max En: 1.200 mm)',
      glassThickness: '20 mm – 24 mm',
      thermalValue: 'Minimal & Takviyeli Kenet',
      openingOptions: '2, 3, (2+2), (3+3) & Sineklik Raylı',
    },
    features: [
      'İç ve dış kısımda çalışabilen zarif entegre sineklik rayı seçeneği',
      'Ayarlanabilir rulman ve çelik ray üzerinde 110 kg akıcı sürüş',
      'Çok noktalı kilitlemeye uygun minimal ve takviyeli kenet profilleri',
    ],
  },
  {
    id: 'slat-64',
    code: 'SLAT 64',
    name: 'SLAT 64 Sürme Sistemi',
    badge: 'Isı Yalıtımlı',
    badgeVariant: 'emerald',
    accentLabel: '18 mm Bariyer',
    accentColor: 'text-emerald-700',
    category: 'yalitimli',
    description:
      '18 mm polyamid ısı bariyeri ve 2–4 raylı kasa seçenekleriyle geniş ortamlarda estetik çözümler sunan, özel köşe bağlantılı ısı yalıtımlı sürme sistemi.',
    imageUrl: '/images/products/slat-64.jpg',
    imageAlt: 'ARTOS SLAT 64 Sürme Sistemi Profil Kesiti',
    specs: {
      frameDepth: '60,8–125 mm (2 Ray) / 111,9–159,4 mm (3-4 Ray)',
      sashWidth: '35,5 mm',
      maxSashWeight: '120 kg',
      maxSashHeight: '2.500 mm (Max En: 1.200 mm)',
      glassThickness: '20 mm – 24 mm',
      thermalValue: '18 mm Polyamid Isı Bariyeri',
      openingOptions: '2, 3, 4, (2+2), (3+3), (4+4) & Sineklik',
    },
    features: [
      'Sineklik için ek profil gerektirmeyen entegre sineklik raylı kasa profilleri',
      'İç-dış çift renk elektrostatik toz boya ve ahşap desen uygulama imkanı',
      'Ayarlanabilir rulman, çelik ray ve çok noktalı kilitleme uyumu',
    ],
  },
  {
    id: 'slat-83',
    code: 'SLAT 83',
    name: 'SLAT 83 Sürme Sistemi',
    badge: 'Isı Yalıtımlı',
    badgeVariant: 'emerald',
    accentLabel: 'Otel & Konut Serisi',
    accentColor: 'text-emerald-700',
    category: 'yalitimli',
    description:
      '16–18 mm polyamid ısı bariyeri, minimal kenet alternatifi ve gömme tipi havuz kol ile çok noktadan kilitleme sunan, otel projelerinin öne çıkan 150 kg kapasiteli sistemi.',
    imageUrl: '/images/products/slat-83.jpg',
    imageAlt: 'ARTOS SLAT 83 Sürme Sistemi Profil Kesiti',
    specs: {
      frameDepth: '73,2–94 mm (2 Ray) / 127–138 mm (3 Ray)',
      sashWidth: '32 mm',
      maxSashWeight: '150 kg',
      maxSashHeight: '2.500 mm (Max En: 1.200 mm)',
      glassThickness: '20 mm – 24 mm',
      thermalValue: '16 – 18 mm Polyamid Isı Bariyeri',
      openingOptions: '2, 3, (2+2), (3+3), Pervazlı & Sineklik Raylı',
    },
    features: [
      'Gömme tip havuz kol kullanımı ile çok noktadan yüksek güvenlikli kilitleme',
      'Pervazlı kasa, sineklik raylı kasa ve minimal kenet seçenekleri',
      'Otel ve konut projeleri için yüksek akustik ve termal konfor',
    ],
  },
  {
    id: 'sat-120',
    code: 'SAT 120',
    name: 'SAT 120 S / LS Kaldır-Sür',
    badge: 'Kaldır-Sür (Hebe-Schiebe)',
    badgeVariant: 'blue',
    accentLabel: '250 kg / 400 kg',
    accentColor: 'text-blue-700',
    category: 'kaldir-sur',
    description:
      'SAT 120 S (250 kg Standart Sürme) ve SAT 120 LS (400 kg Kaldır-Sür) seçenekleriyle 24 mm ısı bariyeri, 3.500 mm kanat yüksekliği ve 4 raylı kasa esnekliği sunan amiral gemisi sistem.',
    imageUrl: '/images/products/sat-120.jpg',
    imageAlt: 'ARTOS SAT 120 Sürme ve Kaldır-Sür Sistemi Profil Kesiti',
    detailHref: '/sistemler/artos/sat-120',
    specs: {
      frameDepth: '115,5 mm (Tek) / 123,5–155 mm (2R) / 184,4 mm (3R) / 245,3 mm (4R)',
      sashWidth: '50,5 mm (Derinlik)',
      maxSashWeight: '250 kg (SAT 120 S) / 400 kg (SAT 120 LS)',
      maxSashHeight: '3.500 mm (Max En: 2.800 mm)',
      glassThickness: '10 mm – 36 mm (Silikon / EPDM Fitil)',
      thermalValue: '16 – 24 mm Polyamid Isı Bariyeri',
      openingOptions: 'Tek Ray, 2/3/4 Raylı Kasa & 90° Köşe',
    },
    features: [
      'SAT 120 S (250 kg) standart sürme ve SAT 120 LS (400 kg) otomatik/kaldır-sür opsiyonları',
      'Monoray (1 hareketli + 1 sabit), 2, 3, 4 raylı kasa ve 90° köşeli çözüm olanağı',
      'İç-dış çift renk boyama, sineklik raylı ve pervazlı kasa profili seçenekleri',
    ],
  },
];

export const REFERENCE_PROJECTS: ReferenceProject[] = [
  {
    id: 'baku-devlet-salonu',
    title: 'Bakü Devlet Salonu',
    locationCode: 'AZ / Bakü',
    locationLabel: 'Bakü, Azerbaycan',
    metricBadge: 'Kamu & Kültür',
    category: 'commercial',
    categoryLabel: 'Resmi Kurum & Kültür Merkezi',
    summary:
      'Bakü’nün yüksek rüzgar yüklerine dayanıklı Bromo CWA50 giydirme cephe ve yüksek yalıtımlı doğrama sistemleriyle tamamlanan anıtsal proje.',
    systems: ['Bromo CWA50 Cephe', 'Hekla Doğrama'],
    imageUrl: '/images/arch-11.jpg',
    imageAlt: 'Bakü Devlet Salonu Alüminyum Cephe Referans Projesi',
    caseStudy: {
      architecturalChallenge:
        'Hazar kıyısındaki yüksek rüzgar basıncına karşı geniş açıklıklı ve yüksek tavanlı cam cephe sürekliliğinin sağlanması.',
      engineeringSolution:
        'Bromo CWA50 serisinin güçlendirilmiş mulyon profilleri ile strüktürel silikon ve kapaklı cephe birleşimleri uygulandı.',
      areaOrScale: 'Kamu & Tören Salonu Kompleksi',
      year: '2024',
      windResistance: 'Yüksek Rüzgar Yükü Onaylı',
      acousticRating: 'CWA50 Termal & Akustik',
    },
  },
  {
    id: 'batum-shareton',
    title: 'Batum Shareton',
    locationCode: 'GE / Batum',
    locationLabel: 'Batum, Gürcistan',
    metricBadge: '5 Yıldız Otel',
    category: 'hotel',
    categoryLabel: 'Otel & Turizm Kompleksi',
    summary:
      'Karadeniz sahil iklimine uygun korozyon direnci yüksek eloksal ve toz boyalı cephe ve doğrama sistemleriyle hayata geçirilen prestijli otel projesi.',
    systems: ['Bromo CWA50', 'Hekla WAT', 'Artos Sürme'],
    imageUrl: '/images/arch-12.jpg',
    imageAlt: 'Batum Shareton Oteli Referans Projesi',
    caseStudy: {
      architecturalChallenge:
        'Deniz tuzu korozyonu ve yoğun sahil yağışlarına karşı oda ve lobi alanlarında tam ses ve su sızdırmazlığı.',
      engineeringSolution:
        'Sahil sınıfı yüzey kaplamalı Bromo cephe profilleri ve EPDM contalı Hekla ısı yalıtımlı doğrama sistemleri kullanıldı.',
      areaOrScale: 'Yüksek Katlı Sahil Oteli',
      year: '2023',
      windResistance: 'Class 9A Su & Rüzgar Direnci',
      acousticRating: 'Yüksek Akustik Konfor',
    },
  },
  {
    id: 'gebze-buz-pateni',
    title: 'Gebze Buz Pateni',
    locationCode: 'TR / Kocaeli',
    locationLabel: 'Gebze, Kocaeli',
    metricBadge: 'Spor Kompleksi',
    category: 'sports',
    categoryLabel: 'Olimpik Spor Tesisi',
    summary:
      'Geniş açıklıklı spor salonu mimarisi için yüksek statik mukavemetli cephe ve çatı ışıklık profilleriyle üretilen tesis.',
    systems: ['Bromo CWA50', 'Ural Çatı Işıklık'],
    imageUrl: '/images/arch-13.jpg',
    imageAlt: 'Gebze Buz Pateni Spor Salonu Referans Projesi',
    caseStudy: {
      architecturalChallenge:
        'İç ve dış ortam arasındaki yüksek sıcaklık ve nem farkından kaynaklanan yoğuşmanın kontrol altına alınması.',
      engineeringSolution:
        'Termal bariyerli Ural çatı konstrüksiyonu ve çelik takviyeli Bromo CWA50-ST cephe çözümleri uygulandı.',
      areaOrScale: 'Bölgesel Spor & Buz Pisti Tesisi',
      year: '2023',
      windResistance: 'Kar & Rüzgar Yükü Onaylı',
      acousticRating: 'Termal Yoğuşma Kontrollü',
    },
  },
  {
    id: 'kemerburgaz-him-evleri',
    title: 'Kemerburgaz Him Evleri',
    locationCode: 'TR / İstanbul',
    locationLabel: 'Kemerburgaz, İstanbul',
    metricBadge: 'Konut & Villa',
    category: 'villa',
    categoryLabel: 'Prestijli Villa Sitesi',
    summary:
      'Orman dokusuyla bütünleşen ince kesitli Artos sürme kapılar, Hekla ısı yalıtımlı doğramalar ve kış bahçesi çözümleri.',
    systems: ['Artos SLAT / SAT 120', 'Hekla WAT 63'],
    imageUrl: '/images/arch-07.jpg',
    imageAlt: 'Kemerburgaz Him Evleri Villa Referans Projesi',
    caseStudy: {
      architecturalChallenge:
        'Bahçe ve teras açıklıklarında maksimum gün ışığı ve minimum alüminyum görüş hattı beklentisi.',
      engineeringSolution:
        'Artos ısı yalıtımlı sürme serileri ile Hekla pencere sistemleri proje genelinde entegre edildi.',
      areaOrScale: 'Lüks Konut & Villa Yerleşkesi',
      year: '2024',
      windResistance: 'Class C3 Rüzgar Dayanımı',
      acousticRating: 'Polyamid Isı Bariyerli',
    },
  },
  {
    id: 'koc-universitesi-hastanesi',
    title: 'Koç Üniversitesi Hastanesi',
    locationCode: 'TR / İstanbul',
    locationLabel: 'Topkapı, İstanbul',
    metricBadge: 'Sağlık Kampüsü',
    category: 'sports',
    categoryLabel: 'Sağlık & Eğitim Yapısı',
    summary:
      'Hastane kampüsü standartlarında yüksek hava-su sızdırmazlığı ve akustik izolasyon sağlayan cephe, doğrama ve iç bölme sistemleri.',
    systems: ['Bromo Cephe', 'Hekla WAT 73+', 'İda Ofis Bölme'],
    imageUrl: '/images/arch-05.jpg',
    imageAlt: 'Koç Üniversitesi Hastanesi Referans Projesi',
    caseStudy: {
      architecturalChallenge:
        'Klinik ve araştırma birimlerinde kesintisiz akustik yalıtım, hijyenik yüzeyler ve yüksek enerji performansı.',
      engineeringSolution:
        'İda çift camlı bölme sistemleri ve 34 mm ısı bariyerli Hekla doğrama çözümleri kampüs geneline uyarlandı.',
      areaOrScale: 'Üniversite Hastanesi Kampüsü',
      year: '2023',
      windResistance: 'Yüksek Sızdırmazlık Sınıfı',
      acousticRating: 'Akustik Çift Cam İzolasyonu',
    },
  },
  {
    id: 'baku-villa-projesi',
    title: 'Bakü Villa Projesi',
    locationCode: 'AZ / Bakü',
    locationLabel: 'Bakü, Azerbaycan',
    metricBadge: 'Özel Konut',
    category: 'villa',
    categoryLabel: 'Özel Lüks Villa',
    summary:
      'Özel konut mimarisine özel üretilen kaldır-sür sürme sistemleri ve dış mekan veranda uygulamaları.',
    systems: ['Artos SAT 120LS', 'Amber Veranda'],
    imageUrl: '/images/arch-14.jpg',
    imageAlt: 'Bakü Villa Projesi Referansı',
    caseStudy: {
      architecturalChallenge:
        'Sert rüzgar koşullarına dayanıklı ancak salonu bahçeyle birleştiren büyük cam kanatların taşınması.',
      engineeringSolution:
        '400 kg kanat taşıma kapasiteli SAT 120LS Kaldır-Sür ve özel RAL renkli doğrama profilleri teslim edildi.',
      areaOrScale: 'Müstakil Villa Rezidansı',
      year: '2024',
      windResistance: 'Hazar Kıyısı Rüzgar Dayanımlı',
      acousticRating: '24 mm Isı Bariyerli',
    },
  },
  {
    id: 'urumiye-villa-projesi',
    title: 'Urumiye Villa Projesi',
    locationCode: 'IR / Urumiye',
    locationLabel: 'Urumiye, İran',
    metricBadge: '3.5m Açıklık',
    category: 'villa',
    categoryLabel: 'Özel Lüks Villa',
    summary:
      'Geniş panoramik cam açıklıklar için Artos kaldır-sür sistemleri ve ısı yalıtımlı pencere-kapı çözümleri.',
    systems: ['Artos SAT 120', 'Hekla WAT 63'],
    imageUrl: '/images/arch-10.jpg',
    imageAlt: 'Urumiye Villa Projesi Referansı',
    caseStudy: {
      architecturalChallenge:
        'Karasal iklimin kış soğuklarına karşı yüksek termal bariyerli büyük sürme açıklıkların sağlanması.',
      engineeringSolution:
        '24 mm polyamid ısı bariyerli SAT 120 ve 90° köşeli geçiş detaylarıyla tam iklim yalıtımı sağlandı.',
      areaOrScale: 'Özel Tasarım Villa',
      year: '2024',
      windResistance: 'Çift Yalıtım Contalı',
      acousticRating: '36 mm Isıcam Uyumlu',
    },
  },
  {
    id: 'kakh-lidoma',
    title: 'Kakh Lidoma',
    locationCode: 'Turizm Tesisi',
    locationLabel: 'Kakh Lidoma Kompleksi',
    metricBadge: 'Otel & Resort',
    category: 'hotel',
    categoryLabel: 'Turizm & Konaklama Projesi',
    summary:
      'Dört mevsim termal konfor sunan Nepal katlanır kapı sistemleri ve Bromo cam cephe uygulamaları.',
    systems: ['Bromo CWA50', 'Nepal FAT 70'],
    imageUrl: '/images/arch-15.jpg',
    imageAlt: 'Kakh Lidoma Turizm Tesisi Referans Projesi',
    caseStudy: {
      architecturalChallenge:
        'Ortak sosyal alanların ve restoran teraslarının yaz-kış esnek şekilde açılıp kapatılabilmesi.',
      engineeringSolution:
        '8 kanada kadar katlanabilen ısı bariyerli Nepal FAT 70 ve Bromo giydirme cephe serileri entegre edildi.',
      areaOrScale: 'Otel & Kongre Kompleksi',
      year: '2024',
      windResistance: 'Termal Yalıtımlı Akordeon',
      acousticRating: '16 mm Polyamid Bariyer',
    },
  },
];

export const GLOBAL_PROJECT_INVENTORY: ReferenceInventoryRow[] = [
  {
    project: 'Azerbaycan Havalimanı VIP Business Aviation',
    location: 'Bakü, Azerbaycan',
    system: 'Bromo CWA 50',
    segment: 'Havacılık & VIP Terminal',
  },
  {
    project: 'Mogadishu Havalimanı',
    location: 'Mogadişu, Somali',
    system: 'Bromo CWA 50',
    segment: 'Uluslararası Havalimanı',
  },
  {
    project: 'Tarım ve Orman Bakanlığı Ek Binası',
    location: 'İstanbul, Türkiye',
    system: 'Bromo CWA 50',
    segment: 'Kamu Binası',
  },
  {
    project: 'Trakya Üniversitesi Onkoloji Binası',
    location: 'Edirne, Türkiye',
    system: 'Ural SA 65',
    segment: 'Sağlık & Üniversite',
  },
  {
    project: 'İstwest',
    location: 'İstanbul, Türkiye',
    system: 'Bromo CWA 50',
    segment: 'Karma Konut & Ticari',
  },
  {
    project: 'NEF Kağıthane',
    location: 'İstanbul, Türkiye',
    system: 'Bromo CWA 50 & Kompozit Panel',
    segment: 'Rezidans & Ofis',
  },
  {
    project: 'Önay Life',
    location: 'İstanbul, Türkiye',
    system: 'Hekla WA 55',
    segment: 'Konut & Ticari',
  },
  {
    project: 'Ataköy Suits',
    location: 'İstanbul, Türkiye',
    system: 'Artos SAT 120LS',
    segment: 'Rezidans & Suit',
  },
  {
    project: 'SEV Amerikan Koleji',
    location: 'İstanbul, Türkiye',
    system: 'Artos SAT 120LS',
    segment: 'Eğitim Kampüsü',
  },
  {
    project: 'Göktürk Konutları',
    location: 'İstanbul, Türkiye',
    system: 'Hekla WAT 63',
    segment: 'Lüks Konut',
  },
  {
    project: 'Fall Residence & Sylla Residence',
    location: 'Dakar, Senegal',
    system: 'Mimari Cephe & Doğrama',
    segment: 'Uluslararası Konut',
  },
  {
    project: 'Résidence Aréna',
    location: 'Nouakchott, Moritanya',
    system: 'Mimari Alüminyum Sistemler',
    segment: 'Uluslararası Konut',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    badge: 'Ham Madde Kontrolü',
    title: 'Billet & Alaşım',
    description:
      'Birincil kalite EN AW-6063 ve EN AW-6060 alaşımlı alüminyum billetlerin spektrometrik laboratuvar analizleri.',
    footerTag: 'EN AW-6063 / 6060',
  },
  {
    step: '02',
    badge: 'Robotik Pres',
    title: 'Hassas Ekstrüzyon',
    description:
      'Entegre ekstrüzyon pres hatlarında yüksek kalıp hassasiyetiyle profil çekimi ve termik yaşlandırma.',
    footerTag: '23.000+ Ton Sevkiyat',
  },
  {
    step: '03',
    badge: 'RAL & Ahşap Transfer',
    title: 'Yüzey İşlem',
    description:
      'Tüm RAL renklerinde elektrostatik toz boya, eloksal kaplama ve Ahşap Transfer Atölyesi ile özel yüzeyler.',
    footerTag: 'Qualanod & Qualicoat',
  },
  {
    step: '04',
    badge: '5-Eksen CNC',
    title: 'Mekanik İşleme',
    description:
      '5 eksenli CNC profil işleme merkezlerinde milimetrik delik, kanal açma ve köşe takoz montaj hazırlığı.',
    footerTag: 'Mikron Seviyesinde Hassasiyet',
  },
  {
    step: '05',
    badge: 'Sistem Evi Güvencesi',
    title: 'Statik & Süpervizörlük',
    description:
      'Yerinde keşif, statik hesaplamalar, detay çizimleri ve sahada teknik süpervizör desteği.',
    footerTag: '68 Ülkeye İhracat',
  },
];

export const CORPORATE_VALUES = [
  {
    eyebrow: 'DÜRÜSTLÜK & TAAHHÜT',
    title: 'Güvenilirlik',
    description:
      'Tüm iş süreçlerimizde şeffaf, etik ve güvenilir bir yaklaşım benimsiyoruz. Müşterilerimizle ve iş ortaklarımızla uzun vadeli karşılıklı güven ilişkisi kurmak kurumsal kültürümüzün temelidir.',
  },
  {
    eyebrow: 'MUKAVEMET & TASARIM',
    title: 'Dayanıklılık & Estetik',
    description:
      'Alüminyumun strüktürel mukavemetini estetik tasarımlarla birleştirerek, mimari sistemlerde üstün işlevselliği ve minimalist zarafeti kusursuz bir mimari dengede buluşturuyoruz.',
  },
  {
    eyebrow: 'STANDARTLAR & AKREDİTASYON',
    title: 'Kalite & Sertifikasyon',
    description:
      'İnce detayların büyük farklar yarattığı anlayışıyla 5 kıtada 68 farklı ülkede uluslararası kalite standartlarına uygun güvenilir ürünler sunuyoruz.',
  },
  {
    eyebrow: 'İNOVASYON & AR-GE',
    title: 'Ar-Ge ve Ür-Ge',
    description:
      'Teknolojiyi ve global mimari trendleri yakından takip ederek, yeni nesil sürme rayları, yüksek termal bariyerli doğrama profilleri ve solar outdoor sistemler geliştiriyoruz.',
  },
  {
    eyebrow: 'SÜRDÜRÜLEBİLİRLİK & ENERJİ',
    title: 'Çevreye Duyarlılık',
    description:
      'Geri dönüştürülebilir alüminyum ve güneş enerjisi üreten Solar Veranda / Solar Carport sistemleriyle karbon ayak izini azaltan sürdürülebilir çözümler sunuyoruz.',
  },
  {
    eyebrow: 'PROJE YÖNETİMİ',
    title: 'Uçtan Uca Destek',
    description:
      'Yerinde keşif, statik hesaplamalar, üretim koordinasyonu, sahada süpervizörlük ve teslimat sonrası teknik bakım planlamasıyla projenin her aşamasındayız.',
  },
  {
    eyebrow: 'KÜRESEL OPERASYON',
    title: '68 Ülkeye İhracat',
    description:
      '5 kıtada 68 farklı ülkede 8.950 müşterimize toplamda 23 bin tonun üzerinde alüminyum sistem ürünü ulaştırarak global arenada tercih edilen çözüm ortağı konumundayız.',
  },
  {
    eyebrow: 'BAYİ AĞI & SİNERJİ',
    title: 'Güçlü Ekip & Bayi Ağı',
    description:
      '2012 yılından bu yana Kayra Metal bünyesinde büyüyen bayi ağımız ve uzman mühendis kadromuzla her ölçekteki projede hızlı ve doğru sonuçlar üretiyoruz.',
  },
];

export const YOUTUBE_VIDEOS = [
  {
    id: 'fabrika-turu',
    category: 'Üretim & Ar-Ge',
    duration: '04:28',
    title: 'Kayra Metal & Amanos Sistem Entegre Alüminyum Üretim Tesisi',
    description:
      'Ekstrüzyon hatlarımızda ham maddeden mimari alüminyum ve outdoor sistemlere uzanan üretim serüveni.',
    thumbnailUrl: '/images/arch-16.jpg',
  },
  {
    id: 'artos-ruzgar',
    category: 'Mühendislik & Test',
    duration: '03:15',
    title: 'Artos Minimalist Sürme & SAT 120 Kaldır-Sür Sistemleri',
    description:
      '400 kg taşıma kapasiteli kaldır-sür mekanizmaları ve 90° köşeli eşiksiz uygulama detayları.',
  },
  {
    id: 'tornado-yagmur',
    category: 'Outdoor İnovasyon',
    duration: '02:40',
    title: 'Tornado 270 T-O Bioklimatik Pergola & Lamel Hareket Sistemi',
    description:
      '90° dönme ve arkaya toplanma hareketini eş zamanlı yapabilen dahili oluklu motorlu pergola.',
  },
  {
    id: 'toz-boya',
    category: 'Yüzey Teknolojisi',
    duration: '05:10',
    title: 'RAL Elektrostatik Toz Boya, Eloksal ve Ahşap Transfer Atölyesi',
    description:
      'İç-dış çift renk boyama ve ahşap desen transfer kaplama süreçleri.',
  },
];

export const CONTACT_FAQS = [
  {
    id: 'faq-1',
    question: 'Proje Yönetimi kapsamında hangi mühendislik hizmetlerini sunuyorsunuz?',
    answer:
      'Amanos Systems olarak yerinde keşif ve ihtiyaç analizi, sistem seçimi ve teknik modelleme, statik hesaplamalar ve teknik çizimler, üretim süreci takibi, sahada teknik danışmanlık (supervisor desteği) ve teslimat sonrası bakım planlaması hizmetleri sunuyoruz.',
  },
  {
    id: 'faq-2',
    question: 'Mimari sistem broşürleri, CAD kesitleri ve numune talepleri nasıl yapılır?',
    answer:
      'Tüm ürün ailelerimiz için teknik broşür ve kesit detaylarını ilgili sistem sayfalarından talep edebilir veya proje çizimlerinizi info@amanossystem.com adresine ileterek teknik ekibimizden sistem önerisi alabilirsiniz.',
  },
  {
    id: 'faq-3',
    question: 'Yurt dışı projeler için ihracat ve saha süpervizörlüğü sağlıyor musunuz?',
    answer:
      'Evet. Bugüne kadar 5 kıtada 68 farklı ülkede 8.950 müşteriye toplamda 23 bin tonun üzerinde ürün ulaştırdık. Etkin lojistik yönetimimiz ve sahada teknik süpervizör desteğimizle uluslararası projelerde de yanınızdayız.',
  },
  {
    id: 'faq-4',
    question: 'Yüzey işlem seçenekleriniz ve renk alternatifleriniz nelerdir?',
    answer:
      'Tüm mimari ve outdoor serilerimiz Tüm RAL renklerinde elektrostatik toz boya (mat, parlak, efekt), eloksal ve Ahşap Transfer Atölyemizde ahşap desenli toz boya seçenekleriyle, birçok seride ise iç-dış çift renk olarak üretilebilmektedir.',
  },
];
