---
description: Next.js dev sunucusunu başlat ve erişilebilir olduğunu doğrula
allowed-tools: Bash(npm run dev), Bash(npx next:*), Bash(curl:*), Bash(sleep:*), Bash(lsof:*), Bash(kill:*)
---

Next.js dev sunucusunu başlat ve ayakta olduğunu doğrula.

1. Port çakışması kontrolü: `lsof -i :3000` — dinleniyorsa kullanıcıya sor, portu
   kendiliğinden değiştirme.
2. `npm run dev` başlat (arka plana al).
3. Sunucunun ayağa kalkmasını bekle. Çıktıda `Ready in` veya `Local:` satırı gelene
   kadar **en fazla 60 saniye** bekle; `sleep` yerine çıktı dosyasını düzenli kontrol et.
4. Doğrula: `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/` → `200` olmalı.
   Sayfa listesi için `npx next build` çalıştırma; dev sunucusu yeterli.
5. Sonucu kullanıcıya ver: URL, hangi sayfaların 200 döndüğü, sunucunun hangi portta
   çalıştığı. Sunucu hâlâ arka planda çalışıyorsa bunu söyle ve PID'yi ver.

Not: `next.config.ts` içinde `DISABLE_HMR === 'true'` ise HMR devre dışı — normal ortamda
bu env yoktur. Dosya izlemeyi sen devre dışı bırakma.
