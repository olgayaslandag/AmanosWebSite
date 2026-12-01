---
name: edit-content
description: Use when the user wants to change site copy, product specifications, references, contact details, FAQ or corporate text — anything that lives in data/amanosData.ts. Triggers on phrases like "metni değiştir", "bu bilgiyi güncelle", "ürün özelliklerini ekle", "iletişim bilgisini düzelt", "referans ekle", and on any request naming a visible string on the site. Not for layout, styling or component changes.
---

# İçerik Düzenleme

Tüm site içeriği `data/amanosData.ts` içinde (tek dosya, ~3300 satır). Bu skill o
dosyadaki içeriği güvenle değiştirmeni sağlar.

Önce `.claude/rules/content-model.md` oku — arayüzler, kimlik çakışmaları ve görsel
yolu kuralları orada.

## Adımlar

1. **Hedefi bul.** Kullanıcının gördüğü metni `Grep` ile ara:
   ```bash
   grep -n "görünen metnin bir kısmı" data/amanosData.ts
   ```
   Bulamazsan metin `data/` dışında bir bileşende sabit yazılmış olabilir —
   `grep -rn "metin" components/` ile kontrol et, ama önce şu kuralı uygula:
   **sayfa başlıkları, footer etiketleri ve krom metinleri bileşende kalır.**
   Kullanıcı gerçekten `data/` içeriğini istiyorsa devam et.

2. **Alanı doğrula.** Değiştireceğin alanın arayüzde tanımlı olduğunu kontrol et.
   Yeni bir alan gerekiyorsa arayüzü de güncelle, yoksa `tsc` hata verir.

3. **Değiştir.** En kısa diff. Sadece istenen metni değiştir; komşu alanları
   "iyileştirme" bahanesiyle düzenleme.

4. **Doğrula.**
   ```bash
   npx tsc --noEmit
   ```
   Ardından dosya bütünlüğü: yeni bir görsel yolu veya `href` eklediysen gerçekten
   var olduğunu kontrol et (bkz. `content-model.md`).

## Kurallar

- **Türkçe karakterler korunur.** ş, ğ, ı, İ, ö, ü, ç. ASCII'ye düşürme yapma.
- **Teknik değerleri "düzeltme".** `2,19 W/m²K`, `SSA 110`, `EN 12207 Sınıf 4` koddaki
  biçimiyle kalır. Kullanıcı açıkça istemediyse ondalık ayıracını değiştirme.
- **`id` alanlarını değiştirme.** URL slug'ıdır; `href`'ler ve `generateStaticParams`
  ona bağlı. Değiştirmek istiyorsa gerekçesini sor ve tüm referansları birlikte güncelle.
- **İletişim bilgisi iki yerde.** `data/amanosData.ts` + `SiteChrome.tsx`
  `triggerDownload` şablonu. İkisini birden güncelle.
- **Silme işlemi geri alınamaz** — büyük bir bloğu silmeden önce kullanıcıya onaylat.

## Bitince

Değişen alanları ve doğrulama sonucunu tek satır özetle. Kullanıcı istemediyse commit
yapma.
