'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Building2, Mail, Phone } from 'lucide-react';
import { AmanosLogo } from './AmanosLogo';
import { ARCHITECTURAL_SERIES } from '@/data/amanosData';

export function Footer() {

  return (
    <footer className="w-full bg-[#f8fafc] border-t border-slate-200 text-slate-600">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-3 pr-0 lg:pr-4 flex flex-col justify-start">
            <div className="space-y-4">
              <Link href="/" className="inline-block">
                <AmanosLogo tone="dark" className="h-8 mb-2" />
              </Link>
              <p className="text-sm text-slate-600 leading-relaxed">
                Amanos Sistem, Kayra Metal bünyesinde modern mimari alüminyum profil ve inovatif
                outdoor sistemlerinde dünya standartlarında üretim gerçekleştirmektedir.
              </p>
              <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider pt-1">
                ISO 9001 · QUALICOAT · CE SERTİFİKALI
              </div>
            </div>
          </div>

          {/* Column 2: Mimari Sistemler */}
          <div className="lg:col-span-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4 pb-2 border-b border-slate-200 inline-block">
              MİMARİ SİSTEMLER
            </span>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/sistemler/artos" className="hover:text-slate-950 transition-colors block py-0.5">
                  Artos Serisi (Kaldır-Sür &amp; Sürme)
                </Link>
              </li>
              <li>
                <Link href="/sistemler/artos/sat-120" className="hover:text-slate-950 transition-colors block py-0.5">
                  SAT 120 Kaldır-Sür (Hebe-Schiebe)
                </Link>
              </li>
              {ARCHITECTURAL_SERIES.filter((s) => s.id !== 'artos').map((series) => (
                <li key={series.id}>
                  <Link
                    href={series.href}
                    className="hover:text-slate-950 transition-colors block py-0.5"
                  >
                    {series.name.replace(' SERİSİ', ' Serisi')} ({series.shortTag})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Outdoor & Kurumsal */}
          <div className="lg:col-span-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4 pb-2 border-b border-slate-200 inline-block">
              OUTDOOR &amp; KURUMSAL
            </span>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/cozumler" className="hover:text-slate-950 transition-colors block py-0.5">
                  Tüm Mimari &amp; Outdoor Çözümler
                </Link>
              </li>
              <li>
                <Link href="/sistemler/tornado" className="hover:text-slate-950 transition-colors block py-0.5">
                  Tornado Bioklimatik Pergola
                </Link>
              </li>
              <li>
                <Link href="/sistemler/amber" className="hover:text-slate-950 transition-colors block py-0.5">
                  Amber &amp; Zircon Veranda
                </Link>
              </li>
              <li>
                <Link href="/sistemler?group=outdoor" className="hover:text-slate-950 transition-colors block py-0.5">
                  Lapis &amp; Solar Sistemler
                </Link>
              </li>
              <li>
                <Link href="/kurumsal" className="hover:text-slate-950 transition-colors block py-0.5">
                  Hakkımızda / Sistem Evi
                </Link>
              </li>
              <li>
                <Link href="/kurumsal#kayra-metal" className="hover:text-slate-950 transition-colors block py-0.5">
                  Kayra Metal Tesisleri
                </Link>
              </li>
              <li>
                <Link href="/referanslar" className="hover:text-slate-950 transition-colors block py-0.5">
                  Global Projeler
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="hover:text-slate-950 transition-colors block py-0.5">
                  İletişim &amp; Lokasyonlar
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: İletişim (Right) */}
          <div className="lg:col-span-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4 pb-2 border-b border-slate-200 inline-block">
              İLETİŞİM
            </span>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-900 block">
                    İstanbul Merkez &amp; Tesis
                  </span>
                  <span className="text-xs text-slate-600 block leading-snug">
                    Akçaburgaz, 592. Sk No:14/1, PK34522 Esenyurt, İstanbul, TR
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-900 block">
                    Kırklareli Fabrika
                  </span>
                  <span className="text-xs text-slate-600 block leading-snug">
                    Sarıcaali Küme Evler No: 311/1, 39750 Lüleburgaz / Kırklareli
                  </span>
                </div>
              </div>
              <div className="pt-2.5 border-t border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-slate-700 shrink-0" />
                  <a
                    href="mailto:info@amanossystem.com"
                    className="text-xs text-slate-600 hover:text-slate-950 transition-colors"
                  >
                    info@amanossystem.com
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-slate-700 shrink-0" />
                  <a
                    href="tel:+902124520050"
                    className="text-xs text-slate-600 hover:text-slate-950 transition-colors tabular-nums"
                  >
                    +90 (0212) 452 00 50
                  </a>
                </div>
                <div className="text-[11px] text-slate-500 pt-0.5 tabular-nums">
                  <span className="text-slate-900 font-semibold">Mersis No: </span>
                  0540039627600001
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © 2025 Amanos Sistem. Tüm hakları saklıdır. Bir Kayra Metal iştirakidir. · Mersis No: 0540039627600001
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/kurumsal" className="hover:text-slate-950 transition-colors">
              Kalite &amp; Sertifikalar
            </Link>
            <Link href="/iletisim" className="hover:text-slate-950 transition-colors">
              KVKK Aydınlatma Metni
            </Link>
            <Link href="/sistemler" className="hover:text-slate-950 transition-colors">
              Katalog &amp; Teknik Dökümanlar
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
