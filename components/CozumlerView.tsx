'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { SOLUTIONS_CATALOG } from '@/data/amanosData';
import { ArchImage } from './ArchImage';
import { cn } from '@/lib/utils';

type SolutionFilter = 'all' | 'mimari' | 'outdoor' | 'solar';

export function CozumlerView({ initialCategory }: { initialCategory?: string }) {
  const [filter, setFilter] = useState<SolutionFilter>(
    initialCategory === 'mimari' || initialCategory === 'outdoor' || initialCategory === 'solar'
      ? initialCategory
      : 'all'
  );

  const filteredSolutions =
    filter === 'all'
      ? SOLUTIONS_CATALOG
      : SOLUTIONS_CATALOG.filter((item) => item.category === filter);

  return (
    <div className="flex flex-col w-full bg-[#f7f9fb]">
      {/* 1. Compact Dark Header */}
      <section className="relative w-full bg-[#121414] text-white pt-32 pb-14 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-3">
          <nav className="flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-white transition-colors">
              Anasayfa
            </Link>
            <span>/</span>
            <span className="text-white font-medium">Çözümler</span>
          </nav>

          <span className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            AMANOS SİSTEM EĞİLİM &amp; PROJE ÇÖZÜMLERİ
          </span>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Mimari &amp; Outdoor Sistem Çözümleri
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Cephe, kapı-pencere, ofis bölme ve giyotin uygulamalarından kış bahçesi, bioklimatik
            pergola, veranda ve güneş enerjili solar carport çözümlerine kadar tüm proje
            ihtiyaçlarınız tek çatı altında.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-3">
            {[
              { id: 'all', label: `Tüm Çözümler (${SOLUTIONS_CATALOG.length})` },
              {
                id: 'mimari',
                label: `Mimari Çözümler (${SOLUTIONS_CATALOG.filter((s) => s.category === 'mimari').length})`,
              },
              {
                id: 'outdoor',
                label: `Outdoor Çözümler (${SOLUTIONS_CATALOG.filter((s) => s.category === 'outdoor').length})`,
              },
              {
                id: 'solar',
                label: `Solar Çözümler (${SOLUTIONS_CATALOG.filter((s) => s.category === 'solar').length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as SolutionFilter)}
                className={cn(
                  'px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer',
                  filter === tab.id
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

      {/* 2. Solutions Cards Showcase */}
      <section className="w-full py-14">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-8">
          {filteredSolutions.map((item, idx) => (
            <article
              key={item.id}
              id={item.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12"
            >
              <Link
                href={`/cozumler/${item.id}`}
                className={cn(
                  'group relative h-64 lg:h-auto lg:min-h-[320px] lg:col-span-5 bg-slate-900 overflow-hidden block',
                  idx % 2 === 1 && 'lg:order-2'
                )}
              >
                <ArchImage
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  fallbackTitle={item.title}
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-200">
                    {item.categoryLabel}
                  </span>
                </div>
              </Link>

              <div className="p-7 sm:p-9 lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
                      {item.relatedSeriesName}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium inline-flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" />
                      <span>{item.models.join(' · ')}</span>
                    </span>
                  </div>

                  <div>
                    <Link href={`/cozumler/${item.id}`} className="group/title inline-block">
                      <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight group-hover/title:text-slate-700 transition-colors">
                        {item.title}
                      </h2>
                    </Link>
                    <p className="text-sm font-medium text-slate-700 mt-1">{item.tagline}</p>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/cozumler/${item.id}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider rounded transition-colors"
                  >
                    <span>Detaylı İncele</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={item.relatedHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700 hover:text-slate-950 transition-colors"
                  >
                    <span>İlgili Sistem Sayfası</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
