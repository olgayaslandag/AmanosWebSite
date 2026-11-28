'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  ShieldCheck,
  Compass,
  X,
} from 'lucide-react';
import {
  REFERENCE_PROJECTS,
  GLOBAL_PROJECT_INVENTORY,
  ReferenceProject,
} from '@/data/amanosData';
import { ArchImage } from './ArchImage';
import { useSiteChrome } from './SiteChrome';
import { cn } from '@/lib/utils';

type ProjectFilter = 'all' | 'villa' | 'hotel' | 'commercial' | 'sports';

export function ReferanslarView() {
  const { openQuoteModal, triggerDownload } = useSiteChrome();
  const [category, setCategory] = useState<ProjectFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ReferenceProject | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REFERENCE_PROJECTS.filter((p) => {
      const catMatch = category === 'all' || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.locationLabel} ${p.categoryLabel} ${p.systems.join(' ')} ${p.summary}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [category, searchQuery]);

  const filterTabs: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: `Tümü (${REFERENCE_PROJECTS.length})` },
    { id: 'villa', label: 'Lüks Villa & Rezidans' },
    { id: 'hotel', label: 'Otel & Turizm' },
    { id: 'commercial', label: 'Ticari & Kültürel' },
    { id: 'sports', label: 'Sosyal & Sağlık' },
  ];

  return (
    <div className="flex flex-col w-full bg-[#f7f9fb]">
      {/* 1. Hero Banner */}
      <section className="relative w-full bg-[#121414] text-white pt-32 pb-16 overflow-hidden">
        <ArchImage
          src="/images/arch-11.jpg"
          alt="Amanos Küresel Referans Projeleri"
          fallbackTitle="Global Referans Vitrini"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c10]/80 to-[#0a0c10]/90" />

        <div className="relative max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-6 z-10">
          <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-wider text-slate-400">
            <Link href="/" className="hover:text-white transition-colors">
              Anasayfa
            </Link>
            <span>/</span>
            <span className="text-slate-300">Referanslar</span>
            <span>/</span>
            <span className="text-white font-medium">Global Projeler</span>
          </div>

          <div className="max-w-4xl flex flex-col gap-3">
            <h1 className="text-4xl lg:text-[52px] font-semibold text-white tracking-tight leading-tight text-balance">
              Dünya Çapında İkonik Yapılara Hayat Veren Mimari Çözümler
            </h1>
            <p className="text-base lg:text-lg text-slate-300 max-w-3xl leading-relaxed">
              Lüks rezidanslardan beş yıldızlı otellere, kamu binalarından özel villa projelerine;
              Amanos alüminyum cephe, sürme ve çatı sistemleriyle tamamlanmış prestijli
              uluslararası yapılar.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-2">
            {[
              {
                val: '68 Ülke',
                title: 'Küresel İhracat Ağı',
                sub: '5 kıtada mimari ve outdoor sistem sevkiyatı',
              },
              {
                val: '8.950',
                title: 'Aktif Müşteri & Bayi',
                sub: 'Dünya genelinde güvenilir çözüm ortaklığı',
              },
              {
                val: '23.000+ Ton',
                title: 'Toplam Ürün Sevkiyatı',
                sub: 'EN AW-6063/6060 alüminyum sistem teslimatı',
              },
              {
                val: '5 Kıta',
                title: 'Global Operasyon Gücü',
                sub: 'Avrupa, Afrika, Asya, Orta Doğu ve Amerika',
              },
            ].map((stat) => (
              <div
                key={stat.title}
                className="flex flex-col gap-1 p-4 rounded-lg bg-white/[0.04] backdrop-blur-sm border border-white/10"
              >
                <div className="text-3xl lg:text-4xl text-white font-bold tabular-nums">
                  {stat.val}
                </div>
                <div className="text-sm text-white font-medium">{stat.title}</div>
                <div className="text-xs text-slate-400">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Sticky Filter & Search Toolbar */}
      <section className="w-full bg-[#f2f4f6] py-4 border-b border-slate-200 sticky top-20 z-30 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={cn(
                  'px-4 py-2 rounded-lg text-xs tracking-wider uppercase transition-all whitespace-nowrap shrink-0 cursor-pointer',
                  category === tab.id
                    ? 'bg-slate-900 text-white font-medium'
                    : 'bg-white text-slate-900 hover:bg-slate-100'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Proje veya sistem ara..."
                className="w-full pl-9 pr-3 py-2 bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-slate-900 placeholder:text-slate-400"
              />
            </div>
            <Link
              href="/sistemler"
              className="hidden sm:inline-flex items-center px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-slate-900 text-[11px] uppercase gap-1.5 shrink-0 font-medium"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Sistemler</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Project Showcase Grid */}
      <section className="w-full bg-[#f7f9fb] py-12">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-baseline justify-between gap-2">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#505f76] font-semibold block">
                Portföy Galerisi
              </span>
              <h2 className="text-3xl font-medium text-slate-900 mt-0.5">
                Öne Çıkan Mimari Yapılar
              </h2>
            </div>
            <p className="text-xs text-slate-600">
              Statik hesaplamaları ve üretimi Amanos bünyesinde gerçekleştirilmiş seçili projeler
            </p>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
              <p className="text-base font-medium text-slate-900">
                Aramanızla eşleşen referans proje bulunamadı.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 bg-slate-900 text-white text-xs uppercase tracking-wider font-medium rounded-lg cursor-pointer"
              >
                Filtreleri Temizle
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col bg-white rounded-lg overflow-hidden border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-slate-200">
                    <ArchImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-medium text-white">
                      <span className="uppercase tracking-wider">{project.locationCode}</span>
                      <span className="tabular-nums font-mono">{project.metricBadge}</span>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-grow justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] uppercase tracking-wider text-[#505f76] font-medium">
                        {project.categoryLabel}
                      </span>
                      <h3 className="text-lg font-medium text-slate-900 group-hover:text-black transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mt-1">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 pt-3 border-t border-slate-100">
                      <div className="text-[11px] text-slate-500 font-medium">
                        {project.systems.join(' · ')}
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center justify-between text-slate-900 hover:text-black text-xs font-semibold cursor-pointer"
                      >
                        <span>Vaka Analizi &amp; Kesitler</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Global Footprint & Engineering Support */}
      <section className="w-full bg-[#f2f4f6] py-16 border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-center gap-10">
          <div className="w-full lg:w-1/2 flex flex-col gap-5">
            <span className="text-[11px] uppercase tracking-wider text-[#505f76] font-semibold">
              Küresel Sevkiyat &amp; Şantiye Desteği
            </span>
            <h2 className="text-3xl font-medium text-slate-900">
              5 Kıtada 68 Farklı Ülkede Yükselen Güvenilir Çözümler
            </h2>
            <p className="text-sm lg:text-base text-slate-600 leading-relaxed">
              Kayra Metal bünyesindeki üretim altyapısıyla Amanos Sistem; bugüne kadar 5 kıtada 68
              farklı ülkede 8.950 müşterimize toplamda 23 bin tonun üzerinde ürün ulaştırmış olup
              etkin lojistik ve sahada süpervizörlük desteği sunmaktadır.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
              {[
                ['Türkiye & Marmara', '65+ Büyük Proje'],
                ['Kafkasya & Hazar', 'Bakü & Batum'],
                ['Orta Doğu & Körfez', 'Katar, BAE, Irak'],
                ['Avrupa Birliği', 'Almanya, Fransa'],
                ['Orta Asya', 'Kazakistan, Özbekistan'],
                ['Kuzey Afrika', 'Cezayir, Libya'],
              ].map(([region, desc]) => (
                <div key={region} className="p-3 bg-white rounded-lg border border-slate-200">
                  <span className="text-[10px] text-[#505f76] uppercase block font-semibold">
                    {region}
                  </span>
                  <span className="text-sm font-medium text-slate-900 mt-0.5 block">{desc}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-medium text-slate-900">
              <div className="flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-slate-900" />
                <span>Uluslararası Statik Şartname Onayları</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-slate-900" />
                <span>ISO 9001 / CE / Qualicoat</span>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 bg-white rounded-lg p-7 border border-slate-200 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider text-[#505f76] font-semibold">
                Proje &amp; Süpervizörlük Masası
              </span>
              <span className="text-[11px] font-semibold tracking-wider text-slate-700 uppercase">
                Amanos Project Desk
              </span>
            </div>
            <h3 className="text-xl font-medium text-slate-900">
              Şantiyeniz İçin Mühendislik Desteği ve Süpervizörlük
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Mimari projenize özel statik hesap raporları, rüzgar simülasyonları, ısı geçirgenlik
              katsayısı (Uw) değerleri ve montaj detay paftaları teknik Ar-Ge ekibimiz tarafından
              hazırlanır.
            </p>

            <div className="p-4 bg-[#f2f4f6] rounded-lg flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600">Statik Mukavemet Güvenlik İndeksi</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  1.85 / 1.50 Statik Katsayı
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-slate-900 rounded-full w-[88%]" />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 tabular-nums">
                <span>Rüzgar Yükü: 3.200 Pa (ift Rosenheim)</span>
                <span>Hava Sızdırmazlık: Class 4</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Link
                href="/iletisim"
                className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 text-white text-xs uppercase tracking-wider font-semibold rounded-lg text-center hover:bg-slate-800 transition-colors"
              >
                Teknik Ekiple Görüşün
              </Link>
              <button
                type="button"
                onClick={() => triggerDownload('DWG & BIM Kütüphanesi', 'DWG / RFA')}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#eceef0] text-slate-900 text-xs uppercase tracking-wider font-semibold rounded-lg text-center hover:bg-slate-200 transition-colors cursor-pointer"
              >
                DWG / BIM Kütüphanesi
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4B. Global & Domestic Project Inventory Table */}
      <section className="w-full bg-white py-14 border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#505f76] font-semibold block">
                GLOBAL REFERANS ENVANTERİ
              </span>
              <h2 className="text-2xl lg:text-3xl font-medium text-slate-900 mt-0.5">
                Yurt İçi &amp; Uluslararası Seçili Projeler
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              {GLOBAL_PROJECT_INVENTORY.length} Kayıtlı Proje · Resmi Amanos Portföyü
            </span>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f8fafc] border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5 font-semibold">Proje Adı</th>
                  <th className="py-3.5 px-5 font-semibold">Konum</th>
                  <th className="py-3.5 px-5 font-semibold">Kullanılan Sistem</th>
                  <th className="py-3.5 px-5 font-semibold">Segment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {GLOBAL_PROJECT_INVENTORY.map((row) => (
                  <tr key={row.project} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-5 font-medium text-slate-900">{row.project}</td>
                    <td className="py-3.5 px-5 text-slate-600">{row.location}</td>
                    <td className="py-3.5 px-5 font-mono text-xs font-medium text-slate-800">
                      {row.system}
                    </td>
                    <td className="py-3.5 px-5 text-xs text-slate-600">{row.segment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. CTA Section for Architects & Contractors */}
      <section className="w-full bg-[#131b2e] text-white py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 text-center flex flex-col items-center gap-4">
          <span className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold">
            Mimarlar, Proje Yöneticileri ve Cephe Danışmanları İçin
          </span>
          <h2 className="text-3xl lg:text-5xl font-semibold text-white tracking-tight max-w-2xl text-balance">
            Mimari Projeniz İçin Statik Analiz ve Sistem Şartnamesi Hazırlayalım
          </h2>
          <p className="text-sm lg:text-base text-slate-300 max-w-xl">
            Proje çizimlerinizi (DWG / IFC) iletin; cam kombinasyonları, profil kesit mukavemetleri
            ve optimum maliyet bütçesini aynı gün içinde uzmanlarımızla birlikte çıkarın.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 w-full">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="w-full sm:w-auto px-8 py-3 bg-white text-slate-900 text-xs uppercase tracking-wider font-semibold rounded-lg hover:bg-slate-100 transition-all cursor-pointer"
            >
              Proje Başvuru Formu
            </button>
            <button
              type="button"
              onClick={() => triggerDownload('Amanos Sistem Kataloğu', 'PDF')}
              className="w-full sm:w-auto px-8 py-3 border border-white/50 text-white text-xs uppercase tracking-wider font-semibold rounded-lg hover:bg-white hover:text-slate-900 transition-all cursor-pointer"
            >
              Sistem Kataloğunu İndir (PDF)
            </button>
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 w-full bg-slate-900 shrink-0">
              <ArchImage
                src={activeProject.imageUrl}
                alt={activeProject.imageAlt}
                fallbackTitle={activeProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Kapat"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <div className="text-[11px] uppercase tracking-widest text-slate-300">
                  {activeProject.locationLabel} · {activeProject.categoryLabel}
                </div>
                <h3 className="text-2xl font-semibold mt-1">{activeProject.title}</h3>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[10px] uppercase text-slate-500 block">Ölçek</span>
                  <span className="text-xs font-semibold text-slate-900 tabular-nums">
                    {activeProject.caseStudy.areaOrScale}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[10px] uppercase text-slate-500 block">Tamamlanma</span>
                  <span className="text-xs font-semibold text-slate-900 tabular-nums">
                    {activeProject.caseStudy.year}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[10px] uppercase text-slate-500 block">Rüzgar Yükü</span>
                  <span className="text-xs font-semibold text-slate-900 tabular-nums">
                    {activeProject.caseStudy.windResistance}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[10px] uppercase text-slate-500 block">Performans</span>
                  <span className="text-xs font-semibold text-slate-900 tabular-nums">
                    {activeProject.caseStudy.acousticRating}
                  </span>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-900 mb-1">
                    Mimari &amp; İklimsel Gereksinim
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    {activeProject.caseStudy.architecturalChallenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-900 mb-1">
                    Amanos Mühendislik Çözümü
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    {activeProject.caseStudy.engineeringSolution}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500 font-medium">
                  Kullanılan Sistemler: {activeProject.systems.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const sys = activeProject.systems[0];
                    setActiveProject(null);
                    openQuoteModal(sys);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider rounded cursor-pointer"
                >
                  <span>Benzer Proje İçin Teklif Al</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
