# .claude — Amanos Alüminyum Frontend

Bu dizin Claude Code için proje konfigürasyonu. Ne olduğu ve ne zaman devreye girdiği:

## Kurallar (`rules/`)

`CLAUDE.md` bunları `@` import ile her oturumda yükler — yani **her zaman açık**.
Yeni bir kural dosyası eklerken `CLAUDE.md`'ye import satırını da ekle.

| Dosya | İçerik |
| --- | --- |
| `rules/project.md` | Stack, dizin düzeni, rota tablosu, server/client deseni |
| `rules/code-style.md` | TypeScript, React, Tailwind 4 token kuralı |
| `rules/content-model.md` | `data/amanosData.ts` arayüzleri, id çakışmaları, görsel yolları |
| `rules/design-parity.md` | `design/*.html` eşleşme tablosu, bilinçli sapmalar |
| `rules/conventions.md` | Doğrulama komutları, git, yıkıcı işlemler, dil |

## Komutlar (`commands/`)

Kullanıcı `/ad` ile çağırır.

| Komut | İş |
| --- | --- |
| `/verify` | `tsc --noEmit` + `eslint`, hataları raporlar |
| `/parity-check` | Tasarım paritesi denetimi (ajan çağırır) |
| `/dev` | Dev sunucusunu başlatır, 200 yanıtını doğrular |

## Alt-ajanlar (`agents/`)

Agent tool ile çağrılır veya ilgili komut tetikler. Hepsi **read-only** — rapor eder,
düzenlemez.

| Ajan | İş |
| --- | --- |
| `design-parity-auditor` | HTML ↔ React karşılaştırması |
| `content-data-auditor` | Görsel/href/id bütünlüğü |
| `nextjs-reviewer` | Next 15 / React 19 correctness bug avı |
| `a11y-auditor` | Erişilebilirlik denetimi |

## Skill'ler (`skills/`)

Claude göreve göre kendisi açar.

| Skill | Ne zaman |
| --- | --- |
| `edit-content` | `data/amanosData.ts` metin/spesifikasyon değişikliği |
| `add-system` | Yeni seri/sistem/ürün/model ekleme |
| `add-page` | Yeni rota ekleme |
| `design-port` | `design/*.html` → React port |

## Workflow (`workflows/`)

| Script | İş |
| --- | --- |
| `parity-sweep.js` | Site geneli parite taraması + her bulguya çürütme denemesi |

Çağrı: `Workflow` aracı, `{name: "parity-sweep"}`. Daraltma: `args: {pages: ["kurumsal"]}`.
Uzun sürer (6 sayfa × denetim + doğrulama ajanı). Tek sayfa için `/parity-check` daha ucuz.

## Ayarlar (`settings.json`)

`npx tsc` / `npx eslint` / `npm run *` için izin, `.env*` okuma ve `rm -rf`, force-push
 için ret. Kişisel ayar gerekiyorsa `settings.local.json` kullan (otomatik ignore'lı
 olması garanti değil — elle `.gitignore`'a ekle).
