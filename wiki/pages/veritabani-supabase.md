# Veritabanı (Supabase)

Admin'in eklediği şarkılar Supabase'de saklanır. Bağlantı `index.html` içinde, sayfanın altındaki bir `<script>` bloğunda kurulur (`window.novaDb`).

- Proje adresi: `https://igcmeihdkxkczzgneioa.supabase.co`
- Kullanılan anahtar "publishable" (herkese açık) anahtardır. Gizli anahtar kodda **olmamalı**. Anahtar değeri bu wiki'ye yazılmaz, `index.html` içinde bakılır.

## `songs` tablosu

| Alan | Anlamı |
| --- | --- |
| song_key | Şarkının kimliği (webde `id` olur) |
| title | Şarkı adı |
| artist | Sanatçı |
| artwork | Kapak resmi adresi |
| url | Ses bağlantısı |
| youtube_id | YouTube kimliği (YouTube şarkısıysa) |
| soundcloud | SoundCloud şarkısı mı (evet/hayır) |
| soundcloud_track | SoundCloud parça bilgisi |
| created_at | Eklenme zamanı |

## Şarkılar nasıl yüklenir

`loadNewSongs()` tabloyu `created_at` azalan sırayla çeker ve `L.new` listesine şu eşlemeyle yazar: `song_key→id`, `title→name`, `artist→artist`, `artwork→art`, `url→url`, `youtube_id→yt`, `soundcloud→sc`, `soundcloud_track→track`, `created_at→createdAt`. Sonra ana sayfa satırlarını (`refreshHomeRows`) ve listeyi yeniler.

## Şarkı ekleme

Admin "Ekle" ekranından şarkı ekler. Kayıt kodu `index.html` içinde `songs` tablosuna yazar (kodun yaklaşık 1273-1285. satırları). Alt menüdeki "Ekle" düğmesi yalnızca admin yetkisi olunca görünür (`adminUI`).

## Doğrulanmadı / eksik bilgi

- Satır erişim kuralları (RLS): kimin ekleyip silebildiği
- Başka tablo olup olmadığı (hesaplar, istekler, favoriler)
- Kapak alanı boş bırakılırsa ne olduğu
