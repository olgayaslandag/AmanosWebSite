'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Download,
  BookOpen,
  DraftingCompass,
  Box,
  ShieldCheck,
  Thermometer,
  Droplets,
  Wind,
  Maximize2,
  Cpu,
  Layers,
  X,
  FileText,
} from 'lucide-react';
import {
  ArchitecturalSeries,
  OutdoorSystem,
  SeriesModelItem,
  ARCHITECTURAL_SERIES,
  OUTDOOR_SYSTEMS,
} from '@/data/amanosData';
import { ArchImage } from './ArchImage';
import { useSiteChrome } from './SiteChrome';
import { cn } from '@/lib/utils';

interface SystemDetailViewProps {
  system: ArchitecturalSeries | OutdoorSystem;
  kind: 'mimari' | 'outdoor';
}

function isArchitecturalSystem(
  item: ArchitecturalSeries | OutdoorSystem
): item is ArchitecturalSeries {
  return 'uf' in item.specs;
}

export function SystemDetailView({ system, kind }: SystemDetailViewProps) {
  const { openQuoteModal, triggerDownload } = useSiteChrome();
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<SeriesModelItem | null>(null);

  useEffect(() => {
    if (!selectedProduct) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct]);

  const categories = useMemo(() => {
    const map = new Map<string, { label: string; count: number }>();
    for (const model of system.models) {
      const existing = map.get(model.categoryKey);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(model.categoryKey, { label: model.categoryLabel, count: 1 });
      }
    }
    return Array.from(map.entries()).map(([key, info]) => ({
      key,
      label: info.label,
      count: info.count,
    }));
  }, [system.models]);

  const filteredModels = useMemo(() => {
    if (categoryFilter === 'all') return system.models;
    return system.models.filter((m) => m.categoryKey === categoryFilter);
  }, [system.models, categoryFilter]);

  const siblingSystems =
    kind === 'mimari'
      ? ARCHITECTURAL_SERIES.filter((s) => s.id !== system.id).slice(0, 4)
      : OUTDOOR_SYSTEMS.filter((s) => s.id !== system.id);

  const specCards = isArchitecturalSystem(system)
    ? [
        { label: 'Profil Isı İletimi (Uf)', value: system.specs.uf, icon: Thermometer },
        { label: 'Sistem Isı Yalıtımı (Uw)', value: system.specs.uw, icon: Thermometer },
        { label: 'Cam Kalınlığı Aralığı', value: system.specs.glazing, icon: Layers },
        { label: 'Su Sızdırmazlık Sınıfı', value: system.specs.waterTightness, icon: Droplets },
        { label: 'Hava Geçirgenliği', value: system.specs.airPermeability, icon: Wind },
        { label: 'Rüzgar Yükü Dayanımı', value: system.specs.windLoad, icon: ShieldCheck },
      ]
    : [
        { label: 'Maksimum Açıklık Kapasitesi', value: system.specs.maxSpan, icon: Maximize2 },
        { label: 'Su Tahliye Performansı', value: system.specs.drainage, icon: Droplets },
        { label: 'Otomasyon & Kontrol', value: system.specs.automation, icon: Cpu },
        { label: 'Rüzgar & Kar Yükü Dayanımı', value: system.specs.windResistance, icon: Wind },
      ];

  const gridClassName =
    filteredModels.length === 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch'
      : filteredModels.length === 3
        ? 'grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch'
        : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch';

  return (
    <div className="flex flex-col w-full bg-[#f7f9fb]">
      {/* 1. Compact Dark Hero Banner with Breadcrumb */}
      <section className="relative w-full h-[340px] overflow-hidden bg-[#121414] text-white flex flex-col justify-end">
        <ArchImage
          src={system.imageUrl}
          alt={system.imageAlt}
          fill
          priority
          sizes="100vw"
          fallbackTitle={system.name}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121414] via-black/60 to-black/70" />

        <div className="relative z-10 w-full px-6 lg:px-10 pb-8 pt-24 max-w-[1440px] mx-auto flex flex-col gap-2">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Anasayfa
            </Link>
            <span className="text-white/40">/</span>
            <Link
              href={kind === 'outdoor' ? '/sistemler?group=outdoor' : '/sistemler?group=mimari'}
              className="hover:text-white transition-colors"
            >
              {kind === 'outdoor' ? 'Outdoor Sistemler' : 'Mimari Sistemler'}
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white font-medium">{system.name}</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-4 pt-1">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-slate-300 font-semibold block mb-1">
                {system.categoryLabel}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white uppercase tracking-tight">
                {system.name}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-widest text-slate-300 pb-1 tabular-nums">
              <span>{system.models.length} ÜRÜN MODELİ</span>
              <span className="text-white/30">·</span>
              <span>{system.shortTag}</span>
              <span className="text-white/30">·</span>
              <span>AMANOS MÜHENDİSLİK</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. System Overview & Showcase */}
      <section className="w-full py-14 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold block mb-2">
                SİSTEM MİMARİSİ &amp; AVANTAJLAR
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
                {system.summary}
              </h2>
            </div>

            <p className="text-base lg:text-lg text-slate-600 leading-relaxed">
              {system.description}
            </p>

            <div className="space-y-2.5 pt-1">
              {system.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start gap-3 p-3.5 rounded-lg bg-[#f7f9fb] border border-slate-200/80"
                >
                  <ShieldCheck className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-800 leading-relaxed">{highlight}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openQuoteModal(system.name)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Bu Sistem İçin Teklif Al</span>
              </button>
              <a
                href="#urunler"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#eceef0] hover:bg-slate-200 text-slate-900 text-xs font-semibold uppercase tracking-wider rounded transition-colors"
              >
                <span>Ürün Modellerini İncele</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => triggerDownload(`${system.name} Teknik Kataloğu`, 'PDF')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Katalog (PDF)</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shadow-lg">
              <ArchImage
                src={system.imageUrl}
                alt={system.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                fallbackTitle={system.name}
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Series Product Catalog Showcase (Matching ArtosView) */}
      {system.models.length > 0 && (
        <section className="w-full py-14 bg-[#f7f9fb]" id="urunler">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold block mb-1">
                  {kind === 'outdoor' ? 'OUTDOOR ÜRÜN YELPAZESİ' : 'MİMARİ ÇÖZÜM YELPAZESİ'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-medium text-slate-900 uppercase tracking-tight">
                  {system.name} ÜRÜNLERİ
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  3D kesit görseli, teknik ölçüler ve detaylı şartname verileri için ürün kartına tıklayın.
                </p>
              </div>

              {categories.length > 1 ? (
                <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-lg border border-slate-200 self-start">
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('all')}
                    className={cn(
                      'px-3.5 py-2 rounded-md text-xs font-medium uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                      categoryFilter === 'all'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    )}
                  >
                    Tümü ({system.models.length})
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setCategoryFilter(cat.key)}
                      className={cn(
                        'px-3.5 py-2 rounded-md text-xs font-medium uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                        categoryFilter === cat.key
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      )}
                    >
                      {cat.label} ({cat.count})
                    </button>
                  ))}
                </div>
              ) : (
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold tabular-nums">
                  {system.models.length} ÜRÜN MODELİ
                </span>
              )}
            </div>

            {filteredModels.length === 1 ? (
              (() => {
                const product = filteredModels[0];
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="text-left group grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 rounded-lg overflow-hidden cursor-pointer"
                  >
                    <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[300px] bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex items-center justify-center overflow-hidden">
                      <ArchImage
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        fallbackTitle={`${product.code} Profil Kesiti`}
                        variant="section"
                        className="w-full h-full object-contain p-5 group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#121414]/90 text-white text-[11px] font-mono uppercase tracking-wider font-medium rounded">
                        {product.code}
                      </span>
                    </div>
                    <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span className="text-slate-500 uppercase font-semibold tracking-wider">
                            {product.badge}
                          </span>
                          <span className="text-slate-700 font-medium">{product.accentLabel}</span>
                        </div>
                        <h3 className="text-2xl font-medium text-slate-900 group-hover:text-black transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-3 border-t border-slate-100 text-xs">
                          {product.specs.slice(0, 4).map((sp) => (
                            <div key={sp.label} className="flex justify-between gap-2 py-1">
                              <span className="text-slate-500">{sp.label}</span>
                              <span className="font-medium text-slate-900 tabular-nums text-right">
                                {sp.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-900">
                        <span className="text-slate-500 font-medium tabular-nums">
                          {product.keyMetric}
                        </span>
                        <span className="inline-flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                          <span>Tüm Teknik Veriler &amp; Kesit</span>
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })()
            ) : (
              <div className={gridClassName}>
                {filteredModels.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="text-left group flex flex-col bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 rounded overflow-hidden cursor-pointer"
                  >
                    <div className="relative w-full aspect-[4/3] bg-white overflow-hidden flex items-center justify-center border-b border-slate-200">
                      <ArchImage
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        fallbackTitle={`${product.code} Profil Kesiti`}
                        variant="section"
                        className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#121414]/90 text-white text-[11px] font-mono uppercase tracking-wider font-medium rounded">
                        {product.code}
                      </span>
                    </div>

                    <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
                          <span className="text-slate-500 uppercase font-semibold tracking-wider">
                            {product.badge}
                          </span>
                          <span className="text-slate-700 font-medium text-right">
                            {product.accentLabel}
                          </span>
                        </div>
                        <h3 className="text-lg font-medium text-slate-900 group-hover:text-black transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                          {product.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-900 gap-2">
                        <span className="text-slate-500 tabular-nums truncate">
                          {product.keyMetric}
                        </span>
                        <span className="inline-flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                          <span>Kesit &amp; Veriler</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. Technical Performance Matrix */}
      <section className="w-full py-14 bg-white border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold block">
                TEKNİK PERFORMANS VERİLERİ
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 mt-1">
                Mühendislik &amp; Standart Değerleri
              </h2>
            </div>
            <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">
              AMANOS SİSTEM TEKNİK ŞARTNAME VERİLERİ
            </span>
          </div>

          <div
            className={
              specCards.length === 4
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
            }
          >
            {specCards.map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.label}
                  className="bg-[#f7f9fb] rounded-lg border border-slate-200 p-6 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                      {spec.label}
                    </span>
                    <Icon className="w-5 h-5 text-slate-700 shrink-0" />
                  </div>
                  <div className="text-xl font-semibold text-slate-900 tabular-nums">
                    {spec.value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CAD / BIM & Katalog İndirme Merkezi */}
      <section className="w-full py-12 bg-[#f7f9fb] border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="mb-7">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold block">
              MİMARİ DOKÜMANTASYON
            </span>
            <h2 className="text-2xl font-semibold text-slate-900 mt-1">
              {system.name} Teknik Kütüphanesi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => triggerDownload(`${system.name} Teknik Kataloğu`, 'PDF')}
              className="text-left p-6 rounded-lg bg-white border border-slate-200 hover:border-slate-400 transition-all flex items-start justify-between gap-4 cursor-pointer group"
            >
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-900">
                  <BookOpen className="w-4 h-4" />
                  <span>Sistem Kataloğu (PDF)</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Profil kesit detayları, cam kalınlığı tabloları ve statik diyagramlar.
                </p>
              </div>
              <Download className="w-4 h-4 text-slate-500 group-hover:text-slate-900 shrink-0 mt-1" />
            </button>

            <button
              type="button"
              onClick={() => triggerDownload(`${system.name} 2D CAD Kesit Paftaları`, 'DWG / DXF')}
              className="text-left p-6 rounded-lg bg-white border border-slate-200 hover:border-slate-400 transition-all flex items-start justify-between gap-4 cursor-pointer group"
            >
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-900">
                  <DraftingCompass className="w-4 h-4" />
                  <span>2D CAD Kesitler (DWG)</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  AutoCAD uyumlu 1:1 düğüm noktası çizimleri ve kasa-kanat birleşim paftaları.
                </p>
              </div>
              <Download className="w-4 h-4 text-slate-500 group-hover:text-slate-900 shrink-0 mt-1" />
            </button>

            <button
              type="button"
              onClick={() => triggerDownload(`${system.name} BIM / Revit Ailesi`, 'RFA / IFC')}
              className="text-left p-6 rounded-lg bg-white border border-slate-200 hover:border-slate-400 transition-all flex items-start justify-between gap-4 cursor-pointer group"
            >
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-900">
                  <Box className="w-4 h-4" />
                  <span>BIM / Revit Kütüphanesi</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Parametrik Revit (.rfa) ve OpenBIM (.ifc) 3D mimari model bileşenleri.
                </p>
              </div>
              <Download className="w-4 h-4 text-slate-500 group-hover:text-slate-900 shrink-0 mt-1" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Other Systems in Category */}
      <section className="w-full py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between mb-8 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold block">
                DİĞER ÇÖZÜMLER
              </span>
              <h2 className="text-2xl font-semibold text-slate-900 mt-1">
                {kind === 'outdoor' ? 'Diğer Outdoor Sistemler' : 'Diğer Mimari Sistem Serileri'}
              </h2>
            </div>
            <Link
              href={kind === 'outdoor' ? '/sistemler?group=outdoor' : '/sistemler?group=mimari'}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-900 hover:text-slate-600 transition-colors"
            >
              <span>Tümünü Gör</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div
            className={
              siblingSystems.length === 3
                ? 'grid grid-cols-1 md:grid-cols-3 gap-6'
                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'
            }
          >
            {siblingSystems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col hover:shadow-lg transition-all"
              >
                <div className="relative h-48 bg-slate-900 overflow-hidden">
                  <ArchImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    fallbackTitle={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[11px] uppercase tracking-wider font-semibold text-white">
                    {item.shortTag}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{item.name}</h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900">
                    <span>Sistemi İncele</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product Technical Spec Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                  {system.name} · {selectedProduct.code}
                </span>
                <h3 id="product-modal-title" className="text-xl font-semibold text-slate-900">
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Kapat"
                className="p-2 rounded-full hover:bg-slate-100 text-slate-600 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="w-full h-60 bg-white rounded-lg border border-slate-200 flex items-center justify-center p-4">
                <ArchImage
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.imageAlt}
                  fallbackTitle={`${selectedProduct.code} Kesit`}
                  variant="section"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-slate-100 pb-3">
                <span className="font-semibold uppercase tracking-wider text-slate-500">
                  {selectedProduct.categoryLabel} · {selectedProduct.badge}
                </span>
                <span className="font-medium text-slate-900">{selectedProduct.accentLabel}</span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{selectedProduct.description}</p>

              {selectedProduct.specs.length > 0 && (
                <div className="divide-y divide-slate-100 text-xs border border-slate-200 rounded-lg px-4">
                  {selectedProduct.specs.map((spec) => (
                    <div key={spec.label} className="py-2.5 flex justify-between gap-4">
                      <span className="text-slate-500">{spec.label}</span>
                      <span className="font-medium text-slate-900 tabular-nums text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {selectedProduct.features.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-500 block">
                    Öne Çıkan Mühendislik Özellikleri
                  </span>
                  <ul className="space-y-2">
                    {selectedProduct.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                        <ShieldCheck className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    const targetLabel = `${system.name} - ${selectedProduct.code}`;
                    setSelectedProduct(null);
                    openQuoteModal(targetLabel);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider rounded cursor-pointer"
                >
                  <span>Bu Model İçin Teklif Al</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => triggerDownload(`${selectedProduct.code} Teknik Paftası`, 'DWG / PDF')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold uppercase tracking-wider rounded cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>CAD / PDF İndir</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
