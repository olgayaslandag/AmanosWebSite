'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import Link from 'next/link';
import { X, ArrowRight, CheckCircle2, FileDown, ShieldCheck } from 'lucide-react';
import {
  ArchitecturalSeries,
  OutdoorSystem,
  ARCHITECTURAL_SERIES,
  OUTDOOR_SYSTEMS,
} from '@/data/amanosData';
import { ArchImage } from './ArchImage';

interface SiteChromeContextValue {
  openQuoteModal: (preselectedSystem?: string) => void;
  openSeriesModal: (item: ArchitecturalSeries | OutdoorSystem) => void;
  triggerDownload: (title: string, format: string) => void;
}

const SiteChromeContext = createContext<SiteChromeContextValue | null>(null);

export function useSiteChrome() {
  const ctx = useContext(SiteChromeContext);
  if (!ctx) {
    throw new Error('useSiteChrome must be used inside SiteChromeProvider');
  }
  return ctx;
}

export function SiteChromeProvider({ children }: { children: React.ReactNode }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [preselectedSystem, setPreselectedSystem] = useState('Artos Sürme & Kaldır-Sür Serisi');
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [activePreview, setActivePreview] = useState<ArchitecturalSeries | OutdoorSystem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openQuoteModal = useCallback((system?: string) => {
    if (system) setPreselectedSystem(system);
    setQuoteSubmitted(false);
    setQuoteOpen(true);
  }, []);

  const openSeriesModal = useCallback((item: ArchitecturalSeries | OutdoorSystem) => {
    setActivePreview(item);
  }, []);

  const triggerDownload = useCallback((title: string, format: string) => {
    const content = [
      `AMANOS ALÜMİNYUM SİSTEMLERİ — TEKNİK ŞARTNAME VE ÖZET DOKÜMANI`,
      `==================================================================`,
      `Doküman: ${title}`,
      `Format Referansı: ${format}`,
      `Üretici: Amanos Sistem / Kayra Metal Entegre Ekstrüzyon Tesisleri`,
      `Standartlar: TS EN 14351-1 · ift Rosenheim · Qualicoat Seaside · ISO 9001`,
      ``,
      `İletişim & Mühendislik Destek:`,
      `İstanbul Merkez Ofis: Akçaburgaz, 592. Sk No:14/1, Esenyurt / İstanbul`,
      `E-Posta: proje@amanossystem.com | Tel: +90 (0212) 452 00 50`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/gi, '-')}-ozet.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setToastMessage(`${title} (${format}) indirildi.`);
    setTimeout(() => {
      setToastMessage((prev) => (prev === `${title} (${format}) indirildi.` ? null : prev));
    }, 3600);
  }, []);

  const isArchitectural = (
    item: ArchitecturalSeries | OutdoorSystem
  ): item is ArchitecturalSeries => 'specs' in item && 'uf' in item.specs;

  return (
    <SiteChromeContext.Provider value={{ openQuoteModal, openSeriesModal, triggerDownload }}>
      {children}

      {/* Global Download / Action Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-950 text-white px-4 py-3 rounded-lg shadow-xl border border-white/15 text-sm"
        >
          <FileDown className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* System Quick Detail Modal (for series/outdoor systems) */}
      {activePreview && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePreview(null)}
        >
          <div
            className="bg-white rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 w-full bg-slate-900 shrink-0">
              <ArchImage
                src={activePreview.imageUrl}
                alt={activePreview.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
              <button
                type="button"
                onClick={() => setActivePreview(null)}
                aria-label="Kapat"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-300 block">
                  {activePreview.categoryLabel}
                </span>
                <h3 className="text-2xl font-semibold text-white mt-1">{activePreview.name}</h3>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activePreview.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {isArchitectural(activePreview) ? (
                  <>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-[11px] uppercase tracking-wider text-slate-500 block">
                        Uf Değeri
                      </span>
                      <span className="text-sm font-semibold text-slate-900 tabular-nums mt-0.5 block">
                        {activePreview.specs.uf}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-[11px] uppercase tracking-wider text-slate-500 block">
                        Uw Değeri
                      </span>
                      <span className="text-sm font-semibold text-slate-900 tabular-nums mt-0.5 block">
                        {activePreview.specs.uw}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-[11px] uppercase tracking-wider text-slate-500 block">
                        Cam Kalınlığı
                      </span>
                      <span className="text-sm font-semibold text-slate-900 tabular-nums mt-0.5 block">
                        {activePreview.specs.glazing}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-[11px] uppercase tracking-wider text-slate-500 block">
                        Rüzgar Dayanımı
                      </span>
                      <span className="text-sm font-semibold text-slate-900 tabular-nums mt-0.5 block">
                        {activePreview.specs.windLoad}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-[11px] uppercase tracking-wider text-slate-500 block">
                        Maks. Açıklık
                      </span>
                      <span className="text-sm font-semibold text-slate-900 tabular-nums mt-0.5 block">
                        {activePreview.specs.maxSpan}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-[11px] uppercase tracking-wider text-slate-500 block">
                        Su Tahliyesi
                      </span>
                      <span className="text-sm font-semibold text-slate-900 tabular-nums mt-0.5 block">
                        {activePreview.specs.drainage}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-[11px] uppercase tracking-wider text-slate-500 block">
                        Otomasyon
                      </span>
                      <span className="text-sm font-semibold text-slate-900 mt-0.5 block">
                        {activePreview.specs.automation}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-[11px] uppercase tracking-wider text-slate-500 block">
                        Dayanım
                      </span>
                      <span className="text-sm font-semibold text-slate-900 tabular-nums mt-0.5 block">
                        {activePreview.specs.windResistance}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-2.5">
                  Öne Çıkan Mühendislik Özellikleri
                </h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  {activePreview.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const name = activePreview.name;
                    setActivePreview(null);
                    openQuoteModal(name);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer"
                >
                  <span>Bu Sistem İçin Teklif Al</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => triggerDownload(`${activePreview.name} Teknik Kataloğu`, 'PDF')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Katalog (PDF)</span>
                  </button>
                  {activePreview.id === 'artos' && (
                    <Link
                      href="/sistemler/artos"
                      onClick={() => setActivePreview(null)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-900 text-xs font-semibold uppercase tracking-wider rounded transition-colors"
                    >
                      <span>Tüm Artos Modelleri</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Quick Quote Modal */}
      {quoteOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setQuoteOpen(false)}
        >
          <div
            className="bg-white rounded-xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold block">
                  MİMARİ & STATİK DANIŞMANLIK
                </span>
                <h3 className="text-xl font-semibold text-slate-900 mt-1">
                  Hızlı Proje Teklif Talebi
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQuoteOpen(false)}
                aria-label="Kapat"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {quoteSubmitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-semibold text-slate-900">
                  Talebiniz Mühendislik Ekibimize İletildi
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Seçtiğiniz sistem ({preselectedSystem}) için statik ön analiz ve maliyet
                  çalışması 24 saat içinde e-posta adresinize gönderilecektir.
                </p>
                <button
                  type="button"
                  onClick={() => setQuoteOpen(false)}
                  className="px-6 py-2.5 bg-slate-900 text-white text-xs font-semibold uppercase tracking-wider rounded cursor-pointer hover:bg-slate-800 transition-colors"
                >
                  Kapat
                </button>
              </div>
            ) : (
              <form
                className="space-y-4 pt-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setQuoteSubmitted(true);
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs uppercase tracking-wider font-medium text-slate-600">
                      Ad Soyad / Yetkili *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Mimar Ahmet Yılmaz"
                      className="h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-md focus:border-slate-900 focus:bg-white focus:outline-none text-sm text-slate-900"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs uppercase tracking-wider font-medium text-slate-600">
                      E-Posta Adresi *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="ornek@mimarlik.com"
                      className="h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-md focus:border-slate-900 focus:bg-white focus:outline-none text-sm text-slate-900"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs uppercase tracking-wider font-medium text-slate-600">
                      Telefon *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+90 5xx xxx xx xx"
                      className="h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-md focus:border-slate-900 focus:bg-white focus:outline-none text-sm text-slate-900"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs uppercase tracking-wider font-medium text-slate-600">
                      İlgilenilen Sistem
                    </label>
                    <select
                      value={preselectedSystem}
                      onChange={(e) => setPreselectedSystem(e.target.value)}
                      className="h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-md focus:border-slate-900 focus:bg-white focus:outline-none text-sm text-slate-900"
                    >
                      <option>Artos Sürme & Kaldır-Sür Serisi</option>
                      <option>SAT 120 Kaldır-Sür Sistemi</option>
                      {ARCHITECTURAL_SERIES.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                      {OUTDOOR_SYSTEMS.map((o) => (
                        <option key={o.id} value={o.name}>
                          {o.name} ({o.shortTag})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs uppercase tracking-wider font-medium text-slate-600">
                    Proje Detayları & Açıklık Ölçüleri
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Konum, yaklaşık metraj veya kesit beklentilerinizi paylaşın..."
                    className="p-3.5 bg-slate-50 border border-slate-200 rounded-md focus:border-slate-900 focus:bg-white focus:outline-none text-sm text-slate-900 resize-none"
                  />
                </div>
                <label className="flex items-start gap-2 text-xs text-slate-500 cursor-pointer">
                  <input required type="checkbox" className="mt-0.5 rounded border-slate-300" />
                  <span>
                    Kişisel verilerimin teknik teklif hazırlanması kapsamında işlenmesini onaylıyorum.
                  </span>
                </label>
                <button
                  type="submit"
                  className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Teklif Talebini Gönder</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </SiteChromeContext.Provider>
  );
}
