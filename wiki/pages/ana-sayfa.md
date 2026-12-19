# NOVA Wiki

NOVA uygulamalarının tek bilgi kaynağı. Hem insanlar hem Claude için yazıldı. **Bir şeyi değiştirmeden önce buraya bak, değiştirdikten sonra buraya yaz.** Bu zorunludur, ayrıntısı [Kurallar](#kurallar) sayfasında.

## Wiki'deki uygulamalar

- **NOVA Music**: Android uygulaması. İçinde GitHub Pages'ten açılan bir web müzik oynatıcı (WebView) çalışır. Başka NOVA uygulamaları eklenince her biri için ayrı bölüm açılır.

## Hızlı bağlantılar

| Ne | Adres |
| --- | --- |
| Android deposu | https://github.com/bnmisac12w-coder/NOVAMusic |
| Web deposu | https://github.com/bnmisac12w-coder/Nova-music-link |
| Canlı web uygulaması | https://bnmisac12w-coder.github.io/Nova-music-link/ |
| Bu wiki | https://bnmisac12w-coder.github.io/Nova-music-link/wiki/ |
| APK (hep son sürüm) | https://github.com/bnmisac12w-coder/NOVAMusic/releases/latest/download/NOVA-Music.apk |
| Sürüm kontrol dosyası | https://bnmisac12w-coder.github.io/Nova-music-link/version.json |

## Sayfalar

- [Mimari](#mimari): parçalar nasıl birbirine bağlanıyor
- [Android uygulaması](#android-uygulama): Kotlin kısmı, bildirim, ikon
- [Web uygulaması](#web-uygulama): index.html, listeler, ekranlar
- [Veritabanı (Supabase)](#veritabani-supabase): şarkı tablosu
- [Sürüm ve yayın](#surum-ve-yayin): sürüm yükseltme, derleme, indirme
- [Çalışma düzeni](#calisma-duzeni): Claude, ChatGPT ve sen nasıl çalışıyorsunuz
- [Kurallar](#kurallar): wiki zorunluluğu
- [Yapılacaklar ve sorunlar](#bilinen-sorunlar-ve-yapilacaklar)
- [Değişiklik günlüğü](#degisiklik-gunlugu): her sürümde ne değişti

## Claude için okuma yolu

Sayfaların ham metni şu adreslerde durur (`<sayfa>` yerine sayfa dosya adı gelir):

`https://raw.githubusercontent.com/bnmisac12w-coder/Nova-music-link/main/wiki/pages/<sayfa>.md`

Okuma sırası: `kurallar`, `degisiklik-gunlugu` (en üst girişler), sonra işle ilgili sayfa. Güncel sürüm için değişiklik günlüğünün en üstüne bak.

## Gizlilik

Bu wiki herkese açık bir sitede durur. Şifre, gizli anahtar veya kişisel bilgi **yazılmaz**.