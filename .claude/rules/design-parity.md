# Tasarım Referansı ve Parite

## Kaynak doğru

`design/*.html` bu projenin **tasarım kaynağıdır**. React bileşenleri bu HTML'lerin
dönüşümüdür. Uyuşmazlıkta HTML referanstır; React tarafı ona uydurulur.

```
design/Amanos_Al_minyum_-__effaf_Header___A__k_Tema.html      → Header / navigasyon
design/Amanos_Al_minyum_-_Hakk_m_zda___Kurumsal.html          → /kurumsal
design/Amanos_Al_minyum_-_Referanslar___K_resel_Projeler.html → /referanslar
design/Amanos_Al_minyum_-__leti_im___Lokasyonlar.html         → /iletisim
design/Amanos_Al_minyum_-_Artos_Serisi_S_rme_Sistemleri...html → /sistemler/artos
design/Amanos_Al_minyum_-_SAT_120_Kald_r-S_r_Sistemi...html    → /sistemler/artos/sat-120
design/prompt.txt                                              → orijinal brief
```

Dosya adları Türkçe karakter kaybıyla bozuk (`S_rme` = `Sürme`). Dosyaları yeniden
adlandırma; yeni bileşen çalışmasında eşleşmeyi bu tablodan yap.

## Parite kontrolü

Tasarıma dokunan iş bittiğinde, iddia etmeden önce doğrula:

1. İlgili `design/*.html` dosyasını aç, bölüm sırasını ve hiyerarşiyi oku.
2. `components/` içindeki karşılığını karşılaştır: bölüm sırası, metin, CTA etiketi,
   görsel, grid kolon sayısı, kırılma noktaları.
3. Fark varsa hangisinin doğru olduğuna karar ver — HTML referans, ama geliştirici
   bilinçli sapmış olabilir. Emin değilsen sor.

Sistematik denetim için `.claude/agents/design-parity-auditor` alt-ajanını kullan
(`/parity-check` komutu bunu tetikler).

## Bilinen bilinçli sapmalar

- View'lar tek büyük dosya; HTML de tek sayfa. Bölümleme yapılmadı.
- `ArchImage` HTML'deki `<img>` etiketlerinin yerini aldı; davranış aynı, ama
  hata durumunda gradient placeholder gösteriyor (HTML'de yok).
- Header koyu tema (`#121416/90` + backdrop-blur), bazı sayfalarda şeffaf başlıyor.
  Bu HTML'deki "Şeffaf Header / Açık Tema" dosyasından geliyor.

## Dikkat

- HTML dosyaları büyük (40–83 KB) ve içlerinde inline `<style>` + Tailwind CDN var.
  Tümünü okumaya çalışma — ihtiyacın olan bölümü hedefle.
- HTML'deki Tailwind sınıfları sürüm farkı taşıyabilir; React tarafı Tailwind 4 `@theme`
  token'larını kullanıyor. Sınıf adını birebir kopyalamak yerine token karşılığını ara.
