---
description: Tip kontrolü ve lint çalıştır, hataları raporla
allowed-tools: Bash(npx tsc:*), Bash(npx eslint:*), Bash(npm run:*)
---

Projeyi doğrula. Sırayla:

1. `npx tsc --noEmit` çalıştır.
2. `npx eslint .` çalıştır.
3. Her ikisi de temizse tek satır onayla: hangi komutların çalıştığını ve sonucu söyle.
4. Hata varsa: dosya:satır ile listele, her biri için en kısa düzeltmeyi öner.
   Kullanıcı istemediyse düzeltmeyi uygulama.

Not: `next.config.ts` içinde `eslint.ignoreDuringBuilds: true` — bu yüzden `npm run build`
lint hatasını gizler. Lint ayrıca çalıştırılmadan "temiz" denemez.

Kullanıcı ek argüman verdiyse (`$ARGUMENTS`), yalnızca o dosya/dizin üzerinde çalıştır:
`npx tsc --noEmit` her zaman tüm projeyi tarar; lint için `npx eslint $ARGUMENTS` kullan.
