# Kod Stili

## TypeScript

- `strict: true`. `any` yok, `@ts-ignore` yok. Kaçınılmazsa `@ts-expect-error` + neden.
- `paths: { "@/*": ["./*"] }` → `@/components/...`, `@/data/amanosData`, `@/lib/utils`.
  Derin `../../` göreli import kullanma.
- Veri tipleri `data/amanosData.ts` içinde tanımlı — oradan import et, ayrıca
  kopya arayüz yazma. Yeni alan gerekiyorsa arayüzü orada güncelle.
- Dışa aktarılan fonksiyonlarda dönüş tipi belirt. Tek satırlık callback'lerde gerek yok.

## React / Next

- Client gerektirmeyen dosyaya `'use client'` ekleme. Sadece state, effect, event
  handler veya tarayıcı API'si kullanan dosyalar client olur.
- Client view'ı server `page.tsx`'ten mount et; `metadata` server tarafında kalsın.
- Liste render'larında `key` zorunlu. Slug ile mount edilen view'larda
  `key={match.system.id}` deseni kullanılıyor — state sızıntısını bu engelliyor.
- `params` ve `searchParams` Next 15'te **Promise**. `await params` deseni zorunlu,
  senkron erişim build'i düşürür.
- Görseller `ArchImage` üzerinden.
- `useEffect` cleanup'ı olan her dinleyici için return et (`Header.tsx` scroll ve
  Escape desenine bak).

## Tailwind 4

- Token'lar `app/globals.css` → `@theme`. Yeni renk/spacing eklerken **oraya** ekle,
  `tailwind.config.js` oluşturma.
- Sabit hex yerine token sınıfı tercih et: `bg-surface`, `text-on-surface`,
  `border-outline-variant`. Yeni token uydurmak yerine mevcut olanı ara:
  `--color-surface*`, `--color-primary*`, `--color-on-primary*`, `--color-secondary*`,
  `--color-tertiary*`, `--color-on-surface*`, `--color-outline*`, `--color-error`.
- Header ve hero üzeri metinlerin çoğu `slate-*` ölçeğini doğrudan kullanıyor; koyu
  bölümlerde bu mevcut deseni izle, token'a zorla çevirme.
- Koşullu sınıflar `cn()` ile birleştirilir. Şablon dizesi + `+` ile birleştirme yapma.
- Rastgele değer (`w-[137px]`) mevcut değilse tercih etme; ölçek değeri kullan.
  Mevcut kod `max-w-[1440px]` ve `bg-[#121416]/90` gibi birkaç bilinçli istisna içeriyor.

## İsimlendirme ve dil

- Bileşen ve dosya adları PascalCase (`Sat120View.tsx`). Hook'lar `use-mobile.ts`
  gibi kebab-case dosyada.
- Türkçe İngilizce karışımı: sınıf/fonksiyon adları İngilizce, kullanıcıya görünen
  metin ve veri alanları Türkçe (`summary`, `highlights` ama içerikleri Türkçe).
- Türkçe büyük harf dönüşümlerinde `toLocaleUpperCase('tr-TR')` gerekir — `toUpperCase()`
  "i" → "I" yapar. Mevcut kodda böyle bir dönüşüm yok; eklerken dikkat et.

## Kısıtlar

- Yeni bağımlılık eklemeden önce: çözüm stdlib/düz CSS/mevcut bağımlılıkla mümkün mü?
  `motion` kurulu — animasyon için başka kütüphane ekleme.
- Kullanıcı istemediyse refactor etme. Değişiklik en kısa diff olsun.
