---
description: React bileşenlerini tasarım referans HTML'lerine göre doğrula
allowed-tools: Agent, Read, Grep, Glob, Bash(npx tsc:*), Bash(npx eslint:*)
---

Tasarım paritesini denetle.

1. Kullanıcı hangi sayfa/sayfaları verdiyse onu kullan. Verilmediyse
   `design/*.html` içindeki her sayfayı kapsa, `app/` ile eşleştir.
2. Eşleşme tablosu `CLAUDE.md`'deki `.claude/rules/design-parity.md` içinde.
3. `design-parity-auditor` alt-ajanını çağır. Ajana şu bilgileri ver:
   - İlgili `design/*.html` dosyası
   - Karşılık gelen `components/*.tsx` ve `app/**/page.tsx`
   - Beklenen sonuç: bölüm sırası, metin, CTA, görsel, grid kolonu, kırılma noktası farkları
4. Dönen bulguları uygula. Uygulanamayanları (tasarım kararı, eksik veri) kullanıcıya
   ayrı raporla.

Paritenin kanıtı dosya içeriğidir — tarayıcı ekran görüntüsü değil. HTML dosyası ile
React çıktısını satır satır karşılaştır; "genel olarak benziyor" diye geçme.

Tasarım referansı `.claude/rules/design-parity.md` içindeki kurallara göre okunur.
HTML dosyaları 40–83 KB; tamamını okumak yerine ilgili bölümü hedefle.
