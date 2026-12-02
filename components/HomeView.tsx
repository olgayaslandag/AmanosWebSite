'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Play,
  X,
  Youtube,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  HERO_SLIDES,
  ARCHITECTURAL_SERIES,
  OUTDOOR_SYSTEMS,
  PROCESS_STEPS,
  YOUTUBE_VIDEOS,
  REFERENCE_PROJECTS,
} from '@/data/amanosData';
import { ArchImage } from './ArchImage';
import { cn } from '@/lib/utils';

export function HomeView() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [activeVideo, setActiveVideo] = useState<(typeof YOUTUBE_VIDEOS)[number] | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[slideIndex];
  const featuredMimari = ARCHITECTURAL_SERIES.slice(0, 4);
  const featuredOutdoor = OUTDOOR_SYSTEMS.slice(0, 3);

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%' }),
    center: { x: 0 },
    exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%' }),
  };

  // Hero copy fades out, then the incoming copy fades in while rising.
  const contentVariants = {
    enter: { opacity: 0, y: 24 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0 },
  };

  const goToSlide = (index: number) => {
    setDirection(index > slideIndex ? 1 : -1);
    setSlideIndex(index);
  };

  const handleNext = () => {
    setDirection(1);
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };
  const handlePrev = () => {
    setDirection(-1);
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <div className="flex flex-col w-full bg-white">
      {/* 1. Full-Screen Architectural Series Hero Slider */}
      <section
        className="relative w-full h-[100dvh] min-h-[640px] overflow-hidden bg-slate-950 flex items-center justify-center"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentSlide.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            <ArchImage
              src={currentSlide.imageUrl}
              alt={currentSlide.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
              fallbackTitle={currentSlide.title}
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-black/40" />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={currentSlide.id}
            variants={contentVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col justify-center items-start px-6 lg:px-10 text-left w-full max-w-[1440px] mx-auto pt-16"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-white/90 font-medium mb-4 border-b border-white/25 pb-2">
              {currentSlide.eyebrow}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl text-white mb-4 font-semibold tracking-tight leading-tight text-balance max-w-3xl">
              {currentSlide.title}
            </h1>
            <p className="text-slate-200 text-sm md:text-base max-w-2xl mb-8 font-normal leading-relaxed">
              {currentSlide.description}
            </p>
            <Link
              href={currentSlide.ctaHref}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-slate-900 text-xs uppercase tracking-wider hover:bg-slate-100 transition-all font-semibold rounded shadow-xl whitespace-nowrap"
            >
              <span>{currentSlide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Controls */}
        <div className="absolute bottom-10 left-0 right-0 z-20 max-w-[1440px] mx-auto px-6 lg:px-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`${s.title} slaytına git`}
                onClick={() => goToSlide(idx)}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                  idx === slideIndex ? 'w-8 bg-white' : 'w-3 bg-white/40 hover:bg-white/70'
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Önceki Slayt"
              className="p-2 text-white/80 hover:text-white transition-colors duration-200 flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Sonraki Slayt"
              className="p-2 text-white/80 hover:text-white transition-colors duration-200 flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-7 h-7" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Architectural Systems Grid Section */}
      <section className="w-full py-16 bg-[#f8fafc]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-600 font-semibold block mb-1.5">
                MİMARİ ÇÖZÜMLER
              </span>
              <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight">
                MİMARİ SİSTEMLER
              </h2>
            </div>
            <p className="text-slate-600 text-sm md:text-base max-w-md font-normal">
              Yapılarınızın estetik ve mühendislik değerini artıran yüksek performanslı alüminyum
              profil sistemleri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredMimari.map((series) => (
              <Link
                key={series.id}
                href={series.href}
                className="group relative h-96 bg-white rounded-lg overflow-hidden flex flex-col justify-end p-5 border border-slate-200 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300"
              >
                <ArchImage
                  src={series.imageUrl}
                  alt={series.imageAlt}
                  fallbackTitle={series.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[11px] font-semibold text-slate-200 tracking-wider uppercase block">
                    {series.categoryLabel}
                  </span>
                  <h3 className="text-xl font-semibold text-white mt-1.5">{series.name}</h3>
                  <span className="inline-flex items-center gap-1 text-slate-200 group-hover:text-white mt-2 text-xs font-medium transition-colors">
                    <span>Detaylar</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Outdoor Systems Section */}
      <section id="outdoor" className="w-full py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-600 font-semibold block mb-1.5">
                DIŞ MEKAN YAŞAM ALANLARI
              </span>
              <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight">
                OUTDOOR SİSTEMLER
              </h2>
            </div>
            <p className="text-slate-600 text-sm md:text-base max-w-md font-normal">
              Doğayla uyumlu, iklim kontrollü ve dayanıklı dış mekan mimari çözümleri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredOutdoor.map((sys) => (
              <Link
                key={sys.id}
                href={sys.href}
                className="group relative h-[420px] bg-slate-900 rounded-lg overflow-hidden flex flex-col justify-end p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300"
              >
                <ArchImage
                  src={sys.imageUrl}
                  alt={sys.imageAlt}
                  fallbackTitle={sys.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[11px] font-semibold text-slate-200 tracking-wider uppercase block">
                    {sys.categoryLabel}
                  </span>
                  <h3 className="text-2xl font-semibold text-white mt-1.5">{sys.name}</h3>
                  <p className="text-slate-300 text-xs md:text-sm mt-1.5 leading-relaxed">
                    {sys.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Corporate / Ar-Ge Section */}
      <section className="w-full py-16 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          <div className="flex flex-col justify-center">
            <span className="text-xs uppercase tracking-widest text-slate-600 font-semibold block mb-2">
              HAKKIMIZDA &amp; KURUMSAL GÜÇ
            </span>
            <h2 className="text-2xl md:text-3xl text-slate-900 mb-4 font-semibold tracking-tight text-balance">
              İleri Mühendislik ve 30 Yıllık Alüminyum Uzmanlığı
            </h2>
            <p className="text-slate-600 text-base mb-3 leading-relaxed">
              Amanos Sistem, entegre ekstrüzyon tesisleri ve yüksek
              teknolojik altyapısıyla mimari alüminyum ve inovatif outdoor çözümlerinde dünya
              standartlarında üretim yapmaktadır.
            </p>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              Estetikle mühendisliği buluşturan sürme, cephe, bioklimatik pergola ve kış bahçesi
              sistemlerimizle modern mimarinin sınırlarını geleceğe taşıyoruz.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-lg bg-white border border-slate-200">
                <h4 className="text-2xl font-bold text-slate-900 tabular-nums">100%</h4>
                <p className="text-xs text-slate-700 uppercase font-semibold mt-0.5">
                  Yerli Üretim &amp; Tasarım
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Entegre tesislerde yerli sermaye gücü
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white border border-slate-200">
                <h4 className="text-2xl font-bold text-slate-900 tabular-nums">68</h4>
                <p className="text-xs text-slate-700 uppercase font-semibold mt-0.5">
                  Küresel İhracat Ülkesi
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  5 kıtada 8.950 müşteri &amp; 23.000+ ton sevkiyat
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white border border-slate-200">
                <h4 className="text-2xl font-bold text-slate-900 tabular-nums">35.000 m²</h4>
                <p className="text-xs text-slate-700 uppercase font-semibold mt-0.5">
                  Kapalı Üretim Alanı
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Robotik otomasyonlu ekstrüzyon hatları
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white border border-slate-200">
                <h4 className="text-2xl font-bold text-slate-900">ISO &amp; CE</h4>
                <p className="text-xs text-slate-700 uppercase font-semibold mt-0.5">
                  Uluslararası Sertifikasyon
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Qualicoat &amp; Qualanod onaylı kalite
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/kurumsal"
                className="inline-flex items-center gap-2 px-5 py-3 bg-slate-900 text-white text-xs uppercase tracking-wider hover:bg-slate-800 transition-all font-semibold rounded"
              >
                <span>Kurumsal Değerlerimiz</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/kurumsal#sistem-evi"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs uppercase tracking-wider transition-all font-semibold rounded"
              >
                <span>Entegre Üretim Tesisleri</span>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[420px] lg:h-full rounded-xl bg-slate-900 overflow-hidden border border-slate-200">
            <ArchImage
              src="/images/arch-16.jpg"
              alt="Advanced aluminum extrusion manufacturing plant with high precision machinery and robotic arms"
              fallbackTitle="Entegre Üretim Kampüsü"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-lg bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  Entegre Üretim Kampüsü
                </div>
                <div className="text-[11px] text-slate-600 tabular-nums">
                  Yıllık 25.000 ton alüminyum profil işleme kapasitesi
                </div>
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-700 whitespace-nowrap shrink-0">
                Endüstri 4.0
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Production Power & Methodology (5-Step Flow) */}
      <section className="w-full py-16 bg-white border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-600 font-semibold block mb-1.5">
                ÜRETİM GÜCÜ &amp; METODOLOJİ
              </span>
              <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight text-balance">
                Hammadde Ekstrüzyonundan Şantiye Montajına Entegre Akış
              </h2>
            </div>
            <p className="text-slate-600 text-sm md:text-base max-w-md font-normal">
              Amanos entegre tesislerinde en yüksek kalite standartlarında, sıfır toleransla
              yürütülen 5 aşamalı uçtan uca üretim disiplini.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#f8fafc] p-6 rounded-lg border border-slate-200 flex flex-col justify-between hover:border-slate-300 transition-colors group"
              >
                <div>
                  <span className="text-3xl font-bold text-slate-300 group-hover:text-slate-900 transition-colors block mb-3 tabular-nums">
                    {item.step}
                  </span>
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 block mb-2">
                    {item.badge}
                  </span>
                  <h3 className="text-base font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-200/70 flex items-center gap-1.5 text-[11px] text-slate-600 font-medium">
                  <Check className="w-3.5 h-3.5 text-slate-700 shrink-0" />
                  <span>{item.footerTag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured References Section */}
      <section className="w-full py-16 bg-white border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-600 font-semibold block mb-1.5">
                REFERANSLAR
              </span>
              <h2 className="text-2xl md:text-3xl text-slate-900 font-semibold tracking-tight">
                İlham Veren Prestijli Projeler
              </h2>
            </div>
            <p className="text-slate-600 text-sm md:text-base max-w-md font-normal">
              Dünyanın dört bir yanında yükselen simge yapılarda Amanos imzasını taşıyan mimari
              alüminyum ve outdoor çözümleri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[REFERENCE_PROJECTS[3], REFERENCE_PROJECTS[0]].map((proj) => (
              <Link
                key={proj.id}
                href="/referanslar"
                className="group relative h-[440px] rounded-lg overflow-hidden bg-slate-900 flex flex-col justify-end p-6 border border-slate-200 hover:border-slate-300 transition-all duration-300"
              >
                <ArchImage
                  src={proj.imageUrl}
                  alt={proj.imageAlt}
                  fallbackTitle={proj.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-[11px] uppercase font-semibold tracking-wider text-slate-200 mb-1.5">
                    <span>{proj.locationLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{proj.categoryLabel}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white">{proj.title}</h3>
                  <p className="text-xs md:text-sm text-slate-300 mt-1.5 line-clamp-2">
                    {proj.summary}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between">
                    <span className="text-[11px] text-slate-300 font-medium">
                      Mimari Çözüm: {proj.systems.join(' · ')}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-white font-semibold uppercase tracking-wider">
                      <span>Projeyi İncele</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/referanslar"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 text-xs uppercase tracking-wider transition-all font-semibold rounded"
            >
              <span>TÜM PROJE REFERANSLARINI İNCELE</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. YouTube Videos & Production Technology */}
      <section className="w-full py-16 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-600 font-semibold block mb-1.5">
                VİDEOLAR &amp; DİJİTAL İÇERİKLER
              </span>
              <h2 className="text-2xl md:text-3xl text-slate-900 font-semibold tracking-tight">
                Amanos YouTube Kanalı &amp; Üretim Gücü
              </h2>
            </div>
            <p className="text-slate-600 text-sm md:text-base max-w-md font-normal">
              Fabrikamızdaki son teknoloji ekstrüzyon süreçleri, test laboratuvarları, montaj
              kılavuzları ve proje tanıtım videolarımızı resmi YouTube kanalımızdan takip edin.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Featured Video */}
            <button
              type="button"
              onClick={() => setActiveVideo(YOUTUBE_VIDEOS[0])}
              className="lg:col-span-7 text-left group relative bg-slate-900 rounded-lg overflow-hidden border border-slate-200 flex flex-col justify-end min-h-[420px] cursor-pointer"
            >
              <ArchImage
                src={YOUTUBE_VIDEOS[0].thumbnailUrl || ''}
                alt="Amanos fabrika ve üretim tesisi turu video kapağı"
                fallbackTitle="Endüstri 4.0 Fabrika Turu"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />
              <div className="relative z-10 p-6">
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-wider font-medium text-slate-200 mb-2">
                  <span className="text-red-400 font-semibold">Öne Çıkan Video</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{YOUTUBE_VIDEOS[0].duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{YOUTUBE_VIDEOS[0].category}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-white leading-snug">
                  {YOUTUBE_VIDEOS[0].title}
                </h3>
                <p className="text-xs md:text-sm text-slate-300 mt-2 max-w-2xl line-clamp-2">
                  {YOUTUBE_VIDEOS[0].description}
                </p>
              </div>
            </button>

            {/* Right 3 Video Cards */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
              {YOUTUBE_VIDEOS.slice(1).map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="text-left bg-white p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-all flex items-center gap-3.5 group flex-1 cursor-pointer"
                >
                  <div className="w-20 h-16 rounded bg-slate-100 shrink-0 flex items-center justify-center border border-slate-200">
                    <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-[10px] text-slate-500 uppercase font-semibold tracking-wider mb-1">
                      <span>{vid.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{vid.duration}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-slate-900 group-hover:text-slate-700 transition-colors truncate">
                      {vid.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">{vid.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 p-6 rounded-xl bg-white border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-600 shrink-0">
                <Youtube className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-slate-900">
                  Amanos Sistem Resmi YouTube Kanalı
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Yeni ürün serileri, 3D mimari simülasyonlar ve montaj detayları her hafta yayında.
                </p>
              </div>
            </div>
            <a
              href="https://www.youtube.com/channel/UCHTq24eG3FvWzNyXa4ypNug"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-wider rounded transition-colors font-medium shrink-0 whitespace-nowrap"
            >
              <Youtube className="w-4 h-4" />
              <span>YouTube Kanalımıza Abone Olun</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Video Preview Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="bg-slate-950 text-white rounded-xl max-w-2xl w-full overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 flex items-center justify-between border-b border-white/10">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-slate-400">
                  {activeVideo.category} · {activeVideo.duration}
                </span>
                <h3 className="text-lg font-semibold mt-0.5">{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Kapat"
                className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed">{activeVideo.description}</p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <a
                  href="https://www.youtube.com/channel/UCHTq24eG3FvWzNyXa4ypNug"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold uppercase tracking-wider rounded transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                  <span>YouTube Kanalında İzle</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded cursor-pointer"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
