'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { ARCHITECTURAL_SERIES, OUTDOOR_SYSTEMS } from '@/data/amanosData';
import { ArchImage } from './ArchImage';
import { useSiteChrome } from './SiteChrome';
import { cn } from '@/lib/utils';

export function SistemlerCatalogView({ initialGroup }: { initialGroup?: string }) {
  const { triggerDownload } = useSiteChrome();
  const [group, setGroup] = useState<'all' | 'mimari' | 'outdoor'>(
    initialGroup === 'outdoor' ? 'outdoor' : initialGroup === 'mimari' ? 'mimari' : 'all'
  );

  return (
    <div className="flex flex-col w-full bg-[#f7f9fb]">
      {/* Dark Compact Header */}
      <section className="relative w-full bg-[#121414] text-white pt-32 pb-14 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-3">
          <nav className="flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-white transition-colors">
              Anasayfa
            </Link>
            <span>/</span>
            <span className="text-white font-medium">Sistemler Kataloğu</span>
          </nav>
          <span className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            MİMARİ &amp; OUTDOOR ALÜMİNYUM ÇÖZÜMLERİ
          </span>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Amanos Sistem Ürün Ailesi
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Artos sürme, Bromo cephe, Hekla doğrama, İda ofis bölme, Logan giyotin, Nepal katlanır,
            Ural çatı, Toros çit ve Amber, Zircon, Tornado, Lapis, Solar outdoor sistemleri.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-3">
            {[
              {
                id: 'all',
                label: `Tüm Sistemler (${ARCHITECTURAL_SERIES.length + OUTDOOR_SYSTEMS.length})`,
              },
              { id: 'mimari', label: `Mimari Sistemler (${ARCHITECTURAL_SERIES.length})` },
              { id: 'outdoor', label: `Outdoor Sistemler (${OUTDOOR_SYSTEMS.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGroup(tab.id as 'all' | 'mimari' | 'outdoor')}
                className={cn(
                  'px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer',
                  group === tab.id
                    ? 'bg-white text-slate-900'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Mimari Sistemler */}
      {(group === 'all' || group === 'mimari') && (
        <section className="w-full py-14">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold block">
                  01 · MİMARİ ÇÖZÜMLER
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 mt-1">
                  Mimari Alüminyum Sistemleri
                </h2>
              </div>
              <button
                type="button"
                onClick={() => triggerDownload('Mimari Sistemler Teknik Kataloğu', 'PDF')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-900 text-xs font-semibold uppercase tracking-wider rounded cursor-pointer self-start"
              >
                <Download className="w-4 h-4" />
                <span>Genel Katalog (PDF)</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ARCHITECTURAL_SERIES.map((series) => (
                <Link
                  key={series.id}
                  href={series.href}
                  className="group bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col hover:shadow-lg transition-all"
                >
                  <div className="relative h-52 bg-slate-900 overflow-hidden w-full">
                    <ArchImage
                      src={series.imageUrl}
                      alt={series.imageAlt}
                      fallbackTitle={series.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 text-[11px] uppercase tracking-wider font-semibold text-white">
                      {series.shortTag}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4 w-full">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{series.name}</h3>
                      <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                        {series.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900">
                      <span>{series.id === 'artos' ? '7 Modeli İncele' : 'Sistemi İncele'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Outdoor Sistemler */}
      {(group === 'all' || group === 'outdoor') && (
        <section className="w-full py-14 bg-white border-t border-slate-200">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
            <div className="mb-8">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold block">
                02 · DIŞ MEKAN ÇÖZÜMLERİ
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 mt-1">
                Outdoor Yaşam Alanı Sistemleri
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {OUTDOOR_SYSTEMS.map((sys) => (
                <Link
                  key={sys.id}
                  href={sys.href}
                  className="group bg-[#f7f9fb] rounded-lg border border-slate-200 overflow-hidden flex flex-col hover:shadow-lg transition-all"
                >
                  <div className="relative h-52 bg-slate-900 overflow-hidden w-full">
                    <ArchImage
                      src={sys.imageUrl}
                      alt={sys.imageAlt}
                      fallbackTitle={sys.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 text-[11px] uppercase tracking-wider font-semibold text-white">
                      {sys.shortTag}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4 w-full">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{sys.name}</h3>
                      <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                        {sys.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900">
                      <span>Detayları İncele</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
