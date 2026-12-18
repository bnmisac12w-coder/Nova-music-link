# Değişiklik günlüğü

En yeni üstte. Her sürüm başlığı `## X.Y.Z — YYYY-AA-GG` biçiminde olmalı (otomatik kontrol buna bakar).

## 1.6.8 — 2026-12-18

Android:
- Bildirim, şarkı adını, sanatçıyı ve kapağı artık doğrudan mini oynatıcıdan (`#pTitle`, `#pArtist`, `#pArt`) okuyor. Admin'in eklediği YouTube/SoundCloud şarkılarında bildirimde "NOVA Music" yazması düzeldi.
- Çalıyor bilgisi `window.isPl()` ile de kontrol ediliyor.
- Dosyalar: `MainActivity.kt` (`installMediaObserver`), `app/build.gradle` (versionCode 8, versionName 1.6.8), `android-build.yml` (yayın başlığı).
- Test: admin'in eklediği bir şarkıyı çal, bildirimde isim ve kapak çıkmalı.
- Web sitesi sürüm yazısı ve version.json henüz 1.6.7'de, derleme başarılı olunca 1.6.8'e çekilecek.

Wiki:
- İlk wiki sayfaları yazıldı, zorunlu güncelleme kuralı ve otomatik kontroller eklendi.

## 1.6.7 — 2026-12-18

Web:
- "Son Eklenenler" artık son 5 günle sınırlı değil, son 10 admin şarkısını gösteriyor.
- Başlığın sağına "Tümünü görüntüle" eklendi. Tam ekran panelde tüm admin şarkıları listeleniyor. Android geri tuşu paneli kapatıyor.
- Sağ üstteki sürüm yazısı 1.6.7 oldu.
- Dosyalar: `index.html`, `version.json` (versionCode 7).

Android:
- Yeni uygulama ikonu: koyu yeşil zemin, yeşil daire ve beş ses çubuğu. Vektör (XML) olarak eklendi, manifest güncellendi.
- Kapak indirme sağlamlaştırıldı: yönlendirme takibi, http→https, yeniden deneme. Kapak üç medya alanına yazılıyor (`ART`, `ALBUM_ART`, `DISPLAY_ICON`).
- Dosyalar: `MainActivity.kt`, `AndroidManifest.xml`, `res/drawable/nova_launcher_foreground.xml`, `res/mipmap-anydpi-v26/nova_launcher*.xml`, `res/values/nova_launcher_colors.xml`, `app/build.gradle` (versionCode 7).
- Yayın: APK artık GitHub Releases'te `latest` etiketiyle yayınlanıyor, her derlemede eskisinin üstüne yazılıyor.

## 1.6.6 sonrası (sürüm yükseltilmeden) — 2026-12-17

Android:
- İnternet yokken açılışta bildirimde "Web sayfası mevcut değil" yazması giderildi (`document.title` yedeği kaldırıldı, ortada şarkı yoksa bildirim güncellenmiyor).
- İnternet yok ekranı eklendi (`assets/offline.html`, `onReceivedError`, "Tekrar dene" için `NovaAndroid.retry()` köprüsü). Dünya, kırık uydu ve omuz silken astronot çizimi.
- Şarkı değişince bildirim ismi hemen yayınlanıyor, kapak sonradan geliyor. Kapak inemezse eski şarkının kapağı kalmıyor.
- Derleme: artifact kotası dolduğu için APK yayını Releases'e taşındı (`latest`).

## 1.6.6 ve öncesi

Bu wiki'den önceki sürümlerin ayrıntısı kayıtlı değil. Mevcut özellikler Mimari, Android ve Web sayfalarında anlatılıyor.
