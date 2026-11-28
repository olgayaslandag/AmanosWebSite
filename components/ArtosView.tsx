'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Columns3,
  SlidersHorizontal,
  Lock,
  FileText,
  Download,
  BookOpen,
  DraftingCompass,
  Box,
  ArrowRight,
  CheckCircle2,
  X,
} from 'lucide-react';
import { ARTOS_PRODUCTS, ArtosProduct } from '@/data/amanosData';
import { ArchImage } from './ArchImage';
import { useSiteChrome } from './SiteChrome';
import { cn } from '@/lib/utils';

type CategoryFilter = 'all' | 'standart' | 'yalitimli' | 'kaldir-sur';

export function ArtosView() {
  const { triggerDownload } = useSiteChrome();
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedModel, setSelectedModel] = useState<ArtosProduct | null>(null);
  const [quoteProduct, setQuoteProduct] = useState('SAT 120 Kaldır-Sür (Hebe-Schiebe)');
  const [formSuccess, setFormSuccess] = useState(false);

  const filteredProducts =
    filter === 'all'
      ? ARTOS_PRODUCTS
      : ARTOS_PRODUCTS.filter((p) => p.category === filter);

  const filterButtons: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: `Tümü (${ARTOS_PRODUCTS.length})` },
    { id: 'standart', label: 'Standart Sürme (4)' },
    { id: 'yalitimli', label: 'Termal Yalıtımlı (2)' },
    { id: 'kaldir-sur', label: 'Kaldır-Sür (1)' },
  ];

  return (
    <div className="flex flex-col w-full bg-[#f7f9fb]">
      {/* 1. Compact Dark Hero Banner with Breadcrumb */}
      <section className="relative w-full h-[320px] overflow-hidden bg-[#121414] text-white flex flex-col justify-end">
        <ArchImage
          src="/images/hero-artos.jpg"
          alt="Artos Minimalist Sürme Sistemleri Hero"
          fallbackTitle="ARTOS SERİSİ"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121414] via-black/60 to-black/70" />

        <div className="relative z-10 w-full px-6 lg:px-10 pb-6 pt-20 max-w-[1440px] mx-auto flex flex-col gap-1">
          <nav className="flex items-center gap-2 text-xs text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Anasayfa
            </Link>
            <span className="text-white/40">/</span>
            <Link href="/sistemler" className="hover:text-white transition-colors">
              Mimari Sistemler
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white font-medium">Artos Serisi</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-4 pt-2">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-slate-300 font-semibold block mb-1">
                SÜRGÜLÜ PENCERE VE KAPI SİSTEMLERİ
              </span>
              <h1 className="text-4xl lg:text-5xl font-semibold text-white uppercase tracking-tight">
                ARTOS SERİSİ
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-widest text-slate-300 pb-1 tabular-nums">
              <span>7 ÜRÜN MODELİ</span>
              <span className="text-white/30">·</span>
              <span>2 - 8 KANAT SEÇENEĞİ</span>
              <span className="text-white/30">·</span>
              <span>EN 14351-1</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Concise Series Overview */}
      <section className="w-full py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <p className="text-base lg:text-lg text-slate-900 leading-relaxed">
              Artos serisi sürme sistemlerinin farklı özellikteki ürünleri, 2 ile 8 kanat arası
              uygulamalara imkân veren kasa seçeneklerine sahiptir. Tüm ürünlerinde ayarlanabilir
              rulman ve çelik ray sistemi bulunan Artos sürme sistemleri, farklı ağırlıklarda
              yüksek taşıma kapasitesine sahiptir. Çok noktalı kilitlemeye uygun profil tasarımları
              ve maksimum ölçüde kanat yüksekliği ile estetiği ve konforu bir arada sunar.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="flex items-center gap-3 p-4 rounded bg-[#f2f4f6] border border-slate-200/80">
                <Columns3 className="w-6 h-6 text-slate-900 shrink-0" />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-900 block tabular-nums">
                    2 - 8 KANAT
                  </span>
                  <span className="text-xs text-slate-600">Geniş modüler mimari</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded bg-[#f2f4f6] border border-slate-200/80">
                <SlidersHorizontal className="w-6 h-6 text-slate-900 shrink-0" />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-900 block">
                    ÇELİK RAY &amp; RULMAN
                  </span>
                  <span className="text-xs text-slate-600">Ağır kanatlarda akıcı sürüş</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded bg-[#f2f4f6] border border-slate-200/80">
                <Lock className="w-6 h-6 text-slate-900 shrink-0" />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-900 block">
                    ÇOK NOKTALI KİLİT
                  </span>
                  <span className="text-xs text-slate-600">Maksimum sızdırmazlık &amp; güvenlik</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3.5 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-200 pt-6 lg:pt-0">
            <a
              href="#teklif"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-slate-900 text-white text-xs font-semibold uppercase tracking-wider hover:bg-slate-800 transition-colors text-center"
            >
              <FileText className="w-4 h-4" />
              <span>Fiyat Teklifi Talep Et</span>
            </a>
            <button
              type="button"
              onClick={() => triggerDownload('Artos Serisi Genel Kataloğu', 'PDF')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#eceef0] text-slate-900 text-xs font-semibold uppercase tracking-wider hover:bg-slate-200 transition-colors text-center cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Katalog İndir (PDF)</span>
            </button>
            <div className="flex items-center justify-between text-xs text-slate-600 pt-2 px-1">
              <span>CAD / BIM Kütüphanesi</span>
              <span className="text-slate-900 font-medium">Revit · DWG · IFC</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ARTOS SERIES PRODUCTS SHOWCASE */}
      <section className="w-full py-12 bg-[#f7f9fb]" id="artos-urunleri">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold block mb-1">
                MİMARİ ÇÖZÜM YELPAZESİ
              </span>
              <h2 className="text-3xl font-medium text-slate-900 uppercase tracking-tight">
                ARTOS SERİSİ ÜRÜNLERİ
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Projenizin mimari ve iklimsel ihtiyaçlarına uygun sürme sistem modelini seçin.
              </p>
            </div>

            {/* Interactive Category Filter Bar */}
            <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-lg border border-slate-200 self-start">
              {filterButtons.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  className={cn(
                    'px-3.5 py-2 rounded-md text-xs font-medium uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    filter === btn.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  )}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* 7 Main Product Models Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
            {filteredProducts.map((product) => {
              const cardContent = (
                <>
                  <div className="relative w-full aspect-[4/3] bg-[#f2f4f6] overflow-hidden flex items-center justify-center border-b border-slate-200">
                    <ArchImage
                      src={product.imageUrl}
                      alt={product.imageAlt}
                      fallbackTitle={`${product.code} Profil Kesiti`}
                      variant="section"
                      className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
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
                        <span className={cn('font-medium', product.accentColor)}>
                          {product.accentLabel}
                        </span>
                      </div>
                      <h3 className="text-lg font-medium text-slate-900 group-hover:text-black transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-900">
                      <span className="text-slate-500 tabular-nums">
                        Max {product.specs.maxSashWeight}
                      </span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        <span>{product.detailHref ? 'Detay Sayfası' : 'Kesit & Veriler'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </>
              );

              if (product.detailHref) {
                return (
                  <Link
                    key={product.id}
                    href={product.detailHref}
                    className="group flex flex-col bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 rounded overflow-hidden"
                  >
                    {cardContent}
                  </Link>
                );
              }

              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedModel(product)}
                  className="text-left group flex flex-col bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 rounded overflow-hidden cursor-pointer"
                >
                  {cardContent}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Technical Documentation & BIM Center Bar */}
      <section className="w-full py-8 bg-white border-y border-slate-200" id="dokumanlar">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold block">
              MİMARLAR &amp; MÜHENDİSLER İÇİN
            </span>
            <h3 className="text-xl font-medium text-slate-900 uppercase tracking-tight mt-0.5">
              Teknik Dokümantasyon &amp; BIM Kütüphanesi
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Tüm Artos modellerine ait kesit paftaları (DWG), Revit aileleri ve ürün katalogları.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => triggerDownload('Artos Kataloğu', 'PDF')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-[#f2f4f6] hover:bg-[#e6e8ea] border border-slate-200 text-xs text-slate-900 font-medium transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Artos Kataloğu (PDF)</span>
            </button>
            <button
              type="button"
              onClick={() => triggerDownload('Artos CAD Çizimleri', 'DWG')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-[#f2f4f6] hover:bg-[#e6e8ea] border border-slate-200 text-xs text-slate-900 font-medium transition-colors cursor-pointer"
            >
              <DraftingCompass className="w-4 h-4" />
              <span>CAD Çizimleri (DWG)</span>
            </button>
            <button
              type="button"
              onClick={() => triggerDownload('Artos Revit BIM Paketleri', 'RFA / IFC')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-[#f2f4f6] hover:bg-[#e6e8ea] border border-slate-200 text-xs text-slate-900 font-medium transition-colors cursor-pointer"
            >
              <Box className="w-4 h-4" />
              <span>Revit BIM Paketleri</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Quote & Engineering Consultation Inquiry */}
      <section className="w-full py-16 bg-[#f7f9fb]" id="teklif">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold block">
                Mimari Danışmanlık
              </span>
              <h2 className="text-3xl font-medium text-slate-900 uppercase tracking-tight mt-1">
                Projeniz İçin Teklif Alın
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed pt-2">
                Artos serisi ürünlerinden projenize en uygun olanı seçmek, statik hesaplamalar ve
                bütçe çalışması almak için teknik ekibimizle iletişime geçebilirsiniz.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-slate-200 pt-4 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Proje Danışma Hattı</span>
                <span className="text-slate-900 font-medium tabular-nums">+90 (0212) 452 00 50</span>
              </div>
              <div className="flex justify-between">
                <span>Mühendislik Departmanı</span>
                <span className="text-slate-900 font-medium">info@amanossystem.com</span>
              </div>
              <div className="flex justify-between">
                <span>Teklif Geri Dönüş</span>
                <span className="text-slate-900 font-medium">24 Saat İçinde</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <span className="text-[11px] uppercase tracking-wider text-slate-900 font-semibold block">
                Showroom &amp; Uygulama Numuneleri
              </span>
              <p className="text-xs text-slate-600 pt-1 leading-relaxed">
                İstanbul Esenyurt ve Bodrum showroomlarımızda Artos serisi ürünlerin 1:1 ölçekli
                çalışan numunelerini inceleyebilirsiniz.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-lg border border-slate-200">
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                setFormSuccess(true);
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                    Ad Soyad / Yetkili *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Mimar Selim Yılmaz"
                    className="h-11 px-3 bg-[#f7f9fb] border-b border-slate-300 focus:border-slate-900 focus:outline-none text-sm text-slate-900"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                    E-Posta Adresi *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="selim@mimarlik.com"
                    className="h-11 px-3 bg-[#f7f9fb] border-b border-slate-300 focus:border-slate-900 focus:outline-none text-sm text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                    Telefon *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+90 532 000 00 00"
                    className="h-11 px-3 bg-[#f7f9fb] border-b border-slate-300 focus:border-slate-900 focus:outline-none text-sm text-slate-900"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                    İlgilenilen Ürün Modeli
                  </label>
                  <select
                    value={quoteProduct}
                    onChange={(e) => setQuoteProduct(e.target.value)}
                    className="h-11 px-3 bg-[#f7f9fb] border-b border-slate-300 focus:border-slate-900 focus:outline-none text-sm text-slate-900"
                  >
                    <option>SSA 110 Sürme Sistemi</option>
                    <option>SSA 140 Sürme Sistemi</option>
                    <option>SSA 152 Panoramik Sürme</option>
                    <option>SLA 76 Sürme Sistemi</option>
                    <option>SLAT 64 Yalıtımlı Sürme</option>
                    <option>SLAT 83 Yalıtımlı Sürme</option>
                    <option>SAT 120 Kaldır-Sür (Hebe-Schiebe)</option>
                    <option>Mühendislik Önerisi İstiyorum</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                    Tahmini Metraj
                  </label>
                  <select className="h-11 px-3 bg-[#f7f9fb] border-b border-slate-300 focus:border-slate-900 focus:outline-none text-sm text-slate-900">
                    <option>0 - 50 m² (1 - 3 Açıklık)</option>
                    <option>50 - 150 m²</option>
                    <option>150 - 500 m²</option>
                    <option>500 m² ve Üzeri</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                    Proje Türü
                  </label>
                  <select className="h-11 px-3 bg-[#f7f9fb] border-b border-slate-300 focus:border-slate-900 focus:outline-none text-sm text-slate-900">
                    <option value="villa">Müstakil Villa / Malikane</option>
                    <option value="rezidans">Toplu Konut / Rezidans</option>
                    <option value="otel">Otel &amp; Ticari Yapı</option>
                    <option value="restorasyon">Renovasyon / Özel Uygulama</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                  Proje Notları
                </label>
                <textarea
                  rows={3}
                  placeholder="Açıklık genişlikleri, yükseklikler veya özel detaylar..."
                  className="p-3 bg-[#f7f9fb] border-b border-slate-300 focus:border-slate-900 focus:outline-none text-sm text-slate-900 resize-none"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-600 pt-1 cursor-pointer">
                <input required type="checkbox" className="rounded w-4 h-4 text-slate-900" />
                <span>Kişisel verilerimin teklif hazırlanması kapsamında işlenmesini onaylıyorum.</span>
              </label>

              <button
                type="submit"
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer"
              >
                Teklif Talebini Gönder
              </button>

              {formSuccess && (
                <div className="p-4 bg-emerald-50 text-emerald-800 text-xs rounded border border-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Talebiniz başarıyla alındı. Mimari mühendislik ekibimiz en kısa sürede sizinle
                    iletişime geçecektir.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Product Model Technical Modal */}
      {selectedModel && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedModel(null)}
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                  Artos Serisi · {selectedModel.code}
                </span>
                <h3 className="text-xl font-semibold text-slate-900">{selectedModel.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedModel(null)}
                aria-label="Kapat"
                className="p-2 rounded-full hover:bg-slate-100 text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-5">
              <div className="w-full h-56 bg-[#f2f4f6] rounded-lg border border-slate-200 flex items-center justify-center p-4">
                <ArchImage
                  src={selectedModel.imageUrl}
                  alt={selectedModel.imageAlt}
                  fallbackTitle={`${selectedModel.code} Kesit`}
                  variant="section"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{selectedModel.description}</p>
              <div className="divide-y divide-slate-100 text-xs border border-slate-200 rounded-lg px-4">
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-500">Kasa Profil Derinliği</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {selectedModel.specs.frameDepth}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-500">Kanat Genişliği</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {selectedModel.specs.sashWidth}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-500">Maks. Kanat Ağırlığı</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {selectedModel.specs.maxSashWeight}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-500">Cam Kalınlığı</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {selectedModel.specs.glassThickness}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-500">Isı Yalıtım / Performans</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {selectedModel.specs.thermalValue}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuoteProduct(selectedModel.name);
                    setSelectedModel(null);
                    document.getElementById('teklif')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider rounded cursor-pointer"
                >
                  <span>Bu Model İçin Teklif Al</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => triggerDownload(`${selectedModel.code} Teknik Paftası`, 'DWG / PDF')}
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
