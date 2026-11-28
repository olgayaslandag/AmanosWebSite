'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Download,
  FileText,
  Check,
  Ruler,
  ShieldCheck,
  BookOpen,
  DraftingCompass,
  Box,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { ArchImage } from './ArchImage';
import { useSiteChrome } from './SiteChrome';
import { cn } from '@/lib/utils';

const TYPOLOGIES = [
  {
    id: 'tip-a',
    optionValue: 'SAT 120 (Tip A - 1 Sabit + 1 Hareketli)',
    title: 'Tip A (1 Sabit + 1 Hareketli)',
    description: '2 kanatlı tek yöne açılır standart konfigürasyon.',
    frameSpec: '2 Raylı Kasa (120 mm)',
  },
  {
    id: 'tip-d',
    optionValue: 'SAT 120 (Tip D - 2 Hareketli Kanat)',
    title: 'Tip D (2 Hareketli Kanat)',
    description: 'Her iki kanadın da bağımsız kayabildiği çift hareketli sistem.',
    frameSpec: '2 Raylı Kasa (120 mm)',
  },
  {
    id: 'tip-e',
    optionValue: 'SAT 120 (Tip E - 3 Raylı / 3 Kanatlı)',
    title: 'Tip E (3 Raylı / 3 Kanat)',
    description: '%66 net geçiş açıklığı sağlayan teleskopik 3 raylı çözüm.',
    frameSpec: '3 Raylı Kasa (184 mm)',
  },
  {
    id: 'tip-corner',
    optionValue: 'SAT 120 (90° Kolonsuz Köşe Birleşim)',
    title: '90° Kolonsuz Köşe Birleşim',
    description: 'Köşede dikey profil olmadan tamamen açılan kesintisiz teras.',
    frameSpec: 'Özel Köşe Profili',
  },
];

export function Sat120View() {
  const { triggerDownload } = useSiteChrome();
  const [selectedTypology, setSelectedTypology] = useState(TYPOLOGIES[0].optionValue);
  const [formSuccess, setFormSuccess] = useState(false);

  const handleSelectTypology = (optionValue: string) => {
    setSelectedTypology(optionValue);
    document.getElementById('teklif')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-full bg-white">
      {/* 1. Compact Architectural Hero Banner */}
      <section className="relative w-full min-h-[340px] pt-24 pb-12 overflow-hidden bg-slate-950 text-white flex flex-col justify-end">
        <ArchImage
          src="/images/hero-artos.jpg"
          alt="SAT 120 Kaldır-Sür Sistemi Mimari Arka Plan"
          fallbackTitle="SAT 120 KALDIR-SÜR SİSTEMİ"
          className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-900/90" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-3">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-white transition-colors">
              Anasayfa
            </Link>
            <span className="text-slate-600">/</span>
            <Link href="/sistemler" className="hover:text-white transition-colors">
              Mimari Sistemler
            </Link>
            <span className="text-slate-600">/</span>
            <Link href="/sistemler/artos" className="hover:text-white transition-colors">
              Artos Serisi
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-200 font-medium">SAT 120 Kaldır-Sür</span>
          </nav>

          <div className="flex flex-col gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest font-medium text-slate-400">
              <span>AĞIR HİZMET TİPİ KALDIR-SÜR SİSTEMİ · HEBE-SCHIEBE</span>
              <span aria-hidden="true">·</span>
              <span>ARTOS MİMARİ SERİSİ</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-white leading-tight">
                  SAT 120 Kaldır-Sür Sistemi
                </h1>
                <p className="text-sm md:text-base text-slate-300 max-w-3xl mt-2 leading-relaxed font-light">
                  400 kg&apos;a varan kanat ağırlıklarında parmak ucuyla akıcı hareket sağlayan,
                  üstün hava-su sızdırmazlığı ve yüksek statik dayanımı bir arada sunan amiral
                  gemisi mimari sürme çözümü.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="#dokumanlar"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-white text-slate-900 hover:bg-slate-100 text-xs uppercase tracking-wider font-semibold transition-all shadow-md"
                >
                  <Download className="w-4 h-4" />
                  <span>Teknik Katalog (PDF)</span>
                </a>
                <a
                  href="#teklif"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-transparent hover:bg-white/10 text-white border border-white/30 text-xs uppercase tracking-wider font-medium transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>Fiyat &amp; Statik Teklifi Al</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Performance Stats Bar */}
      <section className="w-full bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            <div className="flex flex-col pt-4 sm:pt-0 sm:px-4 first:pl-0">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-medium">
                Kanat Taşıma Kapasitesi
              </span>
              <div className="text-3xl lg:text-4xl font-normal text-slate-900 mt-1 tabular-nums">
                400 <span className="text-lg font-light text-slate-500">kg</span>
              </div>
              <span className="text-xs text-slate-500 mt-1">
                Gizli motor entegrasyonu ile 600 kg
              </span>
            </div>

            <div className="flex flex-col pt-4 sm:pt-0 sm:px-4">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-medium">
                Isı Yalıtım Performansı
              </span>
              <div className="text-3xl lg:text-4xl font-normal text-slate-900 mt-1 tabular-nums">
                Ud ≤ 1.3 <span className="text-base font-light text-slate-500">W/m²K</span>
              </div>
              <span className="text-xs text-slate-500 mt-1">24 mm Poliamid termal bariyerli</span>
            </div>

            <div className="flex flex-col pt-4 sm:pt-0 sm:px-4">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-medium">
                Hava Geçirgenliği
              </span>
              <div className="text-3xl lg:text-4xl font-normal text-slate-900 mt-1">Sınıf 4</div>
              <span className="text-xs text-slate-500 mt-1">EN 12207 laboratuvar onaylı</span>
            </div>

            <div className="flex flex-col pt-4 sm:pt-0 sm:px-4">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-medium">
                Su Sızdırmazlığı
              </span>
              <div className="text-3xl lg:text-4xl font-normal text-slate-900 mt-1">Sınıf 9A</div>
              <span className="text-xs text-slate-500 mt-1">
                EN 12208 yüksek basınç direnci (600 Pa)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Detail Engineering & 3-Step Motion Principle */}
      <section className="w-full py-20 bg-slate-50/60 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative w-full aspect-square rounded-2xl bg-white border border-slate-200/80 p-8 flex items-center justify-center overflow-hidden">
              <ArchImage
                src="/images/sat120-profile.jpg"
                alt="SAT 120 Kaldır-Sür Sistemi 3D Profil Kesiti"
                fallbackTitle="SAT 120 3D Profil Kesiti"
                variant="section"
                className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 mt-3 px-2">
              <span>Hassas Mühendislik &amp; Ağır Hizmet Tipi Bogie Arabaları</span>
              <span className="font-mono text-slate-500 tabular-nums">1:1 Strüktürel Ölçek</span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-600 font-semibold block mb-2">
                DETAY MÜHENDİSLİĞİ
              </span>
              <h2 className="text-2xl sm:text-3xl font-normal text-slate-900 tracking-tight">
                Mekanik Hassasiyet ve Hermetik Yalıtım
              </h2>
              <p className="text-slate-600 text-sm md:text-base mt-4 leading-relaxed">
                Geleneksel sürme sistemlerinde conta sürtünmesi büyük cam yüzeylerin hareketini
                zorlaştırır. SAT 120 kaldır-sür (Hebe-Schiebe) mekanizması, kanat ağırlığını mekanik
                bir avantaja dönüştürerek ağır cam bloklarının dahi parmak ucuyla zahmetsizce
                kaymasını sağlar.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  num: '01',
                  title: '180° Kol Hareketi',
                  text: 'Ergonomik kol çevrildiğinde krampon dişli mekanizma kanadı ray üzerinden 7 mm yukarı kaldırır.',
                },
                {
                  num: '02',
                  title: 'Sürtünmesiz Akış',
                  text: 'EPDM fitiller yüzeyden temassız konuma geçer. 400 kg yük paslanmaz bilyeli çelik raylar üzerinde sessizce süzülür.',
                },
                {
                  num: '03',
                  title: 'Hermetik Kilitleme',
                  text: 'Kanat kapatıldığında kendi ağırlığıyla tabana oturur, tüm çevre fitilleri preslenerek tam sızdırmazlık kilitlenir.',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="p-4 rounded-xl bg-white border border-slate-200/80 flex items-start gap-4"
                >
                  <span className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-semibold shrink-0 mt-0.5 tabular-nums">
                    {step.num}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{step.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-700 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-slate-900" />
                <span>24 mm Poliamid Termal Bariyer</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-slate-900" />
                <span>Sıfır Eşik (Zero-Threshold)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-slate-900" />
                <span>Anti-Lift Hırsızlık Kilidi</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. System Performance Matrix */}
      <section className="w-full py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-600 font-semibold block mb-2">
                TEKNİK PARAMETRELER
              </span>
              <h2 className="text-2xl sm:text-3xl font-normal text-slate-900 tracking-tight">
                Sistem Performans Matrisi
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Standart: TS EN 14351-1 · ift Rosenheim Onaylı
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-slate-900 pb-2 border-b border-slate-200 flex items-center gap-2">
                <Ruler className="w-5 h-5 text-slate-700" />
                <span>Boyutsal ve Mekanik Özellikler</span>
              </h3>
              <div className="divide-y divide-slate-100 text-sm">
                {[
                  ['Kasa Profil Derinliği (2 Raylı)', '120 mm'],
                  ['Kasa Profil Derinliği (3 Raylı)', '184 mm'],
                  ['Kanat Profil Genişliği', '50 mm / 56 mm opsiyonel'],
                  ['Orta Kenet Genişliği (Slim Interlock)', '42 mm'],
                  ['Maksimum Kanat Boyutu', '3000 mm × 3300 mm'],
                  ['Maksimum Kanat Ağırlığı', '400 kg (Manuel) / 600 kg (Motorlu)'],
                  ['Uygulanabilir Cam Kalınlığı', '24 mm – 42 mm'],
                ].map(([label, value]) => (
                  <div key={label} className="py-3 flex justify-between items-center gap-4">
                    <span className="text-slate-600">{label}</span>
                    <span className="font-medium text-slate-900 text-right tabular-nums">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-semibold text-slate-900 pb-2 border-b border-slate-200 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-slate-700" />
                <span>Yalıtım ve Test Değerleri</span>
              </h3>
              <div className="divide-y divide-slate-100 text-sm">
                {[
                  ['Profil Isı Yalıtım Değeri (Uf)', '1.8 – 2.4 W/m²K'],
                  ['Toplam Sistem Yalıtımı (Uw)', '≤ 1.3 W/m²K (Ug=0.6 ile)'],
                  ['Hava Geçirgenliği', 'Class 4 (EN 12207)'],
                  ['Su Sızdırmazlığı', 'Class 9A (EN 12208)'],
                  ['Rüzgar Yükü Dayanımı', 'Class C3 / B4 (EN 12210)'],
                  ['Hırsızlık Direnci', 'RC2 / RC3 (DIN EN 1627)'],
                  ['Ses Yalıtım Kapasitesi (Rw)', 'Rw = 42 dB (Akustik Cam ile)'],
                ].map(([label, value]) => (
                  <div key={label} className="py-3 flex justify-between items-center gap-4">
                    <span className="text-slate-600">{label}</span>
                    <span className="font-medium text-slate-900 text-right tabular-nums">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Opening Typologies (Interactive Architectural Line Diagrams) */}
      <section className="w-full py-20 bg-slate-50/60 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-10">
          <div>
            <span className="text-xs uppercase tracking-widest text-slate-600 font-semibold block mb-2">
              MİMARİ ESNEKLİK
            </span>
            <h2 className="text-2xl sm:text-3xl font-normal text-slate-900 tracking-tight">
              SAT 120 Açılım Tipolojileri
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Geniş teras ve cephe açıklıklarına uygun tek ray, çift ray, 3 raylı veya köşe
              birleşimli varyasyonlar. Teklif formunda seçmek için bir tipolojiye tıklayın.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TYPOLOGIES.map((item, idx) => {
              const active = selectedTypology === item.optionValue;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTypology(item.optionValue)}
                  className={cn(
                    'text-left p-6 rounded-xl bg-white border flex flex-col justify-between transition-all cursor-pointer',
                    active
                      ? 'border-slate-900 ring-1 ring-slate-900'
                      : 'border-slate-200/80 hover:border-slate-300'
                  )}
                >
                  <div>
                    <div className="w-full h-28 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center p-3 mb-4">
                      {idx === 0 && (
                        <svg className="w-full h-16 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 200 80">
                          <rect fill="none" height="60" rx="2" strokeWidth="1.5" width="180" x="10" y="10" />
                          <rect fill="none" height="52" strokeWidth="1.5" width="84" x="14" y="14" />
                          <line opacity="0.3" stroke="currentColor" strokeDasharray="2 2" strokeWidth="0.75" x1="14" x2="98" y1="14" y2="66" />
                          <line opacity="0.3" stroke="currentColor" strokeDasharray="2 2" strokeWidth="0.75" x1="14" x2="98" y1="66" y2="14" />
                          <rect fill="none" height="52" strokeWidth="2" width="84" x="102" y="14" />
                          <line strokeWidth="1.5" x1="165" x2="125" y1="40" y2="40" />
                          <polyline points="135,35 125,40 135,45" strokeWidth="1.5" />
                        </svg>
                      )}
                      {idx === 1 && (
                        <svg className="w-full h-16 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 200 80">
                          <rect fill="none" height="60" rx="2" strokeWidth="1.5" width="180" x="10" y="10" />
                          <rect fill="none" height="52" strokeWidth="1.5" width="84" x="14" y="14" />
                          <line strokeWidth="1.5" x1="35" x2="75" y1="40" y2="40" />
                          <polyline points="65,35 75,40 65,45" strokeWidth="1.5" />
                          <rect fill="none" height="52" strokeWidth="1.5" width="84" x="102" y="14" />
                          <line strokeWidth="1.5" x1="165" x2="125" y1="40" y2="40" />
                          <polyline points="135,35 125,40 135,45" strokeWidth="1.5" />
                        </svg>
                      )}
                      {idx === 2 && (
                        <svg className="w-full h-16 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 200 80">
                          <rect fill="none" height="60" rx="2" strokeWidth="1.5" width="180" x="10" y="10" />
                          <rect fill="none" height="52" strokeWidth="1.5" width="56" x="14" y="14" />
                          <rect fill="none" height="52" strokeWidth="1.5" width="56" x="72" y="14" />
                          <line strokeWidth="1.5" x1="82" x2="118" y1="40" y2="40" />
                          <polyline points="92,35 82,40 92,45" strokeWidth="1.5" />
                          <rect fill="none" height="52" strokeWidth="1.5" width="56" x="130" y="14" />
                          <line strokeWidth="1.5" x1="140" x2="176" y1="40" y2="40" />
                          <polyline points="150,35 140,40 150,45" strokeWidth="1.5" />
                        </svg>
                      )}
                      {idx === 3 && (
                        <svg className="w-full h-16 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 200 80">
                          <path d="M 20 70 L 20 20 L 100 20" strokeWidth="1.5" />
                          <path d="M 100 20 L 180 20 L 180 70" strokeDasharray="3 3" strokeWidth="1.5" />
                          <circle cx="100" cy="20" fill="currentColor" r="3.5" />
                          <line strokeWidth="1.5" x1="85" x2="55" y1="20" y2="20" />
                          <polyline points="65,15 55,20 65,25" strokeWidth="1.5" />
                        </svg>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-1">{item.description}</p>
                  </div>
                  <span className="text-[11px] text-slate-500 mt-4 pt-3 border-t border-slate-100 block tabular-nums">
                    {item.frameSpec}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Technical Documentation & CAD/BIM Downloads */}
      <section className="w-full py-20 bg-white border-b border-slate-200" id="dokumanlar">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-600 font-semibold block mb-2">
                MİMARLAR &amp; MÜHENDİSLER İÇİN
              </span>
              <h2 className="text-2xl sm:text-3xl font-normal text-slate-900 tracking-tight">
                Teknik Dokümantasyon &amp; CAD Kütüphanesi
              </h2>
            </div>
            <span className="text-xs text-slate-500 tabular-nums">Versiyon 2025.1</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'SAT 120 Sistem Kataloğu',
                desc: 'Detay çizimleri ve montaj rehberi.',
                meta: 'PDF · 14.8 MB',
                icon: BookOpen,
              },
              {
                title: '2D CAD Kesit Paftaları',
                desc: 'Kasa, kanat ve hemzemin zemin detayları.',
                meta: 'DWG / DXF · 28.4 MB',
                icon: DraftingCompass,
              },
              {
                title: 'BIM Revit Modelleri',
                desc: 'Parametrik Revit aileleri (LOD 350).',
                meta: 'RFA / IFC · 45.1 MB',
                icon: Box,
              },
              {
                title: 'Teknik Şartname Metni',
                desc: 'Mimari proje ve ihale şartname taslağı.',
                meta: 'DOCX · 2.2 MB',
                icon: FileText,
              },
            ].map((doc) => {
              const Icon = doc.icon;
              return (
                <button
                  key={doc.title}
                  type="button"
                  onClick={() => triggerDownload(doc.title, doc.meta)}
                  className="text-left p-6 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 transition-all flex flex-col justify-between group cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <Icon className="w-7 h-7 text-slate-700 group-hover:text-slate-900" />
                    <Download className="w-5 h-5 text-slate-400 group-hover:translate-y-0.5 transition-transform" />
                  </div>
                  <div className="mt-8">
                    <h4 className="text-sm font-semibold text-slate-900">{doc.title}</h4>
                    <p className="text-xs text-slate-500 mt-1">{doc.desc}</p>
                    <span className="text-[11px] text-slate-500 block mt-3 font-mono tabular-nums">
                      {doc.meta}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Quote & Static Analysis Form */}
      <section className="w-full py-20 bg-slate-50" id="teklif">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-600 font-semibold block mb-2">
                MİMARİ DANIŞMANLIK
              </span>
              <h2 className="text-2xl sm:text-3xl font-normal text-slate-900 tracking-tight">
                Projeniz İçin Teklif Alın
              </h2>
              <p className="text-slate-600 text-sm md:text-base mt-3 leading-relaxed">
                Açıklık ölçülerinizi, rüzgar basıncı beklentilerinizi veya cam kombinasyonunuzu
                iletin; teknik ofisimiz 24 saat içinde kesit önerisi ve maliyet çalışması sunsun.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-200 text-sm text-slate-600">
              <div className="flex justify-between items-center py-1">
                <span>Proje Danışma Hattı</span>
                <span className="font-medium text-slate-900 tabular-nums">+90 (212) 800 00 00</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span>Mühendislik Departmanı</span>
                <span className="font-medium text-slate-900">proje@amanos.com.tr</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span>Teklif Geri Dönüş</span>
                <span className="font-medium text-slate-900">24 Saat İçinde</span>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-900 uppercase tracking-wider block mb-1">
                Showroom &amp; Uygulama Numuneleri
              </span>
              İstanbul Esenyurt ve Bodrum showroomlarımızda SAT 120 ve Artos serisinin 1:1 ölçekli
              çalışan numunelerini yerinde inceleyebilirsiniz.
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-2xl border border-slate-200">
            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                setFormSuccess(true);
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider font-medium text-slate-600">
                    Ad Soyad / Yetkili *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Mimar Ahmet Yılmaz"
                    className="h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-md focus:border-slate-900 focus:bg-white focus:outline-none text-sm text-slate-900 transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider font-medium text-slate-600">
                    E-Posta Adresi *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="ornek@mimarlik.com"
                    className="h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-md focus:border-slate-900 focus:bg-white focus:outline-none text-sm text-slate-900 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider font-medium text-slate-600">
                    Telefon Numarası *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+90 5xx xxx xx xx"
                    className="h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-md focus:border-slate-900 focus:bg-white focus:outline-none text-sm text-slate-900 transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider font-medium text-slate-600">
                    Açılım Tipolojisi
                  </label>
                  <select
                    value={selectedTypology}
                    onChange={(e) => setSelectedTypology(e.target.value)}
                    className="h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-md focus:border-slate-900 focus:bg-white focus:outline-none text-sm text-slate-900 transition-colors"
                  >
                    {TYPOLOGIES.map((t) => (
                      <option key={t.id} value={t.optionValue}>
                        {t.optionValue}
                      </option>
                    ))}
                    <option value="Mühendislik Önerisi İstiyorum">
                      Mühendislik Önerisi İstiyorum
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider font-medium text-slate-600">
                    Proje Türü / Lokasyon
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: Müstakil Villa / Bodrum"
                    className="h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-md focus:border-slate-900 focus:bg-white focus:outline-none text-sm text-slate-900 transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider font-medium text-slate-600">
                    Tahmini Açıklık / Ölçüler
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: 6000 x 3000 mm"
                    className="h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-md focus:border-slate-900 focus:bg-white focus:outline-none text-sm text-slate-900 transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider font-medium text-slate-600">
                  Proje Notları
                </label>
                <textarea
                  rows={3}
                  placeholder="Rüzgar yükü hesabı, akustik cam gereksinimi veya eşik detaylarına dair özel notlar..."
                  className="p-3.5 bg-slate-50 border border-slate-200 rounded-md focus:border-slate-900 focus:bg-white focus:outline-none text-sm text-slate-900 transition-colors resize-none"
                />
              </div>

              <label className="flex items-center gap-2 pt-1 text-xs text-slate-500 cursor-pointer">
                <input required type="checkbox" className="rounded border-slate-300 text-slate-900" />
                <span>
                  Kişisel verilerimin teknik teklif hazırlanması kapsamında işlenmesini onaylıyorum.
                </span>
              </label>

              <button
                type="submit"
                className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs uppercase tracking-wider rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Teklif ve Statik Rapor Talebini Gönder</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {formSuccess && (
                <div className="p-4 rounded-md bg-emerald-50 text-emerald-800 text-xs border border-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Talebiniz teknik ofisimize başarıyla iletildi. En kısa sürede sizinle iletişime
                    geçilecektir.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
