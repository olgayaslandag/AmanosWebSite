---
name: design-port
description: Use when the user wants a design-reference HTML file under design/ turned into React components, or wants an existing component re-aligned to its design file. Triggers on phrases like "bu tasarımı koda çevir", "şu html'deki gibi yap", "tasarıma uydur", "design'daki sayfayı yap". Not for reviewing whether an existing port is faithful (use the design-parity-auditor agent or /parity-check).
---

# Tasarım HTML'inden React'e Port

`design/*.html` bu projenin tasarım kaynağıdır. React bileşenleri onun portudur.

Önce `.claude/rules/design-parity.md` (eşleşme tablosu ve sapmalar) ve
`.claude/rules/code-style.md` (Tailwind 4, `cn()`, `ArchImage`) oku.

## 1. HTML'i hedefli oku

Dosyalar 40–83 KB, inline `<style>` + Tailwind CDN içeriyor. **Tamamını okuma.**
İhtiyacın olan bölümü bul:

```bash
grep -n "<section\|<h1\|<h2\|class=\"[^\"]*grid" design/<dosya>.html | head -50
```

Sonra o satır aralığını `Read` ile sınırlı oku.

Dosya adları Türkçe karakter kaybıyla bozuk (`S_rme` = `Sürme`, `A__k` = `Açık`).
Eşleşmeyi `design-parity.md` tablosundan yap.

## 2. Yapıyı çıkar

HTML'i okurken şunları not et:

- Bölüm sırası ve her bölümün başlığı
- Grid kolon sayısı ve kırılma noktaları (`md:grid-cols-3` vb.)
- CTA etiketleri ve hedefleri
- Görsel `src` ve `alt` metni
- Tekrarlayan kart yapıları → bir `.map()` olacak

## 3. React'e çevir

- **Veriyi ayır.** Tekrarlayan her blok `data/amanosData.ts`'e gider; Component
  sadece `.map()` yapar. Veri zaten varsa yeniden kullan.
- **Tailwind 3 → 4 köprüsü.** HTML'deki sınıfı birebir kopyalama. Renk için
  `app/globals.css` → `@theme` içindeki token'ı ara (`bg-surface`, `text-on-surface`).
  Header ve hero üzeri metinlerde mevcut `slate-*` deseni korunur.
- **Görseller `ArchImage` ile.** Çıplak `next/image` veya `<img>` kullanma.
- **Animasyon** HTML'de CSS transition'dır; React tarafında `motion/react` kullan
  (kurulu başka kütüphane ekleme). Mevcut `HomeView.tsx` desenine bak.
- **Koyu/açık** bölümler: HTML'deki iki tema arasındaki geçişi koru.
- Server/client sınırı: sayfa `page.tsx` server kalır, etkileşim `View`'a gider.

## 4. Doğrula

```bash
npx tsc --noEmit && npx eslint .
```

Sonra **parite denetimi yap** — port bitti demek, HTML'e uydu demek değil:

`design-parity-auditor` alt-ajanını çağır (veya `/parity-check`). Bölüm sırası,
metin, sayılar ve grid yapısı için iki taraflı satır numarası ile bulgu isteyin.
Dönen blocking bulguları uygula.

## Bilinçli sapmalar

`design-parity.md` içinde listeli: view'ların tek dosya olması, `ArchImage`'ın
placeholder fallback'i, header'ın koyu tema davranışı. Bunları "hata" olarak
düzeltmeye çalışma.

## Bitince

Port edilen dosyayı, oluşan/değişen bileşen ve veri dosyalarını, parite denetimi
sonucunu özetle.
