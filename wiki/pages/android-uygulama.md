# Android uygulaması

Tüm mantık `app/src/main/java/com/example/novamusic/MainActivity.kt` içinde. Paket: `com.example.novamusic`.

## Açılış akışı

1. `onCreate`: bildirim kanalı oluşturulur, sonra `checkForUpdate` çalışır.
2. `checkForUpdate`: `version.json` indirilir (5 sn zaman aşımı). `versionCode` uygulamanınkinden büyükse `downloadPage` adresi tarayıcıda açılır ve uygulama kapanır. Değilse `openMusic` çağrılır. İnternet yoksa kontrol sessizce atlanır.
3. `openMusic`: WebView kurulur (JavaScript açık, DOM storage açık, otomatik oynatma izni açık), `NovaAndroid` adıyla köprü eklenir, site yüklenir, bildirim izni istenir, medya oturumu başlatılır.

## Web ile Android arasındaki köprü (`NovaWebBridge`)

| Fonksiyon | Kim çağırır | Ne yapar |
| --- | --- | --- |
| `update(title, artist, artworkUrl, playing)` | `installMediaObserver` betiği | Bildirimi günceller |
| `action(action)` | web | Oynat/duraklat gibi komutları webe geri yollar |
| `retry()` | offline.html | Siteyi yeniden yükler |

## Bildirimdeki şarkı bilgisi nasıl bulunur

`installMediaObserver` her sayfa yüklenince web sayfasına bir JavaScript yerleştirir. Bu betik saniyede bir şunları okur (öncelik sırasıyla):

1. **Başlık**: mini oynatıcıdaki `#pTitle`, yoksa `navigator.mediaSession.metadata.title`, yoksa çalan `<audio>` elemanının başlığı, yoksa "NOVA Music".
2. **Sanatçı**: `#pArtist`, yoksa mediaSession sanatçısı.
3. **Kapak**: `#pArt` resminin adresi (yalnızca http/https), yoksa mediaSession kapağı, yoksa `<audio>` poster'ı.
4. **Çalıyor mu**: çalan `<audio>` var mı, `window.isPl()` ve mediaSession durumu.

Neden DOM'dan okunuyor: YouTube ve SoundCloud şarkıları mediaSession kaydını doldurmuyor, bu yüzden bildirimde "NOVA Music" yazıyordu (1.6.8'de düzeltildi, telefonda test edilecek).

Hata sayfası başlığının ("Web sayfası mevcut değil") bildirime sızması `document.title` yedeği kaldırılarak giderildi.

## Kapak indirme (`loadArtwork`)

- Adres `https`'e çevrilir, yönlendirmeler (en fazla 5) elle takip edilir, User-Agent gönderilir.
- Başarısız olursa bir kez daha denenir.
- Resim 320 px'e küçültülür (`scaleDown`).
- Şarkı değişince isim hemen yayınlanır, kapak indirilince bildirim yeniden güncellenir.

## Bildirim ve medya oturumu

- `publishPlayback`: MediaSession metadata'sına başlık, sanatçı ve kapak (`ART`, `ALBUM_ART`, `DISPLAY_ICON`) yazılır. Oynatma durumu ve izin verilen eylemler (oynat, duraklat, sonraki, önceki, ileri sar) ayarlanır.
- `showPlaybackNotification`: kanal `nova_music_playback` (düşük önem), bildirim kimliği `4102`. Üç düğme: Önceki, Oynat/Duraklat, Sonraki. Android 13 ve üstünde `POST_NOTIFICATIONS` izni gerekir.
- `updatePlaybackService`: çalarken `NovaPlaybackService` ön plan servisi olarak başlatılır, durunca durdurulur.
- Bildirim düğmeleri `NovaMediaActionReceiver` üzerinden `sendWebAction` ile web sayfasındaki `togglePlay`, `step` fonksiyonlarını tetikler.

## İnternet yok ekranı

- `WebViewClient.onReceivedError`: ana sayfa yüklenemezse `file:///android_asset/offline.html` açılır.
- `offline.html` önce `offline.png` dosyasını arar. Yoksa içindeki SVG çizimi (dünya, kırık uydu, omuz silken astronot, soru işareti) görünür. Şu an PNG yok, SVG çizimi kullanılıyor.

## İkon

- Uyarlanabilir (adaptive) vektör ikon. Dosyalar: `drawable/nova_launcher_foreground.xml`, `mipmap-anydpi-v26/nova_launcher.xml`, `nova_launcher_round.xml`, `values/nova_launcher_colors.xml`.
- Tasarım: koyu yeşil zemin (`#06170E`), yeşil daire (`#22C55E`), içinde beş ses çubuğu (ortadaki yeşil, diğerleri beyaz).
- AndroidManifest: `android:icon="@mipmap/nova_launcher"`, `android:roundIcon="@mipmap/nova_launcher_round"`.
- Android 8 (API 26) altında bu ikon çalışmaz, çünkü eski sürümler için PNG sürümü yok. Pratikte nadir.
- ChatGPT ikili dosya (PNG) aktaramadığı için ikon bilerek XML vektör yapıldı.

## Doğrulanmadı / eksik bilgi

- `NovaPlaybackService.kt` iç ayrıntıları
- `AndroidManifest.xml` izinleri, `minSdk` / `targetSdk`
- Bildirimin küçük simgesi şu an uygulama ikonunu kullanıyor (`applicationInfo.icon`); durum çubuğunda düzgün görünüp görünmediği kontrol edilmedi.