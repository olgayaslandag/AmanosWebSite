# Proje Yapısı ve Teknoloji

## Stack

| Katman | Seçim | Not |
| --- | --- | --- |
| Framework | Next.js `^15.4.9`, App Router | `app/` altında |
| UI | React `^19.2.1` | Server Component varsayılan |
| Dil | TypeScript `5.9.3`, `strict: true` | `tsc --noEmit` temiz olmalı |
| Stil | Tailwind CSS `4.1.11` | **`tailwind.config.*` yok.** Token'lar `app/globals.css` içindeki `@theme` bloğunda |
| Animasyon | `motion` (`motion/react`) | `next.config.ts` içinde `transpilePackages: ['motion']` |
| İkon | `lucide-react` | Doğrudan import, barrel yok |
| Sınıf birleştirme | `cn()` → `lib/utils.ts` | `clsx` + `tailwind-merge` |
| Varyant | `class-variance-authority` | Kurulu ama kullanımı az |
| Font | `next/font/google` | Rubik (sans), JetBrains Mono → `layout.tsx` |

Kullanılmayan bağımlılıklar: `@google/genai`, `@hookform/resolvers`, `firebase-tools`.
Yeni iş için bunlara güvenme, kullanılmıyorlar.

## Dizin düzeni

```
app/                 rota dosyaları (ince, sadece metadata + view mount)
app/globals.css      @theme tasarım token'ları — tek stil kaynağı
components/          tüm view'lar ve krom (Header, Footer, SiteChrome)
data/amanosData.ts   tüm site içeriği + TS arayüzleri (tek dosya, ~3.3k satır)
design/*.html        tasarım referansı (kaynak doğru — bkz. design-parity.md)
lib/utils.ts         cn()
hooks/use-mobile.ts  useIsMobile()
public/images/       yerel görseller: kök + products/
src/assets/images/   kullanılmıyor (AI Studio kalıntısı) — yeni dosya koyma
```

## Rotolar

| Rota | Dosya | View |
| --- | --- | --- |
| `/` | `app/page.tsx` | `HomeView` |
| `/sistemler` | `app/sistemler/page.tsx` | `SistemlerCatalogView` |
| `/sistemler/artos` | `app/sistemler/artos/page.tsx` | `ArtosView` (elle) |
| `/sistemler/artos/sat-120` | `app/sistemler/artos/sat-120/page.tsx` | `Sat120View` (elle) |
| `/sistemler/[slug]` | `app/sistemler/[slug]/page.tsx` | `SystemDetailView` |
| `/cozumler` | `app/cozumler/page.tsx` | `CozumlerView` (searchParams: `category`) |
| `/cozumler/[slug]` | `app/cozumler/[slug]/page.tsx` | `SolutionDetailView` |
| `/kurumsal` | `app/kurumsal/page.tsx` | `KurumsalView` |
| `/referanslar` | `app/referanslar/page.tsx` | `ReferanslarView` |
| `/iletisim` | `app/iletisim/page.tsx` | `IletisimView` |

Dikkat: `app/sistemler/[slug]/page.tsx` içindeki `findSystemBySlug`, `artos` id'sini
`ARCHITECTURAL_SERIES` tarafından **hariç tutar** (`s.id === slug && s.id !== 'artos'`),
çünkü Artos'un kendi elle yazılmış rotası var. Yeni bir seri eklerken bu istisnayı
kopyalama — yalnızca gerçekten özel bir sayfası olan seriler için ekle.

## Mimari desen

Server/client ayrımı şöyle:

- `app/**/page.tsx` → **server component**. `metadata` / `generateMetadata` ve
  `generateStaticParams` burada durur.
- `components/*View.tsx` → **client component** (`'use client'`). Tüm render burada.
- `components/SiteChrome.tsx` → kök client context. Teklif formu modalı, seri önizleme
  modalı ve indirme toast'ını yönetir. Tüketiciler `useSiteChrome()` kullanır
  (`SiteChromeProvider` dışında çağrılırsa throw eder).
- `components/ArchImage.tsx` → görsel sarmalayıcı. Sırayla `next/image` → ham `<img>`
  → gradient placeholder'a düşer (`onError` zinciri). Yeni görseller bunun üzerinden
  geçmeli; çıplak `next/image` serpiştirme.

Tüm view'lar tek dosyada büyük; alt bileşenlere bölünmemiş. Mevcut dosyayı bölmeye
kalkışma, yeni sayfa da aynı deseni izlesin.

## Ortam ve dağıtım

- `metadata.json` + `package.json` adı `ai-studio-applet` → proje Google AI Studio'da
  üretilmiş. `DISABLE_HMR` webpack kancası da oradan geliyor: **dokunma.**
- `.env.example`: `GEMINI_API_KEY`, `APP_URL`. Kodda hiçbir yerde okunmuyor.
- `next.config.ts`: `output: 'standalone'`, `eslint.ignoreDuringBuilds: true`.
  Bu yüzden lint hatası **build'i düşürmez** — lint ayrıca çalıştırılmalı.
- Test altyapısı yok, Prettier yok. Test framework'ü kendiliğinden ekleme.
