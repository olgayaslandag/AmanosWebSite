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
  FileText,
  Layers,
  CheckCircle2,
  X,
} from 'lucide-react';
import {
  SolutionItem,
  SeriesModelItem,
  SOLUTIONS_CATALOG,
  ARCHITECTURAL_SERIES,
  OUTDOOR_SYSTEMS,
} from '@/data/amanosData';
import { ArchImage } from './ArchImage';
import { useSiteChrome } from './SiteChrome';
import { cn } from '@/lib/utils';

interface SolutionDetailViewProps {
  solution: SolutionItem;
}

interface MatchedProductEntry {
  systemId: string;
  systemName: string;
  systemHref: string;
  product: SeriesModelItem;
}

export function SolutionDetailView({ solution }: SolutionDetailViewProps) {
  const { openQuoteModal, triggerDownload } = useSiteChrome();
  const [selectedEntry, setSelectedEntry] = useState<MatchedProductEntry | null>(null);
  const [seriesFilter, setSeriesFilter] = useState<string>('all');

  useEffect(() => {
    if (!selectedEntry) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEntry(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedEntry]);

  const relatedSystems = useMemo(() => {
    const allSystems = [...ARCHITECTURAL_SERIES, ...OUTDOOR_SYSTEMS];
    return solution.relatedSystemIds
      .map((id) => allSystems.find((sys) => sys.id === id))
      .filter((sys): sys is NonNullable<typeof sys> => Boolean(sys));
  }, [solution.relatedSystemIds]);

  const matchedProducts = useMemo<MatchedProductEntry[]>(() => {
    const entries: MatchedProductEntry[] = [];
    for (const sys of relatedSystems) {
      for (const product of sys.models) {
        entries.push({
          systemId: sys.id,
          systemName: sys.name,
          systemHref: sys.href,
          product,
        });
      }
    }
    return entries;
  }, [relatedSystems]);

  const filteredProducts = useMemo(() => {
    if (seriesFilter === 'all') return matchedProducts;
    return matchedProducts.filter((entry) => entry.systemId === seriesFilter);
  }, [matchedProducts, seriesFilter]);

  const siblingSolutions = useMemo(() => {
    return SOLUTIONS_CATALOG.filter((item) => item.id !== solution.id).slice(0, 4);
  }, [solution.id]);

  const gridClassName =
    filteredProducts.length === 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch'
      : filteredProducts.length === 3
        ? 'grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch'
        : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch';

  return (
    <div className="flex flex-col w-full bg-[#f7f9fb]">
      {/* 1. Compact Dark Hero Banner with Breadcrumb */}
      <section className="relative w-full h-[360px] overflow-hidden bg-[#121414] text-white flex flex-col justify-end">
        <ArchImage
          src={solution.imageUrl}
          alt={solution.imageAlt}
          fill
          priority
          sizes="100vw"
          fallbackTitle={solution.title}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121414] via-black/65 to-black/75" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-10 pb-8 pt-24 flex flex-col gap-2">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Anasayfa
            </Link>
            <span className="text-white/40">/</span>
            <Link href="/cozumler" className="hover:text-white transition-colors">
              Çözümler
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white font-medium">{solution.title}</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-4 pt-1">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-slate-300 font-semibold block mb-1">
                {solution.categoryLabel}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight text-balance">
                {solution.title}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-widest text-slate-300 pb-1 tabular-nums">
              <span>{matchedProducts.length} UYUMLU MODEL</span>
              <span className="text-white/30">·</span>
              <span>{solution.relatedSeriesName}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Solution Overview & Application Areas */}
      <section className="w-full py-14 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold block mb-2">
                ÇÖZÜM MİMARİSİ &amp; MÜHENDİSLİK YAKLAŞIMI
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight text-balance">
                {solution.tagline}
              </h2>
            </div>

            <p className="text-base lg:text-lg text-slate-700 leading-relaxed">
              {solution.description}
            </p>
            <p className="text-sm lg:text-base text-slate-600 leading-relaxed">
              {solution.longDescription}
            </p>

            <div className="space-y-2.5 pt-1">
              {solution.highlights.map((highlight) => (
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
                onClick={() => openQuoteModal(solution.title)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Bu Çözüm İçin Teklif Al</span>
              </button>
              <Link
                href={solution.relatedHref}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#eceef0] hover:bg-slate-200 text-slate-900 text-xs font-semibold uppercase tracking-wider rounded transition-colors"
              >
                <span>{solution.relatedSeriesName.split(' (')[0]} Sayfasına Git</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => triggerDownload(`${solution.title} Çözüm Dosyası`, 'PDF')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Katalog (PDF)</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shadow-lg">
              <ArchImage
                src={solution.imageUrl}
                alt={solution.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                fallbackTitle={solution.title}
                className="object-cover object-center"
              />
            </div>

            <div className="bg-[#f7f9fb] rounded-xl border border-slate-200 p-6">
              <span className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold block mb-3">
                ÖNE ÇIKAN UYGULAMA ALANLARI
              </span>
              <ul className="space-y-2.5">
                {solution.applicationAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2.5 text-sm text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Technical Overview Matrix */}
      <section className="w-full py-12 bg-[#f7f9fb] border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold block">
                ÇÖZÜM PARAMETRELERİ
              </span>
              <h2 className="text-2xl font-semibold text-slate-900 mt-1">
                Teknik Kapasite &amp; Uyumluluk
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 font-medium">
              <Layers className="w-4 h-4 text-slate-700" />
              <span>Önerilen Seriler: {solution.models.join(' · ')}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {solution.technicalOverview.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-lg border border-slate-200 p-5 flex flex-col justify-between gap-2"
              >
                <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                  {item.label}
                </span>
                <div className="text-lg font-semibold text-slate-900 tabular-nums">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Matched System Product Catalog */}
      {matchedProducts.length > 0 && (
        <section className="w-full py-14 bg-[#f7f9fb]" id="modeller">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold block mb-1">
                  UYUMLU SİSTEM &amp; ÜRÜN MODELLERİ
                </span>
                <h2 className="text-2xl sm:text-3xl font-medium text-slate-900 uppercase tracking-tight">
                  {solution.title} Kapsamındaki Modeller
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  İlgili seri ürünlerini karşılaştırın, teknik kesit detaylarını açın veya doğrudan teklif isteyin.
                </p>
              </div>

              {relatedSystems.length > 1 ? (
                <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-lg border border-slate-200 self-start">
                  <button
                    type="button"
                    onClick={() => setSeriesFilter('all')}
                    className={cn(
                      'px-3.5 py-2 rounded-md text-xs font-medium uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                      seriesFilter === 'all'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    )}
                  >
                    Tümü ({matchedProducts.length})
                  </button>
                  {relatedSystems.map((sys) => (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => setSeriesFilter(sys.id)}
                      className={cn(
                        'px-3.5 py-2 rounded-md text-xs font-medium uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                        seriesFilter === sys.id
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      )}
                    >
                      {sys.name} ({sys.models.length})
                    </button>
                  ))}
                </div>
              ) : (
                <Link
                  href={solution.relatedHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-900 hover:text-slate-600 transition-colors"
                >
                  <span>Seri Sayfasına Git</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>

            <div className={gridClassName}>
              {filteredProducts.map((entry) => (
                <button
                  key={`${entry.systemId}-${entry.product.id}`}
                  type="button"
                  onClick={() => setSelectedEntry(entry)}
                  className="text-left group flex flex-col bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 rounded overflow-hidden cursor-pointer"
                >
                  <div className="relative w-full aspect-[4/3] bg-white overflow-hidden flex items-center justify-center border-b border-slate-200">
                    <ArchImage
                      src={entry.product.imageUrl}
                      alt={entry.product.imageAlt}
                      fallbackTitle={`${entry.product.code} Kesit`}
                      variant="section"
                      className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#121414]/90 text-white text-[11px] font-mono uppercase tracking-wider font-medium rounded">
                      {entry.product.code}
                    </span>
                  </div>

                  <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
                        <span className="text-slate-500 uppercase font-semibold tracking-wider">
                          {entry.product.badge}
                        </span>
                        <span className="text-slate-700 font-medium text-right">
                          {entry.product.accentLabel}
                        </span>
                      </div>
                      <h3 className="text-lg font-medium text-slate-900 group-hover:text-black transition-colors">
                        {entry.product.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                        {entry.product.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-900 gap-2">
                      <span className="text-slate-500 tabular-nums truncate">
                        {entry.product.keyMetric}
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
          </div>
        </section>
      )}

      {/* 5. CAD / BIM & Katalog İndirme Merkezi */}
      <section className="w-full py-12 bg-white border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="mb-7">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold block">
              MİMARİ DOKÜMANTASYON
            </span>
            <h2 className="text-2xl font-semibold text-slate-900 mt-1">
              {solution.title} Teknik Kütüphanesi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => triggerDownload(`${solution.title} Çözüm Kataloğu`, 'PDF')}
              className="text-left p-6 rounded-lg bg-[#f7f9fb] border border-slate-200 hover:border-slate-400 transition-all flex items-start justify-between gap-4 cursor-pointer group"
            >
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-900">
                  <BookOpen className="w-4 h-4" />
                  <span>Çözüm Kataloğu (PDF)</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Sistem kesit detayları, uygulama senaryoları ve teknik seçim tabloları.
                </p>
              </div>
              <Download className="w-4 h-4 text-slate-500 group-hover:text-slate-900 shrink-0 mt-1" />
            </button>

            <button
              type="button"
              onClick={() => triggerDownload(`${solution.title} 2D CAD Detayları`, 'DWG / DXF')}
              className="text-left p-6 rounded-lg bg-[#f7f9fb] border border-slate-200 hover:border-slate-400 transition-all flex items-start justify-between gap-4 cursor-pointer group"
            >
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-900">
                  <DraftingCompass className="w-4 h-4" />
                  <span>2D CAD Detay Paftaları (DWG)</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  AutoCAD uyumlu 1:1 düğüm noktası çizimleri ve cephe birleşim paftaları.
                </p>
              </div>
              <Download className="w-4 h-4 text-slate-500 group-hover:text-slate-900 shrink-0 mt-1" />
            </button>

            <button
              type="button"
              onClick={() => triggerDownload(`${solution.title} BIM / Revit Ailesi`, 'RFA / IFC')}
              className="text-left p-6 rounded-lg bg-[#f7f9fb] border border-slate-200 hover:border-slate-400 transition-all flex items-start justify-between gap-4 cursor-pointer group"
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

      {/* 6. Sibling Solutions */}
      <section className="w-full py-16 bg-[#f7f9fb]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between mb-8 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold block">
                DİĞER ÇÖZÜM ALANLARI
              </span>
              <h2 className="text-2xl font-semibold text-slate-900 mt-1">
                Diğer Mimari &amp; Outdoor Çözümler
              </h2>
            </div>
            <Link
              href="/cozumler"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-900 hover:text-slate-600 transition-colors"
            >
              <span>Tüm Çözümler</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siblingSolutions.map((item) => (
              <Link
                key={item.id}
                href={`/cozumler/${item.id}`}
                className="group bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col hover:shadow-lg transition-all"
              >
                <div className="relative h-48 bg-slate-900 overflow-hidden">
                  <ArchImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[11px] uppercase tracking-wider font-semibold text-white">
                    {item.categoryLabel}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                      {item.tagline}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900">
                    <span>Detaylı İncele</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product Technical Spec Modal */}
      {selectedEntry && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedEntry(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="solution-product-modal-title"
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                  {selectedEntry.systemName} · {selectedEntry.product.code}
                </span>
                <h3 id="solution-product-modal-title" className="text-xl font-semibold text-slate-900">
                  {selectedEntry.product.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEntry(null)}
                aria-label="Kapat"
                className="p-2 rounded-full hover:bg-slate-100 text-slate-600 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="w-full h-60 bg-white rounded-lg border border-slate-200 flex items-center justify-center p-4">
                <ArchImage
                  src={selectedEntry.product.imageUrl}
                  alt={selectedEntry.product.imageAlt}
                  fallbackTitle={`${selectedEntry.product.code} Kesit`}
                  variant="section"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-slate-100 pb-3">
                <span className="font-semibold uppercase tracking-wider text-slate-500">
                  {selectedEntry.product.categoryLabel} · {selectedEntry.product.badge}
                </span>
                <span className="font-medium text-slate-900">{selectedEntry.product.accentLabel}</span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedEntry.product.description}
              </p>

              {selectedEntry.product.specs.length > 0 && (
                <div className="divide-y divide-slate-100 text-xs border border-slate-200 rounded-lg px-4">
                  {selectedEntry.product.specs.map((spec) => (
                    <div key={spec.label} className="py-2.5 flex justify-between gap-4">
                      <span className="text-slate-500">{spec.label}</span>
                      <span className="font-medium text-slate-900 tabular-nums text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {selectedEntry.product.features.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-500 block">
                    Öne Çıkan Mühendislik Özellikleri
                  </span>
                  <ul className="space-y-2">
                    {selectedEntry.product.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                        <ShieldCheck className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const label = `${selectedEntry.systemName} - ${selectedEntry.product.code}`;
                      setSelectedEntry(null);
                      openQuoteModal(label);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider rounded cursor-pointer"
                  >
                    <span>Bu Model İçin Teklif Al</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <Link
                    href={selectedEntry.systemHref}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#eceef0] hover:bg-slate-200 text-slate-900 text-xs font-semibold uppercase tracking-wider rounded"
                  >
                    <span>Seriye Git</span>
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    triggerDownload(`${selectedEntry.product.code} Teknik Paftası`, 'DWG / PDF')
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold uppercase tracking-wider rounded cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>CAD / PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
