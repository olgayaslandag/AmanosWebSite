'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Download,
  Menu,
  X,
  MapPin,
  Building2,
  Mail,
  Phone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AmanosLogo } from './AmanosLogo';
import { ARCHITECTURAL_SERIES, OUTDOOR_SYSTEMS } from '@/data/amanosData';
import { useSiteChrome } from './SiteChrome';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const { openQuoteModal, triggerDownload } = useSiteChrome();

  const [scrolled, setScrolled] = useState(false);
  const [activeMegaTab, setActiveMegaTab] = useState<'mimari' | 'outdoor'>('mimari');
  const [dropdownState, setDropdownState] = useState<{
    path: string;
    menu: 'sistemler' | 'cozumler' | 'kurumsal';
  } | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);

  const openDropdown = dropdownState?.path === pathname ? dropdownState.menu : null;
  const mobileOpen = mobileOpenPath === pathname;

  const setOpenDropdown = (menu: 'sistemler' | 'cozumler' | 'kurumsal' | null) => {
    setDropdownState(menu ? { path: pathname, menu } : null);
  };

  const setMobileOpen = (open: boolean) => {
    setMobileOpenPath(open ? pathname : null);
  };

  const [mobileSections, setMobileSections] = useState<{
    mimari: boolean;
    outdoor: boolean;
  }>({
    mimari: true,
    outdoor: true,
  });

  const toggleMobileSection = (key: 'mimari' | 'outdoor') => {
    setMobileSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpenPath(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  // Home always gets the solid white header; other hero pages stay transparent
  // until scroll, so they still opt into the dark chrome.
  const isTransparentHero =
    pathname !== '/' &&
    (pathname.startsWith('/sistemler') ||
      pathname.startsWith('/cozumler') ||
      pathname === '/referanslar');

  const isSolid = scrolled || !isTransparentHero;
  // Dark chrome (white text, light logo) only over transparent-hero pages.
  const tone: 'light' | 'dark' = isSolid ? 'dark' : 'light';

  return (
    <>
    <header
      className={cn(
        'fixed top-0 left-0 w-full z-40 transition-colors duration-200',
        isSolid ? 'bg-white border-b border-slate-200 shadow-sm' : 'bg-transparent'
      )}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <div className="h-20 w-full max-w-[1440px] mx-auto px-6 lg:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark / Logo */}
        <Link href="/" className="inline-flex items-center whitespace-nowrap shrink-0">
          <AmanosLogo tone={tone} />
        </Link>

        {/* Zone 2: 5 Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 whitespace-nowrap">
          {/* Sistemler Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('sistemler')}
          >
            <Link
              href="/sistemler"
              className={cn(
                'inline-flex items-center gap-1.5 text-[15px] pb-1 transition-colors whitespace-nowrap shrink-0',
                pathname.startsWith('/sistemler')
                  ? tone === 'light'
                    ? 'text-white font-medium border-b-2 border-white'
                    : 'text-slate-900 font-medium border-b-2 border-slate-900'
                  : tone === 'light'
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
              )}
            >
              <span>Sistemler</span>
              <ChevronDown
                className={cn(
                  'w-4 h-4 transition-transform duration-200',
                  openDropdown === 'sistemler' && 'rotate-180'
                )}
              />
            </Link>

            {openDropdown === 'sistemler' && (
              <div className="absolute -left-16 top-full pt-3 w-[840px] z-50">
                <div className="bg-[#121414]/95 backdrop-blur-xl border border-white/10 shadow-2xl rounded-xl p-6 text-white">
                  <div className="grid grid-cols-12 gap-6">
                    {/* Left Column: Main Groups */}
                    <div className="col-span-5 border-r border-slate-200/20 pr-4 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold px-2 mb-2">
                          ÇÖZÜM GRUPLARI
                        </div>
                        <Link
                          href="/sistemler?group=mimari"
                          onMouseEnter={() => setActiveMegaTab('mimari')}
                          onClick={() => setOpenDropdown(null)}
                          className={cn(
                            'w-full text-left p-3.5 rounded-lg border transition-all duration-200 flex items-center justify-between cursor-pointer',
                            activeMegaTab === 'mimari'
                              ? 'border-white/20 bg-white/10 text-white'
                              : 'border-transparent hover:border-white/10 hover:bg-white/5 text-slate-400 hover:text-white'
                          )}
                        >
                          <div className="min-w-0 flex-1 pr-2">
                            <span className="text-[13px] font-semibold tracking-wide block">
                              MİMARİ SİSTEMLER
                            </span>
                            <span className="text-[11px] text-slate-400 block mt-1 leading-snug whitespace-normal">
                              Yüksek performanslı alüminyum profil sistemleri
                            </span>
                          </div>
                          <ChevronRight className="w-4 h-4 shrink-0" />
                        </Link>

                        <Link
                          href="/sistemler?group=outdoor"
                          onMouseEnter={() => setActiveMegaTab('outdoor')}
                          onClick={() => setOpenDropdown(null)}
                          className={cn(
                            'w-full text-left p-3.5 rounded-lg border transition-all duration-200 flex items-center justify-between cursor-pointer',
                            activeMegaTab === 'outdoor'
                              ? 'border-white/20 bg-white/10 text-white'
                              : 'border-transparent hover:border-white/10 hover:bg-white/5 text-slate-400 hover:text-white'
                          )}
                        >
                          <div className="min-w-0 flex-1 pr-2">
                            <span className="text-[13px] font-semibold tracking-wide block">
                              OUTDOOR SİSTEMLER
                            </span>
                            <span className="text-[11px] text-slate-400 block mt-1 leading-snug whitespace-normal">
                              Dış mekan, pergola ve bioklimatik yaşam alanları
                            </span>
                          </div>
                          <ChevronRight className="w-4 h-4 shrink-0" />
                        </Link>
                      </div>

                      <div className="pt-4 border-t border-slate-200/20 mt-4">
                        <button
                          type="button"
                          onClick={() => triggerDownload('Amanos Genel Sistem Kataloğu', 'PDF · 24 MB')}
                          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-xs text-slate-200 hover:text-white transition-all cursor-pointer"
                        >
                          <Download className="w-4 h-4 text-slate-300" />
                          <span className="font-medium">Katalog İndir (PDF)</span>
                        </button>
                        <div className="mt-2 px-1">
                          <Link
                            href="/iletisim"
                            onClick={() => setOpenDropdown(null)}
                            className="text-[11px] text-slate-400 hover:text-white transition-colors flex items-center gap-1 font-medium"
                          >
                            <span>Mimari Destek & Şartnameler</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Dynamic Sub-systems */}
                    <div className="col-span-7 flex flex-col justify-between pl-2">
                      {activeMegaTab === 'mimari' ? (
                        <div className="flex flex-col h-full">
                          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-200/20">
                            <span className="text-[11px] uppercase tracking-widest text-slate-300 font-semibold">
                              MİMARİ ÇÖZÜMLER
                            </span>
                            <span className="text-[11px] text-slate-400">8 Ürün Serisi</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {ARCHITECTURAL_SERIES.map((series) => (
                              <Link
                                key={series.id}
                                href={series.href}
                                onClick={() => setOpenDropdown(null)}
                                className="p-2.5 rounded-lg hover:bg-white/10 border border-transparent hover:border-white/10 transition-all flex flex-col justify-center"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[13px] font-semibold text-white">
                                    {series.name}
                                  </span>
                                  <span className="text-[10px] uppercase tracking-wider text-slate-300 font-medium">
                                    {series.shortTag}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                                  {series.summary}
                                </p>
                              </Link>
                            ))}
                          </div>
                          <div className="pt-3 mt-3 border-t border-slate-200/20 flex items-center justify-between">
                            <Link
                              href="/sistemler?group=mimari"
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white hover:text-slate-200 transition-colors font-medium"
                            >
                              <span>Tüm Mimari Sistemleri İncele</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                            <span className="text-[11px] text-slate-400">
                              Mimari Şartnameler & CAD/BIM
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col h-full">
                          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-200/20">
                            <span className="text-[11px] uppercase tracking-widest text-slate-300 font-semibold">
                              OUTDOOR ÇÖZÜMLERİ
                            </span>
                            <span className="text-[11px] text-slate-400">6 Ürün Grubu</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {OUTDOOR_SYSTEMS.map((sys) => (
                              <Link
                                key={sys.id}
                                href={sys.href}
                                onClick={() => setOpenDropdown(null)}
                                className="p-2.5 rounded-lg hover:bg-white/10 border border-transparent hover:border-white/10 transition-all flex flex-col justify-center"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[13px] font-semibold text-white">
                                    {sys.name}
                                  </span>
                                  <span className="text-[10px] uppercase tracking-wider text-slate-300 font-medium">
                                    {sys.shortTag}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                                  {sys.summary}
                                </p>
                              </Link>
                            ))}
                          </div>
                          <div className="pt-3 mt-3 border-t border-slate-200/20 flex items-center justify-between">
                            <Link
                              href="/sistemler?group=outdoor"
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white hover:text-slate-200 transition-colors font-medium"
                            >
                              <span>Tüm Outdoor Sistemleri İncele</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                            <span className="text-[11px] text-slate-400">
                              Motorlu & Akıllı Otomasyon
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Çözümler Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('cozumler')}
          >
            <Link
              href="/cozumler"
              onClick={() => setOpenDropdown(null)}
              className={cn(
                'inline-flex items-center gap-1 text-[15px] transition-colors pb-1 whitespace-nowrap shrink-0',
                pathname.startsWith('/cozumler')
                  ? tone === 'light'
                    ? 'text-white font-medium border-b-2 border-white'
                    : 'text-slate-900 font-medium border-b-2 border-slate-900'
                  : tone === 'light'
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
              )}
            >
              <span>Çözümler</span>
              <ChevronDown
                className={cn(
                  'w-4 h-4 transition-transform duration-200',
                  openDropdown === 'cozumler' && 'rotate-180'
                )}
              />
            </Link>

            {openDropdown === 'cozumler' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72 z-50">
                <div className="bg-[#121414]/95 backdrop-blur-xl border border-white/10 shadow-2xl rounded-xl p-2 text-white flex flex-col gap-1">
                  {[
                    { label: 'ARTOS SÜRME SİSTEMLER', href: '/cozumler/artos-surme' },
                    { label: 'LOGAN DÜŞEY SÜRME', href: '/cozumler/logan-dusey-surme' },
                    { label: 'CEPHE SİSTEMLERİ', href: '/cozumler/cephe-sistemleri' },
                    { label: 'KAPI & PENCERE SİSTEMLERİ', href: '/cozumler/pencere-kapi' },
                    { label: 'KIŞ BAHÇESİ SİSTEMLERİ', href: '/cozumler/kis-bahcesi' },
                    { label: 'VERANDA SİSTEMLERİ', href: '/cozumler/veranda-sistemler' },
                    { label: 'BİOKLİMATİK SİSTEMLER', href: '/cozumler/bioklimatik-sistemler' },
                    { label: 'OFİS BÖLME SİSTEMLERİ', href: '/cozumler/ofis-bolme' },
                    { label: 'BALKON KAPAMA & ÇİT', href: '/cozumler/balkon-kapama' },
                    { label: 'SOLAR VERANDA & CARPORT', href: '/cozumler/solar-sistemler' },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="px-3 py-2 rounded-lg text-[12px] tracking-wide text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/referanslar"
            className={cn(
              'text-[15px] pb-1 transition-colors whitespace-nowrap shrink-0',
              pathname === '/referanslar'
                ? tone === 'light'
                  ? 'text-white font-medium border-b-2 border-white'
                  : 'text-slate-900 font-medium border-b-2 border-slate-900'
                : tone === 'light'
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
            )}
          >
            Referanslar
          </Link>

          {/* Kurumsal Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('kurumsal')}
          >
            <Link
              href="/kurumsal"
              className={cn(
                'inline-flex items-center gap-1 text-[15px] pb-1 transition-colors whitespace-nowrap shrink-0',
                pathname === '/kurumsal'
                  ? tone === 'light'
                    ? 'text-white font-medium border-b-2 border-white'
                    : 'text-slate-900 font-medium border-b-2 border-slate-900'
                  : tone === 'light'
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
              )}
            >
              <span>Kurumsal</span>
              <ChevronDown
                className={cn(
                  'w-4 h-4 transition-transform duration-200',
                  openDropdown === 'kurumsal' && 'rotate-180'
                )}
              />
            </Link>

            {openDropdown === 'kurumsal' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-64 z-50">
                <div className="bg-[#121414]/95 backdrop-blur-xl border border-white/10 shadow-2xl rounded-xl p-2 text-white flex flex-col gap-1">
                  {[
                    { label: 'AMANOS SİSTEM', href: '/kurumsal' },
                    { label: 'KAYRA METAL TESİSLERİ', href: '/kurumsal#kayra-metal' },
                    { label: 'DEĞERLERİMİZ', href: '/kurumsal#degerlerimiz' },
                    { label: 'ÜRETİM METODOLOJİSİ', href: '/kurumsal#uretim' },
                    { label: 'KÜRESEL PROJELER', href: '/referanslar' },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="px-3 py-2 rounded-lg text-[12px] tracking-wide text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/iletisim"
            className={cn(
              'text-[15px] pb-1 transition-colors whitespace-nowrap shrink-0',
              pathname === '/iletisim'
                ? tone === 'light'
                  ? 'text-white font-medium border-b-2 border-white'
                  : 'text-slate-900 font-medium border-b-2 border-slate-900'
                : tone === 'light'
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
            )}
          >
            İletişim
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className={cn(
              'hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs uppercase tracking-wider font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer',
              tone === 'light'
                ? 'bg-transparent text-white border border-white/70 hover:bg-white hover:text-slate-900'
                : 'bg-slate-900 text-white border border-slate-900 hover:bg-slate-700'
            )}
          >
            Teklif Al
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
            aria-expanded={mobileOpen}
            className={cn(
              'lg:hidden p-2 rounded transition-colors cursor-pointer',
              tone === 'light'
                ? 'text-white hover:bg-white/10'
                : 'text-slate-700 hover:bg-slate-100'
            )}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </header>

    {/* Mobile Off-Canvas Drawer (Matches Footer Menu Structure) */}
    <AnimatePresence>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Slide-over Off-Canvas Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobil Navigasyon Menüsü"
            className="relative z-10 w-[88vw] max-w-[390px] h-[100dvh] bg-[#121416] text-white border-l border-white/10 shadow-2xl flex flex-col"
          >
            {/* Off-Canvas Top Bar */}
            <div className="h-20 px-6 flex items-center justify-between border-b border-white/10 shrink-0">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center"
              >
                <AmanosLogo tone="light" className="h-8 w-auto" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Menüyü Kapat"
                className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Scrollable Body Matching Footer Columns */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {/* Group 1: MİMARİ SİSTEMLER */}
              <div className="border-b border-white/10 pb-5">
                <button
                  type="button"
                  onClick={() => toggleMobileSection('mimari')}
                  className="w-full flex items-center justify-between text-left cursor-pointer group"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-white">
                    MİMARİ SİSTEMLER
                  </span>
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 text-slate-400 transition-transform duration-200',
                      mobileSections.mimari && 'rotate-180 text-white'
                    )}
                  />
                </button>

                {mobileSections.mimari && (
                  <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                    <li>
                      <Link
                        href="/sistemler/artos"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-1.5 hover:text-white transition-colors"
                      >
                        <span>Artos Serisi (Kaldır-Sür &amp; Sürme)</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/sistemler/artos/sat-120"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-1.5 hover:text-white transition-colors"
                      >
                        <span>SAT 120 Kaldır-Sür (Hebe-Schiebe)</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </Link>
                    </li>
                    {ARCHITECTURAL_SERIES.filter((s) => s.id !== 'artos').map((series) => (
                      <li key={series.id}>
                        <Link
                          href={series.href}
                          onClick={() => setMobileOpen(false)}
                          className="w-full flex items-center justify-between py-1.5 text-left hover:text-white transition-colors"
                        >
                          <span>
                            {series.name.replace(' SERİSİ', ' Serisi')} ({series.shortTag})
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                        </Link>
                      </li>
                    ))}
                    <li className="pt-1">
                      <Link
                        href="/sistemler?group=mimari"
                        onClick={() => setMobileOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-white/90 hover:text-white py-1"
                      >
                        <span>Tüm Mimari Sistemleri İncele</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </li>
                  </ul>
                )}
              </div>

              {/* Group 2: OUTDOOR & KURUMSAL */}
              <div className="border-b border-white/10 pb-5">
                <button
                  type="button"
                  onClick={() => toggleMobileSection('outdoor')}
                  className="w-full flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-white">
                    OUTDOOR &amp; KURUMSAL
                  </span>
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 text-slate-400 transition-transform duration-200',
                      mobileSections.outdoor && 'rotate-180 text-white'
                    )}
                  />
                </button>

                {mobileSections.outdoor && (
                  <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                    <li>
                      <Link
                        href="/cozumler"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-1.5 hover:text-white transition-colors"
                      >
                        <span>Tüm Mimari &amp; Outdoor Çözümler</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/sistemler/tornado"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-1.5 hover:text-white transition-colors"
                      >
                        <span>Tornado Bioklimatik Pergola</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/sistemler/amber"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-1.5 hover:text-white transition-colors"
                      >
                        <span>Amber &amp; Zircon Veranda</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/sistemler?group=outdoor"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-1.5 hover:text-white transition-colors"
                      >
                        <span>Lapis &amp; Solar Sistemler</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/kurumsal"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-1.5 hover:text-white transition-colors"
                      >
                        <span>Hakkımızda / Sistem Evi</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/kurumsal#kayra-metal"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-1.5 hover:text-white transition-colors"
                      >
                        <span>Kayra Metal Tesisleri</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/referanslar"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-1.5 hover:text-white transition-colors"
                      >
                        <span>Global Projeler</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/iletisim"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-1.5 hover:text-white transition-colors"
                      >
                        <span>İletişim &amp; Lokasyonlar</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </Link>
                    </li>
                  </ul>
                )}
              </div>

              {/* Group 3: İLETİŞİM */}
              <div className="space-y-3 text-xs text-slate-400">
                <div className="text-xs font-semibold uppercase tracking-wider text-white pb-2 border-b border-white/10">
                  İLETİŞİM
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white block">
                      İstanbul Merkez &amp; Tesis
                    </span>
                    <span className="leading-snug block">
                      Akçaburgaz, 592. Sk No:14/1, PK34522 Esenyurt, İstanbul, TR
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white block">
                      Kırklareli Fabrika
                    </span>
                    <span className="leading-snug block">
                      Sarıcaali Küme Evler No: 311/1, 39750 Lüleburgaz / Kırklareli
                    </span>
                  </div>
                </div>
                <div className="pt-2 border-t border-white/10 space-y-1.5">
                  <a
                    href="mailto:info@amanossystem.com"
                    className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>info@amanossystem.com</span>
                  </a>
                  <a
                    href="tel:+902124520050"
                    className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>+90 (0212) 452 00 50</span>
                  </a>
                  <div className="text-[11px] text-slate-400 pt-0.5 tabular-nums">
                    <span className="text-white font-semibold">Mersis No: </span>
                    0540039627600001
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Bottom CTA */}
            <div className="p-5 border-t border-white/10 bg-[#0e1012] shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openQuoteModal();
                }}
                className="w-full py-3 bg-white text-slate-900 hover:bg-slate-100 text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer"
              >
                Teklif Al
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
    </>
  );
}
