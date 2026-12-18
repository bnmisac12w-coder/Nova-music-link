# Kurallar

## Altın kural: wiki güncellenmeden iş bitmez

Kod, ayar, görsel, veritabanı veya yayın sürecinde **her değişiklik** için aynı iş içinde şunlar yapılır:

1. **Sürüm yükseltilir** (bkz. Sürüm ve yayın sayfası).
2. **Değişiklik günlüğüne** yeni giriş eklenir. Başlık biçimi tam olarak: `## X.Y.Z — YYYY-AA-GG` (örn. `## 1.6.9 — 2026-12-20`). Altına maddeler: ne değişti, hangi dosyalar, nasıl test edilir.
3. **İlgili wiki sayfası** güncellenir (Android, Web, Veritabanı, Sürüm ve yayın).
4. Wiki'de "doğrulanmadı" yazan bir şey öğrenilmişse o satır doldurulur.

## Sıra

Wiki girişi **koddan önce** commit edilir. Android derlemesi, değişiklik günlüğünde o sürüm yoksa kendini durdurur (aşağıya bak).

## Otomatik kontrol

- **Android derlemesi** (`NOVAMusic/.github/workflows/android-build.yml`): ilk adım "Wiki kontrolü". `app/build.gradle`'daki `versionName` değerini okur ve wiki değişiklik günlüğünde `## <sürüm>` başlığı arar. Yoksa derleme hata verir, APK yayınlanmaz. (Wiki dosyası GitHub'da önbelleğe alındığı için commit'ten sonra bir-iki dakika sürebilir. Hata verirse "Re-run jobs" ile yeniden çalıştır.)
- **Web deposu** (`Nova-music-link/.github/workflows/wiki-check.yml`): `index.html`, `version.json` veya wiki değişince `version.json`'daki `versionName` için günlükte giriş arar. Yoksa kırmızı çarpı çıkar.

## ChatGPT'ye her göreve eklenecek cümle

> Bu değişiklikle birlikte Nova-music-link/wiki/pages/degisiklik-gunlugu.md dosyasına yeni sürüm başlığıyla (## X.Y.Z — tarih) giriş ekle ve ilgili wiki sayfasını güncelle. Wiki'yi koddan ÖNCE commit et.

## Claude için

- Bir işe başlamadan önce `kurallar`, `degisiklik-gunlugu` ve ilgili sayfayı oku.
- Wiki ile kod çelişirse kodu esas al, wiki'yi düzelt ve bunu günlüğe yaz.
- Wiki'ye gizli anahtar, şifre, kişisel bilgi yazma.
