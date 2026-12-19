# Sürüm ve yayın

## Sürüm numarası nerelerde yazıyor

Her sürüm yükseltmesinde şu yerlerin hepsi birlikte güncellenir:

| Yer | Ne yazılır |
| --- | --- |
| NOVAMusic: `app/build.gradle` | `versionCode` (tam sayı, her sürümde +1) ve `versionName` (örn. 1.6.8) |
| NOVAMusic: `.github/workflows/android-build.yml` | `gh release create` satırındaki `--title "NOVA Music X.Y.Z (son sürüm)"` |
| Nova-music-link: `version.json` | `versionCode` (build.gradle ile AYNI), `versionName`, `downloadPage` |
| Nova-music-link: `index.html` | Sağ üstteki `<small class="ver">Sürüm X.Y.Z</small>` |
| Nova-music-link: `wiki/pages/degisiklik-gunlugu.md` | `## X.Y.Z — tarih` başlıklı yeni giriş |

## Güncelleme nasıl çalışır

Uygulama açılırken `version.json` indirilir. Oradaki `versionCode` telefondaki uygulamanınkinden büyükse uygulama `downloadPage` adresini açar (`download.html`) ve kapanır. Kullanıcı oradan yeni APK'yı indirir.

## Doğru sıra (önemli)

1. Wiki girişini yaz (kurallar sayfası).
2. Android değişikliğini ve sürümü commit et (`app/build.gradle`, workflow).
3. GitHub Actions derlemesinin **başarılı** bitmesini ve Releases'teki `latest` sürümünün yenilenmesini bekle.
4. **Sonra** `version.json`'ı yükselt ve `index.html`'deki sürüm yazısını değiştir.

Neden: `version.json` APK'dan önce yükselirse eski uygulamalar kullanıcıyı henüz hazır olmayan yeni APK'yı indirmeye yollar.

## Derleme (GitHub Actions)

Dosya: `NOVAMusic/.github/workflows/android-build.yml`, adı "Build NOVA Music APK".

- Tetikleyiciler: `main`'e push (yalnızca `app/**`, `*.gradle`, `settings.gradle` veya workflow dosyası değişince) ve elle çalıştırma.
- İzin: `contents: write`.
- Adımlar: kaynağı al, JDK 17 (Temurin), Gradle 9.4.1 kurulumu, `gradle --no-daemon assembleDebug`, "Publish latest release".
- "Publish latest release": APK'yı `NOVA-Music.apk` adıyla kopyalar, eski `latest` sürümünü ve etiketini siler, yenisini `latest` olarak oluşturur.
- İki ardışık commit iki ayrı derleme başlatır. Sonuncunun başarılı bitmesi yeterlidir.

## APK indirme

Hep son sürüm: `https://github.com/bnmisac12w-coder/NOVAMusic/releases/latest/download/NOVA-Music.apk`

APK debug imzalıdır. Eski uygulamanın üstüne kurulabilir.

## Geçmişten ders: artifact kotası

Önceki workflow APK'yı "artifact" olarak yüklüyordu ve GitHub'ın depolama kotası dolunca derleme başarısız oldu (kod değil, yükleme hatası). Çözüm: artifact yüklemesi kaldırıldı, APK doğrudan Releases'e `latest` olarak konuyor. Releases bu kotaya girmiyor.

## Doğrulanmadı / eksik bilgi

- Workflow'daki eski `v1.6.6` yayın adımlarının (`Prepare release APK`, `softprops/action-gh-release`) silinip silinmediği
- GitHub'da hâlâ duran eski `v1.6.6` yayını (zararsız, elle silinebilir)
- `download.html` içeriği
- Uygulama imzası (keystore) kullanılıp kullanılmadığı
