'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  PhoneCall,
  Mail,
  Timer,
  Clock,
  MapPin,
  Factory,
  Navigation,
  Phone,
  CalendarCheck,
  DraftingCompass,
  Globe2,
  Handshake,
  BadgeCheck,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  LocateFixed,
} from 'lucide-react';
import { CONTACT_FAQS } from '@/data/amanosData';
import { ArchImage } from './ArchImage';
import { cn } from '@/lib/utils';

export function IletisimView() {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');
  const [mathAnswer, setMathAnswer] = useState('');
  const [mathError, setMathError] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (Number(mathAnswer.trim()) !== 26) {
      setMathError(true);
      setFormSuccess(false);
      return;
    }
    setMathError(false);
    setFormSuccess(true);
  };

  return (
    <div className="flex flex-col w-full bg-[#f7f9fb]">
      {/* 1. Compact Dark Hero Section */}
      <section className="relative w-full bg-[#121414] text-white pt-32 pb-16 overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/50 text-sm">
            <Link href="/" className="hover:text-white transition-colors">
              Anasayfa
            </Link>
            <span>/</span>
            <span className="text-white font-medium">İletişim &amp; Lokasyonlar</span>
          </nav>

          <div className="flex flex-col gap-3 max-w-4xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/80">
              GLOBAL BAĞLANTI &amp; PROJE DESTEK AĞI
            </span>
            <h1 className="text-3xl md:text-5xl font-semibold text-white tracking-tight text-balance">
              Projeleriniz İçin Doğrudan Mühendislik &amp; İletişim Hattı
            </h1>
            <p className="text-base md:text-lg text-white/70 max-w-3xl leading-relaxed">
              Amanos Sistem Genel Merkezi, entegre ekstrüzyon fabrikamız ve bölge
              temsilciliklerimizle mimari vizyonunuza teknik, statik ve ticari destek sağlıyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <div className="bg-white/[0.04] border border-white/10 backdrop-blur-md p-4 rounded-lg flex items-center gap-3.5">
              <div className="w-10 h-10 rounded bg-white/10 flex items-center justify-center shrink-0">
                <PhoneCall className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-white/50">
                  Santral &amp; Proje
                </span>
                <a
                  href="tel:+902124520050"
                  className="text-sm font-medium text-white hover:text-white/80 transition-colors truncate tabular-nums"
                >
                  +90 (0212) 452 00 50
                </a>
              </div>
            </div>

            <div className="bg-white/[0.04] border border-white/10 backdrop-blur-md p-4 rounded-lg flex items-center gap-3.5">
              <div className="w-10 h-10 rounded bg-white/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-white/50">
                  Resmi İletişim
                </span>
                <a
                  href="mailto:info@amanossystem.com"
                  className="text-sm font-medium text-white hover:text-white/80 transition-colors truncate"
                >
                  info@amanossystem.com
                </a>
              </div>
            </div>

            <div className="bg-white/[0.04] border border-white/10 backdrop-blur-md p-4 rounded-lg flex items-center gap-3.5">
              <div className="w-10 h-10 rounded bg-white/10 flex items-center justify-center shrink-0">
                <Timer className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-white/50">
                  Mühendislik Dönüşü
                </span>
                <span className="text-sm font-medium text-white">Maksimum 24 Saat</span>
              </div>
            </div>

            <div className="bg-white/[0.04] border border-white/10 backdrop-blur-md p-4 rounded-lg flex items-center gap-3.5">
              <div className="w-10 h-10 rounded bg-white/10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-white/50">
                  Mesai Saatleri
                </span>
                <span className="text-sm font-medium text-white tabular-nums">
                  Hafta İçi: 08:30 - 18:00
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Primary Locations Section */}
      <section className="w-full py-12 bg-[#f7f9fb]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="w-6 h-0.5 bg-slate-900" />
                <span className="text-[11px] uppercase tracking-widest text-[#505f76] font-semibold">
                  Tesislerimiz &amp; Merkezlerimiz
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-medium text-slate-900">
                İki Stratejik Güç Merkezi
              </h2>
            </div>
            <p className="text-sm lg:text-base text-slate-600 max-w-md">
              İstanbul mimari proje ofisi ve Kırklareli 35.000 m² entegre üretim tesisimiz ile
              projenizin her fazında kesintisiz teknik destek.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Card 1: Istanbul HQ & Showroom */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 lg:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] text-[#505f76] uppercase tracking-widest font-semibold block">
                      Genel Merkez &amp; Showroom
                    </span>
                    <h3 className="text-2xl lg:text-3xl text-slate-900 font-medium mt-0.5">
                      İstanbul Proje Ofisi
                    </h3>
                  </div>
                  <span className="text-[11px] text-slate-700 font-semibold tracking-wider uppercase">
                    TR / IST
                  </span>
                </div>

                <div className="relative w-full h-56 rounded-lg overflow-hidden bg-slate-900">
                  <ArchImage
                    src="/images/arch-20.jpg"
                    alt="İstanbul Proje Ofisi & Showroom"
                    fallbackTitle="İstanbul Proje Ofisi"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white text-xs font-medium">
                    1:1 Mimari Numune Galerisi
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-5 h-5 text-[#505f76] shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-900">
                      Akçaburgaz, 592. Sk No:14/1, PK34522 Esenyurt, İstanbul, Türkiye
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-slate-600">
                    <span>
                      Mersis: <strong className="text-slate-900 font-medium tabular-nums">0540039627600001</strong>
                    </span>
                    <span>Proje &amp; Statik Analiz Bölümü</span>
                  </div>
                  <p className="text-xs text-slate-600 bg-[#f2f4f6] p-4 rounded-lg leading-relaxed">
                    Mimari danışmanlık, 1:1 ölçekli profil ve açılır sistem showroomu, statik
                    rüzgar yükü analizleri ve mock-up inceleme randevuları bu merkezimizde
                    yürütülmektedir.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://maps.google.com/?q=Akcaburgaz+592+Sk+No+14+Esenyurt+Istanbul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 text-white text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Yol Tarifi Al</span>
                </a>
                <a
                  href="tel:+902124520050"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#eceef0] text-slate-900 text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-slate-200 transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>(0212) 452 00 50</span>
                </a>
              </div>
            </div>

            {/* Card 2: Kırklareli Production Plant */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 lg:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] text-[#505f76] uppercase tracking-widest font-semibold block">
                      Entegre Ekstrüzyon &amp; Boya Tesisleri
                    </span>
                    <h3 className="text-2xl lg:text-3xl text-slate-900 font-medium mt-0.5">
                      Kırklareli Fabrika (Kayra Metal)
                    </h3>
                  </div>
                  <span className="text-[11px] text-slate-700 font-semibold tracking-wider uppercase">
                    TR / KLX
                  </span>
                </div>

                <div className="relative w-full h-56 rounded-lg overflow-hidden bg-slate-900">
                  <ArchImage
                    src="/images/arch-21.jpg"
                    alt="Kırklareli Entegre Üretim Tesisleri"
                    fallbackTitle="Kırklareli Entegre Üretim Tesisleri"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white text-xs font-medium tabular-nums">
                    35.000 m² Kapalı Entegre Alan
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <Factory className="w-5 h-5 text-[#505f76] shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-900">
                      Sarıcaali Küme Evler No: 311/1, 39750 Lüleburgaz / Kırklareli, Türkiye
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-slate-600">
                    <span>ift Rosenheim Test Laboratuvarı</span>
                    <span>Qualicoat Seaside Eloksal &amp; Boya</span>
                  </div>
                  <p className="text-xs text-slate-600 bg-[#f2f4f6] p-4 rounded-lg leading-relaxed">
                    Yıllık yüksek tonajlı alüminyum profil ekstrüzyonu, dikey toz boya, eloksal
                    banyoları, termal bariyer montajı ve global lojistik sevkiyat üssü.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://maps.google.com/?q=Saricaali+Kume+Evler+Luleburgaz+Kirklareli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 text-white text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Tesis Lokasyonunu Aç</span>
                </a>
                <a
                  href="mailto:fabrika@amanossystem.com"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#eceef0] text-slate-900 text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-slate-200 transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Fabrika Ziyaret Randevusu</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Department Contacts + Interactive Contact Form */}
      <section id="teklif" className="w-full py-12 bg-[#f2f4f6]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-[#505f76] font-semibold block">
                Doğrudan İrtibat
              </span>
              <h2 className="text-2xl lg:text-3xl font-medium text-slate-900 mt-1">
                Mimari &amp; Teknik Destek Departmanları
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Talebinizin doğrudan ilgili uzman mühendis veya ihracat yöneticisine ulaşması için
                departman e-posta adreslerimizi kullanabilirsiniz.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {[
                {
                  title: 'Mimari Çözümler & Statik Hesap',
                  email: 'proje@amanossystem.com',
                  icon: DraftingCompass,
                },
                {
                  title: 'İhracat & Global Operasyon',
                  email: 'export@amanossystem.com',
                  icon: Globe2,
                },
                {
                  title: 'Bayilik & Uygulayıcı Ortaklığı',
                  email: 'bayi@amanossystem.com',
                  icon: Handshake,
                },
                {
                  title: 'Kalite Güvence & Sertifikasyon',
                  email: 'kalite@amanossystem.com',
                  icon: BadgeCheck,
                },
              ].map((dept) => {
                const Icon = dept.icon;
                return (
                  <a
                    key={dept.email}
                    href={`mailto:${dept.email}`}
                    className="p-4 bg-white rounded-lg border border-slate-200 flex items-center justify-between group hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded bg-[#eceef0] flex items-center justify-center text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-900">{dept.title}</span>
                        <span className="text-xs text-[#505f76]">{dept.email}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#505f76] group-hover:translate-x-1 transition-transform" />
                  </a>
                );
              })}
            </div>

            {/* Map Visual Frame */}
            <div className="relative w-full h-64 rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
              <ArchImage
                src="/images/arch-22.png"
                alt="Esenyurt, Istanbul Merkez Ofis Harita Görünümü"
                fallbackTitle="41.0342° N, 28.6801° E"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-slate-950/20 pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <LocateFixed className="w-4 h-4 text-slate-900" />
                  <span className="text-slate-900 font-medium">
                    Esenyurt / İstanbul Merkez Ofis
                  </span>
                </div>
                <span className="text-[#505f76] font-mono tabular-nums">
                  41.0342° N, 28.6801° E
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 lg:p-10 flex flex-col gap-6">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-[#505f76] font-semibold block">
                Proje &amp; Teklif Talebi
              </span>
              <h3 className="text-2xl lg:text-3xl font-medium text-slate-900 mt-1">
                Bize Mesaj Gönderin
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Proje detaylarınızı, sistem tercihlerinizi veya sorularınızı iletin. Uzman
                kadromuz 24 saat içinde geri bildirim sağlasın.
              </p>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-600 font-medium">
                    Ad Soyad *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Ahmet Yılmaz"
                    className="h-11 px-4 rounded bg-[#f2f4f6] text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-600 font-medium">
                    Şirket / Mimarlık Ofisi
                  </label>
                  <input
                    type="text"
                    placeholder="Örn. Studio Mimarlık A.Ş."
                    className="h-11 px-4 rounded bg-[#f2f4f6] text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-600 font-medium">
                    E-Posta Adresi *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="isim@sirketiniz.com"
                    className="h-11 px-4 rounded bg-[#f2f4f6] text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-600 font-medium">
                    Telefon Numarası *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+90 (5XX) XXX XX XX"
                    className="h-11 px-4 rounded bg-[#f2f4f6] text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-600 font-medium">
                    Konu Seçimi *
                  </label>
                  <select
                    required
                    defaultValue=""
                    className="h-11 px-4 rounded bg-[#f2f4f6] text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900 cursor-pointer"
                  >
                    <option disabled value="">
                      Lütfen konu seçiniz
                    </option>
                    <option value="mimari-danismanlik">Mimari Proje Danışmanlığı</option>
                    <option value="teklif-statik">Teklif &amp; Statik Analiz Talebi</option>
                    <option value="urun-sistem">Ürün &amp; Sistem Bilgisi (BIM/CAD)</option>
                    <option value="bayilik">Bayilik Başvurusu</option>
                    <option value="fabrika-ziyaret">Fabrika &amp; Showroom Randevusu</option>
                    <option value="diger">Diğer Talepler</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-600 font-medium">
                    İlgilenilen Sistem (Opsiyonel)
                  </label>
                  <select className="h-11 px-4 rounded bg-[#f2f4f6] text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900 cursor-pointer">
                    <option value="">Tüm Sistemler / Kararsızım</option>
                    <option value="artos">Artos Sürme &amp; Kaldır-Sür Serisi</option>
                    <option value="bromo">Bromo Strüktürel Cephe Serisi</option>
                    <option value="hekla">Hekla Yüksek Yalıtımlı Kapı &amp; Pencere</option>
                    <option value="ural">Ural Çatı &amp; Işıklık Sistemleri</option>
                    <option value="nepal">Nepal Katlanır Kapı &amp; Pencere</option>
                    <option value="logan">Logan Giyotin Düşey Sürme</option>
                    <option value="outdoor">Outdoor Biyoklimatik &amp; Veranda</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider text-slate-600 font-medium">
                  Mesajınız / Proje Notları *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Projenizin konumu, yaklaşık metrajı, sistem beklentileri veya öğrenmek istediğiniz teknik ayrıntılar..."
                  className="p-4 rounded bg-[#f2f4f6] text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900 resize-y"
                />
              </div>

              {/* KVKK & Math Verification */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <label className="flex items-start gap-2.5 cursor-pointer select-none max-w-md">
                  <input required type="checkbox" className="mt-1 h-4 w-4 rounded text-slate-900" />
                  <span className="text-xs text-slate-600">
                    Kişisel verilerimin iletişim ve teknik bilgilendirme amacıyla işlenmesine
                    yönelik KVKK Aydınlatma Metni&apos;ni onaylıyorum.
                  </span>
                </label>

                <div className="flex items-center gap-2 shrink-0 bg-[#f2f4f6] px-4 py-1.5 rounded">
                  <span className="text-xs text-slate-900 font-medium tabular-nums">
                    11 + 15 =
                  </span>
                  <input
                    required
                    type="number"
                    value={mathAnswer}
                    onChange={(e) => setMathAnswer(e.target.value)}
                    placeholder="?"
                    aria-label="Güvenlik doğrulama toplamı"
                    className="w-16 h-8 text-center rounded bg-white text-slate-900 text-xs font-medium border border-slate-200 focus:outline-none focus:border-slate-900 tabular-nums"
                  />
                </div>
              </div>

              {mathError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Lütfen doğrulama toplamını (11 + 15 = 26) doğru giriniz.</span>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between flex-wrap gap-4">
                <span className="text-xs text-[#505f76]">
                  * Zorunlu alanlar. Bilgileriniz 3. şahıslarla paylaşılmaz.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-slate-900 text-white text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <span>Mesajı İlet / Gönder</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {formSuccess && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900 text-xs flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span>
                    Talebiniz başarıyla alınmıştır. İlgili mühendislik birimimiz en geç 24 saat
                    içinde tarafınıza ulaşacaktır.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* 4. FAQ Section */}
      <section id="sss" className="w-full py-16 bg-[#f7f9fb]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-10">
          <div className="flex flex-col gap-2 text-center max-w-2xl mx-auto">
            <span className="text-[11px] uppercase tracking-widest text-[#505f76] font-semibold">
              Destek &amp; Danışmanlık
            </span>
            <h2 className="text-3xl lg:text-4xl font-medium text-slate-900">
              Sıkça Sorulan Teknik Sorular
            </h2>
            <p className="text-sm lg:text-base text-slate-600">
              Mimarlar, mühendisler ve proje ortaklarımızdan gelen en yaygın sorulara yanıtlar.
            </p>
          </div>

          <div className="max-w-4xl mx-auto w-full flex flex-col gap-3">
            {CONTACT_FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl border border-slate-200 p-5 lg:p-6 flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <h3 className="text-base lg:text-lg text-slate-900 font-medium">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={cn(
                        'w-5 h-5 text-[#505f76] transition-transform duration-200 shrink-0',
                        isOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="pt-3 text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
