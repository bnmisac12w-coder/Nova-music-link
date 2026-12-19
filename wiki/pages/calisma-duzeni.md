# Çalışma düzeni

## Kim ne yapar

- **Sen**: ne istediğini söylersin, test edersin, mesajları taşırsın.
- **Claude**: kodu yazar, dosyaları hazırlar, hataları çözer, bu wiki'yi okur ve yazar. Repoya doğrudan erişimi yok.
- **ChatGPT**: GitHub'a erişir. Repoyu okur ve hazır kodu commit eder. Sen Claude'dan aldığın dosya veya mesajı ona verirsin.

## Standart iş akışı

1. Sen isteği Claude'a yazarsın. Claude gerekirse ChatGPT'ye sorulacak soruları verir.
2. Claude değişikliği **dosya** olarak hazırlar (`.txt`, `.xml`, `.kt`) ve ChatGPT'ye yazılacak mesajı verir.
3. Sen dosyaları ChatGPT'ye yüklersin, mesajı yapıştırırsın.
4. ChatGPT commit eder, sonucu yazar, sen Claude'a yapıştırırsın. Claude kodu kontrol eder.
5. GitHub Actions APK'yı derler. Sen indirip test edersin.
6. Wiki güncellenir (zorunlu, bkz. Kurallar).

## Öğrenilen kurallar

- **ChatGPT uzun kodu keser.** Büyük dosyaları baştan yazdırma. Küçük bul-değiştir düzenlemeleri iste. Uzun kodu mesaja yapıştırma, `.txt` dosya olarak yükle.
- **ChatGPT ikili dosya (PNG, zip) aktaramıyor.** İkon gibi görseller XML vektör olarak hazırlanır.
- Mesaj kesilip cevaplar karışırsa **yeni sohbet** aç ve dosyayı yeniden yükle.
- ChatGPT'ye "kodu tahmin etme, eksik görürsen söyle" cümlesini ekle.
- ChatGPT "değişiklik yaptım" derse commit bağlantısına ve gösterdiği koda bak, Claude'a at.
- GitHub'da elle dosya düzenlenmez, her şey ChatGPT ile gider.
- Termux kullanımı şu an gerekmiyor.

## Test listesi (her APK sürümünde)

1. Uygulama açılıyor, sağ üstte doğru sürüm yazıyor.
2. Ana sayfa, "Son Eklenenler", "Tümünü görüntüle" çalışıyor.
3. Şarkı çalarken bildirimde isim ve kapak var (Audius ve admin şarkılarıyla ayrı ayrı dene).
4. İnterneti kapatınca astronotlu "İnternete bağlan" ekranı geliyor, "Tekrar dene" çalışıyor.
5. Bildirim düğmeleri (önceki, oynat/duraklat, sonraki) çalışıyor.
