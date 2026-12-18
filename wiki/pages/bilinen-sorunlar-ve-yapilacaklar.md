# Yapılacaklar ve sorunlar

## Yapılacaklar

| İş | Durum | Not |
| --- | --- | --- |
| Çevrimdışı müzik: cihazdaki müziklere erişip internetsiz çalma | Karar bekliyor | Seçenek 1: kullanıcı dosya seçer (izin gerekmez). Seçenek 2: telefondaki tüm müzikler otomatik listelenir (depolama izni, Kotlin tarafı gerekir). Claude seçenek 2'yi öneriyor. |
| Alt menüye "Cihazdaki müzikler" sekmesi | Çevrimdışı müziğe bağlı | Eskiden "İndirilenler" diye planlandı. Şarkı indirme **yapılmayacak** (karar verildi). |
| İnternet yok ekranı için GPT'nin çizdiği şeffaf PNG | Bekliyor | `app/src/main/assets/offline.png` olarak eklenirse otomatik kullanılır. Şimdilik Claude'un SVG çizimi görünüyor. |
| İnternet yokken "Cihazdaki müziklere git" düğmesi | Çevrimdışı müziğe bağlı | |
| Web sitesi sürüm yazısını ve version.json'ı 1.6.8'e çekme | Bekliyor | Android 1.6.8 derlemesi başarılı olunca (sıra kuralına bak). |

## Fikirler (istenirse)

- Uyku zamanlayıcısı (15/30/60 dk)
- Son çalınanlar
- Karıştır / tekrar düğmeleri

Not: favoriler (kalp düğmesi) ve mini oynatıcıda "listeye ekle" düğmesi zaten var.

## Bilinen sorunlar

| Sorun | Durum |
| --- | --- |
| Bildirimde YouTube/SoundCloud şarkılarının adı ve kapağı çıkmıyordu | 1.6.8'de düzeltildi, telefonda doğrulanması bekleniyor |
| Bildirimde bazı şarkılarda kapak gelmiyordu (Audius) | 1.6.7'de kapak indirme sağlamlaştırıldı, doğrulama bekleniyor |
| Eski ikon önbellekte kalabiliyor | Telefonu yeniden başlatmak veya uygulamayı silip kurmak çözer |
| Android 8 altında yeni ikon çalışmaz | Bilinen sınır, PNG yedeği yok |

## Çözülmüş büyük sorunlar

- İnternet yokken bildirimde "Web sayfası mevcut değil" yazması (1.6.6 sonrası, `document.title` yedeği kaldırıldı).
- GitHub Actions artifact kotası dolduğu için APK derlenememesi (Releases'e geçildi).
- Kapak indirilene kadar bildirim ismi de güncellenmiyordu (isim artık hemen yayınlanıyor).
- Ana sayfada "Son Eklenenler"in yalnızca son 5 günü göstermesi (1.6.7'de kaldırıldı).

## Wiki'de doldurulacak boşluklar

Ayrıntılar için repodan okunacak (ChatGPT'ye "şu dosyayı oku ve wiki sayfasına ekle" diye sorulur):

- NovaPlaybackService.kt ayrıntıları, AndroidManifest izinleri, minSdk/targetSdk
- download.html içeriği
- Admin yetkisi ve giriş (hesap) sistemi
- YouTube ve SoundCloud oynatma kodu
- Supabase satır erişim kuralları ve diğer tablolar
- Arama, favori ve çalma listesi kodu
- Workflow'daki eski v1.6.6 yayın adımlarının durumu
