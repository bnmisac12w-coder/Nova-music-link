# Mimari

## Genel resim

NOVA Music iki ayrı GitHub deposundan oluşur:

1. **NOVAMusic** (Android): Kotlin ile yazılmış bir kabuk. İçinde bir WebView var. APK'yı bu depo üretir.
2. **Nova-music-link** (Web): Gerçek müzik oynatıcı. Tek dosya olan `index.html` içinde HTML, CSS ve JavaScript birlikte durur. GitHub Pages ile yayınlanır.

Android uygulaması açılınca WebView, `https://bnmisac12w-coder.github.io/Nova-music-link/` adresini yükler. Yani **arayüz ve müzik mantığı webde**, **bildirim, arka plan servisi ve ikon Android'de**.

## Önemli sonuç

- Web kısmını (index.html) değiştirmek için APK yenilemek gerekmez. Site güncellenince uygulama açılışta yeni halini yükler.
- Bildirim, ikon, internet yok ekranı gibi Android kısımlarını değiştirmek APK yenilemeyi gerektirir.

## Parçalar

| Parça | Nerede | Ne yapar |
| --- | --- | --- |
| WebView kabuğu | NOVAMusic: MainActivity.kt | Siteyi açar, web ile Android arasında köprü kurar |
| Arka plan servisi | NOVAMusic: NovaPlaybackService.kt | Müzik çalarken uygulamanın kapanmamasını sağlar |
| İnternet yok ekranı | NOVAMusic: app/src/main/assets/offline.html | Bağlantı yoksa gösterilir |
| Müzik oynatıcı arayüzü | Nova-music-link: index.html | Listeler, arama, mini oynatıcı, menü |
| Şarkı veritabanı | Supabase (songs tablosu) | Admin'in eklediği şarkılar |
| Şarkı kaynağı | Audius API | Trend ve arama sonuçları |
| Diğer kaynaklar | YouTube, SoundCloud | Admin'in eklediği bazı şarkılar bu kaynaklardan çalar |
| Sürüm kontrolü | Nova-music-link: version.json | Uygulama yeni sürüm var mı diye buna bakar |
| APK yayını | GitHub Releases, `latest` etiketi | Hep son APK burada durur |

## Android dosya yapısı

```
NOVAMusic/
  .github/workflows/android-build.yml
  app/build.gradle                       (versionCode, versionName)
  app/src/main/AndroidManifest.xml
  app/src/main/java/com/example/novamusic/
      MainActivity.kt
      NovaPlaybackService.kt
  app/src/main/assets/offline.html
  app/src/main/res/drawable/nova_launcher_foreground.xml
  app/src/main/res/mipmap-anydpi-v26/nova_launcher.xml
  app/src/main/res/mipmap-anydpi-v26/nova_launcher_round.xml
  app/src/main/res/values/nova_launcher_colors.xml
```

## Web dosya yapısı

```
Nova-music-link/
  index.html          (uygulamanın tamamı)
  version.json        (sürüm kontrolü)
  download.html       (güncelleme indirme sayfası; içeriği doğrulanmadı)
  wiki/               (bu wiki)
  server.mjs          (Termux'ta çalışan ayrı sunucu; APK normal açılışta KULLANMAZ)
```

## Çevrimdışı davranış

- İnternet yokken WebView siteyi yükleyemez. `onReceivedError` devreye girer ve `offline.html` gösterilir ("Tekrar dene" düğmesi siteyi yeniden yükler).
- Çevrimdışı müzik (cihazdaki müzikleri çalma) henüz yapılmadı, bkz. [Yapılacaklar](#bilinen-sorunlar-ve-yapilacaklar).