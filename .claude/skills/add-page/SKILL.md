---
name: add-page
description: Use when the user wants a new page or route on the site — e.g. "yeni sayfa ekle", "blog sayfası yap", "şu sayfa olsun". Covers the server page + client view pattern, metadata, navigation and static params. Not for adding a product to the data catalogue (use add-system).
---

# Yeni Sayfa / Rota Ekleme

Bu proje tek bir mimari desen izliyor. Onu kopyala, yenisini icat etme.

Önce `.claude/rules/project.md` oku (rota tablosu ve server/client deseni orada).

## Desen

```
app/<rota>/page.tsx        ← server component: metadata + view mount
components/<Ad>View.tsx    ← client component: tüm render ('use client')
```

`page.tsx` **ince olur** (5–20 satır). Tüm görsel iş `View` içinde.

## Adımlar

1. **Rota adı.** Türkçe, küçük harf, tire ayraç, Türkçe karaktersiz
   (`/kurumsal`, `/iletisim`, `/referanslar` mevcut desen). Var olan rota ile
   çakışmadığını kontrol et:
   ```bash
   ls app/
   ```

2. **`app/<rota>/page.tsx`** oluştur. Mevcut bir örneği (ör. `app/kurumsal/page.tsx`)
   şablon al:

   ```tsx
   import type { Metadata } from 'next';
   import { <Ad>View } from '@/components/<Ad>View';

   export const metadata: Metadata = {
     title: '<Sayfa Başlığı> | Amanos Alüminyum',
     description: '<150–160 karakter Türkçe açıklama>',
   };

   export default function <Ad>Page() {
     return <<Ad>View />;
   }
   ```

   - `title` her zaman `| Amanos Alüminyum` ile biter.
   - `description` Türkçe, sayfayı gerçekten tanımlar. Mevcut sayfaların
     `description`'larından üslubu al.
   - Sayfa `searchParams` kullanacaksa: `searchParams: Promise<{...}>` ve `await`
     (Next 15). Örnek: `app/sistemler/page.tsx`.

3. **`components/<Ad>View.tsx`** oluştur. İlk satır `'use client';`.
   Benzer bir View'ı temel al (`KurumsalView` sabit içerik için, `SistemlerCatalogView`
   filtrelenebilir liste için). `Header` ve `Footer` `layout.tsx`'ten geliyor —
   View'a ekleme.

4. **Navigasyon.** Sayfa menüde görünmeli mi?
   ```bash
   grep -n "nav\|href=\"/" components/Header.tsx | head -40
   ```
   Header'daki nav linkleri elle yazılı; yeni rota için oraya ekleme yapılması gerekir.
   Footer da ayrı liste tutuyor — `components/Footer.tsx` kontrol et.

5. **İçerik verisi.** Sayfa metni ve spesifikasyonlar `data/amanosData.ts`'e aittir,
   View içine gömme. Mevcut yapıya uyan bir dizi yoksa kullanıcıya sor:
   yeni bir dizi mi, mevcut bir dizi mi genişletilsin?

6. **Doğrula.**
   ```bash
   npx tsc --noEmit && npx eslint .
   ```
   Ardından `npm run dev` ile rotayı aç, 200 döndüğünü ve sayfanın boş olmadığını
   doğrula. `/dev` komutu bunu yapar.

## Dinamik rota eklerken

`[slug]` rotası ekliyorsan `generateStaticParams` da ekle ve dönüş şeklinin
`{ slug: string }` olduğundan emin ol. Mevcut örnek:
`app/sistemler/[slug]/page.tsx` ve `app/cozumler/[slug]/page.tsx`.

## Bitince

Rotayı, dosyaları ve menüde nerede göründüğünü özetle. Kullanıcı istemediyse commit yapma.
