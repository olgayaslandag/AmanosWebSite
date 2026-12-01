# İçerik Modeli — `data/amanosData.ts`

Tek dosya, tek doğruluk kaynağı. Tüm site metni, ürün spesifikasyonu, referans projesi ve
iletişim bilgisi burada. Bir bileşende sabit metin görürsen, o metnin burada olması
gerekebilir — ama önce mevcut desene bak: sayfa başlıkları ve footer etiketleri gibi
krom metinleri bileşende kalıyor.

## Arayüzler

| Arayüz | Amaç |
| --- | --- |
| `HeroSlide` | Ana sayfa hero slider'ı |
| `ArchitecturalSeries` | Mimari seri (Artos, Bromo, Hekla, İda, Logan, Nepal, Toros, Ural) |
| `SeriesModelItem` | `ArchitecturalSeries.models[]` içindeki tek model (SSA 110 vb.) |
| `SeriesProductSpec` | `label` / `value` çifti |
| `OutdoorSystem` | Outdoor sistem (Amber, Zircon, Tornado, Lapis, Solar Veranda, Solar Carport) |
| `SolutionItem` | `/cozumler` kataloğu ve detay sayfaları |
| `ArtosProduct` | Artos ürün ailesi (`specs` alanı `SeriesModelItem`'dan farklı, düz obje) |
| `ReferenceProject` | Referans proje + `caseStudy` bloğu |
| `ReferenceInventoryRow` | Referans tablosu satırı |

## Dışa aktarılan sabitler

`AMANOS_LOGO_PRIMARY`, `AMANOS_LOGO_LIGHT`, `HERO_SLIDES`, `ARCHITECTURAL_SERIES`,
`OUTDOOR_SYSTEMS`, `SOLUTIONS_CATALOG`, `ARTOS_PRODUCTS`, `REFERENCE_PROJECTS`,
`GLOBAL_PROJECT_INVENTORY`, `PROCESS_STEPS`, `CORPORATE_VALUES`, `YOUTUBE_VIDEOS`,
`CONTACT_FAQS`.

## Kimlik ve yönlendirme

- `id` alanı URL slug'ıdır. `ARCHITECTURAL_SERIES` ve `OUTDOOR_SYSTEMS` id'leri
  `/sistemler/[slug]` rotasını besler, `SOLUTIONS_CATALOG` id'leri `/cozumler/[slug]`.
- **Statik rota çakışması:** `artos` id'si hem `HERO_SLIDES` hem `ARCHITECTURAL_SERIES`
  içinde var. `app/sistemler/[slug]/page.tsx` bunu özel olarak dışlar çünkü
  `/sistemler/artos` elle yazılmış. `bromo`, `nepal`, `logan` ise `[slug]` üzerinden
  render edilir.
- `relatedHref` / `href` alanları elle yazılmış. Yeni bir seri eklerken rotanın
  gerçekten var olduğunu doğrula.

## Görsel yolları

- Yerel yollar `/images/...` şeklinde **public köküne göre mutlak**. `public/images/`
  ve `public/images/products/` altında dururlar.
- `src/assets/images/` altındaki 5 dosya kullanılmıyor (AI Studio üretimi). Yeni görsel
  oraya koyma; `public/images/` kullan.
- `next.config.ts` `remotePatterns` sadece `picsum.photos`, `lh3.googleusercontent.com`,
  `amanossystem.com` için açık. Uzak görsel ekleyeceksen hostname'i oraya eklemen
  gerekir, yoksa `next/image` runtime'da hata verir.
- `ArchImage` zaten hata zinciri kuruyor: görsel 404 olursa placeholder'a düşer, sayfa
  kırılmaz. Bu yüzden eksik görsel sessizce geçebilir — görsel ekledikten sonra dosyanın
  gerçekten `public/` altında olduğunu **doğrula**.

## İçerik yazımı

- Tüm kullanıcı metni Türkçe, doğru Türkçe karakterlerle (ş, ğ, ı, İ, ö, ü, ç).
  ASCII'ye düşürme yapma.
- Teknik değerler koddaki biçimiyle korunur: `Uf 2,19 – 3,19 W/m²K`, `SSA 110`,
  `EN 12207 Sınıf 4`, `400 kg`. Birim ve ondalık ayıracı Türkçe (`2,19`), sayıyı
  "düzeltme".
- Standart referansları tutarlı: TS EN 14351-1, ift Rosenheim, Qualicoat Seaside, ISO 9001.
- İletişim bilgisi `SiteChrome.tsx` içindeki `triggerDownload` şablonunda da tekrar
  ediyor. İletişim bilgisini değiştirirsen **hem** `data/amanosData.ts` **hem**
  `SiteChrome.tsx` güncellenmeli.
