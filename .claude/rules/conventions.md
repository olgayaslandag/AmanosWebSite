# Çalışma Kuralları

## Doğrulama

Değişiklikten sonra, "tamam" demeden önce çalıştır:

```bash
npx tsc --noEmit     # tip kontrolü — hata varsa iş bitmemiştir
npx eslint .         # lint
```

`next.config.ts` içinde `eslint.ignoreDuringBuilds: true` olduğu için `next build`
lint hatasını göstermez. Lint'i ayrıca çalıştırmak zorunlu.

Dev sunucusu: `npm run dev`. Üretim derlemesi: `npm run build`.

Test framework'ü yok. Davranışı kanıtlaman gerekiyorsa `npm run dev` + tarayıcı,
veya gerekiyorsa tek seferlik bir doğrulama script'i yaz — kalıcı test altyapısı
kullanıcı istemeden ekleme.

`/verify` komutu bu kontrolleri çalıştırır.

## Git

- Depo `amanos_frontend/` içinde (üst dizin `websites/amanos` değil).
- Commit mesajları Conventional Commits, İngilizce: `feat:`, `fix:`, `chore:`, `refactor:`,
  `style:`, `content:` (içerik verisi için).
- Kullanıcı istemeden commit veya push yapma.
- `package-lock.json` şu an takip edilmiyor (`?? package-lock.json`). Yeni bağımlılık
  kurulursa takibe alınması gerekir — kullanıcıya hatırlat, kendi başına ekleme.
- `tsconfig.json` üzerinde commit edilmemiş değişiklik var. Üzerine yazma.

## Yıkıcı işlemler

Önce sor, sonra yap:

- `data/amanosData.ts` içinden içerik silme (3300+ satır, içerik kaybı geri alınamaz).
- `public/images/` altından görsel silme veya yeniden adlandırma — yollar veriye
  gömülü, sessizce kırılır (`ArchImage` placeholder'a düşer, hata vermez).
- `app/sistemler/[slug]/page.tsx` içindeki `artos` istisnasını kaldırma — rota
  çakışması yaratır.
- `next.config.ts` içindeki `webpack`/`DISABLE_HMR` bloğu — AI Studio tarafından
  yönetiliyor, dokunma.
- `design/*.html` dosyaları — kaynak doğru, üzerine yazma.
- `src/assets/images/` — şu an kullanımda değil; silmeden önce kullanıcıya sor.

## Dil

- Kullanıcıya verilen yanıtlar Türkçe.
- Kod, tanımlayıcılar, commit mesajları, dosya adları İngilizce.
- Site içeriği Türkçe (bkz. `content-model.md`).

## İş akışı

- Önce mevcut deseni oku, sonra yaz. Bu proje tek desen izliyor (server page →
  client view → data). Yeni desen icat etme.
- En küçük diff. İstenmeyen refactor yok, istenmeyen soyutlama yok.
- Yeni bağımlılık eklemeden önce mevcut kurulumun çözüp çözmediğini kontrol et.
- Belirsizlik varsa varsayım yapıp ilerlemek yerine sor.
