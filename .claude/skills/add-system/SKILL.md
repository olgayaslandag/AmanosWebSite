---
name: add-system
description: Use when the user wants to add a new architectural series, outdoor system, solution, or product model to the site catalogue — e.g. "yeni seri ekle", "yeni bir outdoor sistem", "ürün modeli ekle", "kataloğa ekle". Covers the data entry, the route, the navigation and the images. Not for editing existing entries (use edit-content).
---

# Yeni Sistem / Ürün Ekleme

Bu iş birkaç dosyaya dokunur. Sırayı izle, her adımda doğrula.

Önce `.claude/rules/content-model.md` ve `.claude/rules/project.md` oku.

## 1. Nereye ekleneceğine karar ver

| Ne ekleniyor | Dizi |
| --- | --- |
| Mimari seri (cephe, doğrama, sürme) | `ARCHITECTURAL_SERIES` |
| Bu serinin alt modeli | o serinin `models[]` dizisi |
| Outdoor sistem (pergola, veranda) | `OUTDOOR_SYSTEMS` |
| Çözüm kataloğu girişi | `SOLUTIONS_CATALOG` |
| Artos ürün ailesi | `ARTOS_PRODUCTS` |

Kullanıcının "seri" mi "çözüm" mü istediği belirsizse sor — ikisi farklı rotalara
gidiyor.

## 2. Veri girişi

- Mevcut bir girdiyi **şablon olarak kopyala** (aynı dizi içinden), alanları doldur.
  Arayüzü sıfırdan yazma.
- `id` seçimi: slug olacak, küçük harf, tire ayraç, Türkçe karaktersiz
  (`kis-bahcesi`, `solar-veranda`). **Çakışma kontrolü yap:**
  ```bash
  grep -n "id: '<yeni-id>'" data/amanosData.ts
  ```
  `artos` ile çakışma özellikle tehlikeli — bkz. `content-model.md`.
- Tüm alanları doldur. Boş `string` bırakma; `tsc` yakalamaz ama sayfa boş görünür.
- Görselleri `public/images/` veya `public/images/products/` altına koy ve yolu
  `/images/...` olarak yaz. Dosyanın gerçekten var olduğunu doğrula —
  `ArchImage` eksik görselde hata vermez, sessizce placeholder gösterir.

## 3. Rota

- Çoğu durumda **ek dosya gerekmez.** `/sistemler/[slug]` `generateStaticParams` ile
  `ARCHITECTURAL_SERIES` (artos hariç) + `OUTDOOR_SYSTEMS` üzerinden otomatik üretilir;
  `/cozumler/[slug]` de öyle.
- `generateStaticParams`'ı elle genişletme — diziye eklemek yeterli.
- **Elle rota gerekir** yalnızca seri kendine özel bir sayfa hak ediyorsa
  (Artos ve SAT 120 gibi). O zaman: `app/sistemler/<id>/page.tsx` + yeni bir
  `components/<X>View.tsx` + `[slug]/page.tsx` içindeki `findSystemBySlug`'a istisna.
  Bu istisnayı **son çare** olarak ekle, kullanıcıya neden gerektiğini söyle.

## 4. Navigasyon ve çapraz referans

Menü ve footer veriden besleniyor, ama kontrol et:

```bash
grep -n "ARCHITECTURAL_SERIES\|OUTDOOR_SYSTEMS" components/Header.tsx components/Footer.tsx
```

- Header mega menü iki gruba ayırıyor (`mimari` / `outdoor`) — yeni girdi doğru gruba
  düşüyor mu?
- Footer seri listesini basıyor — sığdı mı?
- `HERO_SLIDES` veya `SOLUTIONS_CATALOG` içindeki `ctaHref` / `relatedHref` yeni sisteme
  atıf yapmalı mı?

## 5. Doğrula

```bash
npx tsc --noEmit && npx eslint .
```

Sonra içerik bütünlüğü — `content-data-auditor` alt-ajanını çağır veya elle:

```bash
grep -oP "(?<=imageUrl: ')[^']+" data/amanosData.ts | grep '^/' | sort -u | \
  while read p; do [ -f "public$p" ] || echo "MISSING public$p"; done
```

## Bitince

Eklenen girdiyi, rotasını (`/sistemler/<id>`) ve hangi menülerde görüneceğini özetle.
