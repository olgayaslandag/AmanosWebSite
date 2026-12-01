# Amanos Alüminyum — Frontend

Kurumsal tanıtım sitesi. Next.js 15 (App Router) + React 19 + TypeScript 5.9 + Tailwind CSS 4.

Site içeriği ve kullanıcı iletişimi **Türkçe**. Kod tanımlayıcıları, yorumlar ve commit
mesajları İngilizce.

Bu dosya sadece giriş noktası. Detaylı kurallar ayrı dosyalarda:

@.claude/rules/project.md
@.claude/rules/code-style.md
@.claude/rules/content-model.md
@.claude/rules/design-parity.md
@.claude/rules/conventions.md

## Hızlı yönlendirme

| İş | Nereye bak |
| --- | --- |
| Metin / ürün / proje verisi değişikliği | `data/amanosData.ts` → `.claude/skills/edit-content` |
| Yeni sistem serisi veya outdoor ürün | `.claude/skills/add-system` |
| Yeni sayfa / rota | `.claude/skills/add-page` |
| Tasarım kontrolü | `design/*.html` → `.claude/skills/` değil, `.claude/agents/design-parity-auditor` |
| Değişiklik sonrası kontrol | `/verify` |
