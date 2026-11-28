'use client';

import React from 'react';
import Link from 'next/link';
import {
  Factory,
  Globe2,
  Building2,
  BadgeCheck,
  Network,
  PlayCircle,
  Compass,
  BookOpen,
  Youtube,
  ArrowRight,
} from 'lucide-react';
import { CORPORATE_VALUES, PROCESS_STEPS, ARCHITECTURAL_SERIES } from '@/data/amanosData';
import { ArchImage } from './ArchImage';

export function KurumsalView() {
  return (
    <div className="flex flex-col w-full bg-[#f7f9fb]">
      {/* 1. Compact Hero Header */}
      <section className="w-full bg-[#121416] text-white pt-32 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 w-full relative z-10 flex flex-col">
          <nav className="flex items-center gap-2 text-[11px] tracking-wider uppercase text-slate-400 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Anasayfa
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-400">Kurumsal</span>
            <span className="text-slate-600">/</span>
            <span className="text-white font-medium">Hakkımızda</span>
          </nav>

          <span className="text-xs uppercase tracking-[0.2em] text-[#ffddb9] font-semibold mb-3">
            2012&apos;DEN GÜNÜMÜZE · SİSTEM EVİ VİZYONU
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-[52px] max-w-5xl text-white font-semibold tracking-tight leading-tight mb-4 text-balance">
            Modern Mimariyi Şekillendiren Alüminyum Sistemleri &amp; Mühendislik Gücü
          </h1>

          <p className="text-base lg:text-lg text-slate-300 max-w-4xl leading-relaxed mb-10">
            Amanos Sistem, Kayra Metal bünyesindeki entegre ekstrüzyon tesisleri ve yüksek
            teknolojili altyapısıyla mimari alüminyum ve inovatif outdoor çözümlerinde dünya
            standartlarında üretim yapmaktadır.
          </p>

          {/* Key Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-white/[0.04] backdrop-blur-md p-6 rounded-xl border border-white/10">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-3xl lg:text-4xl text-white font-semibold tabular-nums">
                  100%
                </span>
                <Factory className="w-5 h-5 text-[#ffddb9]" />
              </div>
              <span className="text-sm font-medium text-white">Yerli Üretim &amp; Tasarım</span>
              <p className="text-xs text-slate-300">
                Entegre tesislerde yerli sermaye gücü ve bağımsız kalıp teknolojisi
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-3xl lg:text-4xl text-white font-semibold tabular-nums">
                  68
                </span>
                <Globe2 className="w-5 h-5 text-[#ffddb9]" />
              </div>
              <span className="text-sm font-medium text-white">Ülkeye Küresel İhracat</span>
              <p className="text-xs text-slate-300">
                5 kıtada 8.950 müşteri ve 23.000+ ton alüminyum sistem sevkiyatı
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-3xl lg:text-4xl text-white font-semibold tabular-nums">
                  35.000<span className="text-base ml-0.5">m²</span>
                </span>
                <Building2 className="w-5 h-5 text-[#ffddb9]" />
              </div>
              <span className="text-sm font-medium text-white">Kapalı Üretim Alanı</span>
              <p className="text-xs text-slate-300">
                Robotik otomasyonlu ekstrüzyon ve elektrostatik toz boya hatları
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-3xl lg:text-4xl text-white font-semibold">ISO / CE</span>
                <BadgeCheck className="w-5 h-5 text-[#ffddb9]" />
              </div>
              <span className="text-sm font-medium text-white">Qualicoat &amp; ift Rosenheim</span>
              <p className="text-xs text-slate-300">
                Uluslararası sızdırmazlık, statik ve kaplama sertifikasyonları
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. "Sistem Evi" Vizyonu & Kayra Metal Entegrasyonu */}
      <section id="kayra-metal" className="w-full py-16 bg-[#f7f9fb]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Editorial Content */}
          <div className="lg:col-span-6 flex flex-col">
            <span className="text-xs uppercase tracking-[0.15em] text-[#505f76] font-semibold mb-2">
              MİMARİ MÜHENDİSLİK &amp; VİZYON
            </span>
            <h2 className="text-3xl lg:text-4xl font-medium text-slate-900 tracking-tight mb-5 leading-tight text-balance">
              Yalnızca Bir Üretici Değil, Projelerin Çözüm Ortağı ve Sistem Destekçisi
            </h2>
            <div className="flex flex-col gap-4 text-slate-600 text-base lg:text-lg leading-relaxed">
              <p>
                2012 yılında geliştirdiği{' '}
                <strong className="text-slate-900 font-medium">Amanos System</strong> markası ile
                mimari sistemler sektöründe öncü bir yer kazanan firmamız, çözüm odaklı üretim
                anlayışını <strong className="text-slate-900 font-medium">&quot;Sistem Evi&quot;</strong>{' '}
                vizyonuyla taçlandırmıştır. Uzman kadromuzla modern teknolojinin getirdiği karmaşık
                mimari ihtiyaçlara pratik, rasyonel ve doğru çözümler sunuyoruz.
              </p>
              <p>
                Her projede mimarların, cephe mühendislerinin ve taahhüt gruplarının ihtiyaçlarını
                derinlemesine anlayarak onlara özel statik mukavemet, ısıl yalıtım ve kesit
                optimizasyonu üretiyoruz.{' '}
                <strong className="text-slate-900 font-medium">Kayra Metal</strong>&apos;in çeyrek
                asrı aşan metalurji deneyimiyle birleşen altyapımız, tasarım aşamasından sahadaki
                montaj denetimine dek kesintisiz bir mühendislik garantisi sağlar.
              </p>
            </div>

            {/* Highlight Box (Clean hairline border without thick left stripe) */}
            <div className="mt-7 p-6 bg-[#f2f4f6] border border-slate-200 rounded-xl">
              <div className="flex items-start gap-4">
                <Network className="w-7 h-7 text-slate-900 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wider text-[#505f76] font-semibold">
                    Uçtan Uca Entegrasyon
                  </span>
                  <p className="text-sm text-slate-900 font-medium leading-normal">
                    Tasarım, Ar-Ge, Ekstrüzyon, Yüzey İşlem (Eloksal &amp; Elektrostatik Toz Boya)
                    ve Hassas Mekanik İşleme süreçlerinin tamamı tek çatı altında gerçekleştirilir.
                  </p>
                </div>
              </div>
            </div>

            {/* Profile Systems Quick Links */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-6 bg-[#eceef0] rounded-lg p-3 text-center">
              {ARCHITECTURAL_SERIES.filter((s) =>
                ['artos', 'bromo', 'hekla', 'nepal'].includes(s.id)
              ).map((series) => (
                <Link
                  key={series.id}
                  href={series.href}
                  className="p-2 rounded hover:bg-white transition-colors"
                >
                  <span className="text-[11px] uppercase text-[#505f76] block font-semibold">
                    {series.shortTag}
                  </span>
                  <span className="text-xs text-slate-900 font-medium">
                    {series.name.replace(' SERİSİ', ' Serisi')}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Industrial & Architectural Showcase Cards */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="relative rounded-xl overflow-hidden group h-[360px] bg-slate-900">
              <ArchImage
                src="/images/arch-17.jpg"
                alt="Modern heavy industry aluminium extrusion plant"
                fallbackTitle="Kayra Metal Entegre Üretim Tesisleri"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131b2e]/90 via-[#131b2e]/30 to-transparent flex flex-col justify-end p-6 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <Factory className="w-4 h-4 text-[#ffddb9]" />
                  <span className="text-[11px] uppercase tracking-wider text-[#ffddb9] font-semibold">
                    Entegre Ekstrüzyon Kampüsü
                  </span>
                </div>
                <h3 className="text-xl font-medium">Kayra Metal Entegre Üretim Tesisleri</h3>
                <p className="text-xs text-slate-200 mt-1 tabular-nums">
                  Yıllık 25.000 ton alüminyum profil işleme kapasitesi ve mikron düzeyinde robotik
                  tolerans.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/sistemler/artos"
                className="relative rounded-xl overflow-hidden group h-[220px] bg-slate-900"
              >
                <ArchImage
                  src="/images/arch-18.jpg"
                  alt="Artos Isı Yalıtımlı Sürme"
                  fallbackTitle="Artos Isı Yalıtımlı Sürme"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                  <span className="text-[11px] uppercase tracking-wider text-slate-300 font-medium">
                    Villa &amp; Rezidans
                  </span>
                  <span className="text-sm font-medium">Artos Isı Yalıtımlı Sürme</span>
                </div>
              </Link>

              <Link
                href="/sistemler/bromo"
                className="relative rounded-xl overflow-hidden group h-[220px] bg-slate-900"
              >
                <ArchImage
                  src="/images/arch-19.jpg"
                  alt="Bromo Strüktürel Silikon Cephe"
                  fallbackTitle="Bromo Strüktürel Silikon Cephe"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                  <span className="text-[11px] uppercase tracking-wider text-slate-300 font-medium">
                    Ticari &amp; Karma Projeler
                  </span>
                  <span className="text-sm font-medium">Bromo Strüktürel Silikon Cephe</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Kurumsal Değerlerimiz (8-card grid) */}
      <section id="degerlerimiz" className="w-full py-16 bg-[#f2f4f6]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.15em] text-[#505f76] font-semibold block mb-1.5">
                İLKELERİMİZ &amp; YAKLAŞIMIMIZ
              </span>
              <h2 className="text-3xl lg:text-4xl font-medium text-slate-900 tracking-tight">
                Geleceği İnşa Eden Kurumsal Değerler
              </h2>
            </div>
            <p className="text-sm lg:text-base text-slate-600 max-w-lg">
              Uluslararası yapı sektöründe güvenin simgesi olmayı, teknolojik inovasyon ile
              sürdürülebilir alüminyum döngüsünü buluşturarak başarıyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 border-t border-slate-300 pt-10">
            {CORPORATE_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className={`flex flex-col gap-1.5 pb-6 ${
                  idx < CORPORATE_VALUES.length - 2 ? 'border-b border-slate-300' : ''
                }`}
              >
                <span className="text-[11px] uppercase tracking-wider text-[#505f76] font-semibold">
                  {val.eyebrow}
                </span>
                <h3 className="text-xl font-medium text-slate-900 tracking-tight">{val.title}</h3>
                <p className="text-sm lg:text-base text-slate-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Entegre Üretim Süreci (5-Step Pipeline) */}
      <section id="uretim" className="w-full py-16 bg-[#f7f9fb]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col">
          <div className="flex flex-col mb-10">
            <span className="text-xs uppercase tracking-[0.15em] text-[#505f76] font-semibold mb-1.5">
              ÜRETİM GÜCÜ &amp; METODOLOJİ
            </span>
            <h2 className="text-3xl lg:text-4xl font-medium text-slate-900 tracking-tight">
              Hammadde Ekstrüzyonundan Şantiye Montajına Entegre Akış
            </h2>
            <p className="text-base lg:text-lg text-slate-600 max-w-3xl mt-2">
              Amanos System ve Kayra Metal tesislerinde her profil parçası, billet dökümünden nihai
              montaj aşamasına kadar sıkı kalite kontrol çemberinden geçer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 border-t border-slate-300 pt-8">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="flex flex-col">
                <div className="text-3xl font-semibold text-slate-900 mb-1 tracking-tight tabular-nums">
                  {step.step}
                </div>
                <span className="text-[11px] uppercase tracking-wider text-[#505f76] font-semibold mb-1">
                  {step.badge}
                </span>
                <h4 className="text-lg font-medium text-slate-900 mb-1.5">{step.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Digital Factory Tour Callout */}
      <section className="w-full py-8 bg-[#f7f9fb]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="bg-[#131b2e] text-white rounded-xl p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-red-400">
                <PlayCircle className="w-8 h-8" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#ffddb9] font-semibold">
                  DİJİTAL FABRİKA TURU &amp; PROJELER
                </span>
                <h3 className="text-2xl lg:text-3xl font-medium text-white tracking-tight">
                  Üretim Hattımızı ve Robotik Süreçlerimizi Yakından İnceleyin
                </h3>
                <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                  Kırklareli Lüleburgaz kampüsümüzdeki son teknoloji ekstrüzyon presleri,
                  elektrostatik boyama tesisleri ve tamamlanan uluslararası referans projelerimizin
                  videolarını resmi kanalımızda keşfedin.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
              <a
                href="https://www.youtube.com/channel/UCHTq24eG3FvWzNyXa4ypNug"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-slate-900 px-6 py-3.5 text-xs uppercase tracking-wider font-semibold rounded hover:bg-slate-100 transition-colors"
              >
                <Youtube className="w-4 h-4 text-red-600" />
                <span>YouTube Kanalını İzle</span>
              </a>
              <Link
                href="/referanslar"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 text-white px-6 py-3.5 text-xs uppercase tracking-wider font-semibold rounded hover:bg-white/20 transition-colors"
              >
                <span>Proje Referansları</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Architectural Consultation CTA Banner */}
      <section className="w-full py-16 bg-[#f2f4f6]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 text-center flex flex-col items-center">
          <span className="text-xs uppercase tracking-[0.2em] text-[#505f76] font-semibold mb-2">
            MİMARİ DANIŞMANLIK &amp; TEKNİK ŞARTNAME
          </span>
          <h2 className="text-3xl lg:text-4xl font-medium text-slate-900 max-w-3xl tracking-tight mb-4 text-balance">
            Mimari projeniz için statik kesit analizi veya sistem şartnamesi mi gerekiyor?
          </h2>
          <p className="text-base lg:text-lg text-slate-600 max-w-2xl mb-8 leading-relaxed">
            Amanos System teknik ofisi; projenizin rüzgar yükü hesapları, cam kombinasyonları ve
            profil detay çizimleri için mimarlara ücretsiz danışmanlık hizmeti sunar.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/iletisim"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 text-xs uppercase tracking-wider font-semibold rounded hover:bg-slate-800 transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span>Teknik Ekibimizle Görüşün</span>
            </Link>
            <Link
              href="/sistemler"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-slate-900 border border-slate-200 px-8 py-4 text-xs uppercase tracking-wider font-semibold rounded hover:bg-slate-50 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>Sistem Kataloglarını İnceleyin</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
