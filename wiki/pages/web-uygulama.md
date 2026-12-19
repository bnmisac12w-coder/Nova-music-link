# Web uygulaması (index.html)

Tüm arayüz tek dosyada: `Nova-music-link/index.html`. Satır numaraları yaklaşık, dosya değiştikçe kayar. Aramak için fonksiyon veya kimlik adını kullan.

## Temel yapı

- **Veri listeleri (`L`)**: `L.trend` (Audius trend), `L.res` (arama sonuçları), `L.fav` (favoriler), `L.new` (Supabase'den gelen admin şarkıları), `L.recentAdd` (ana sayfada gösterilen son eklenenler).
- **Şarkı nesnesi**: `{id, name, artist, art, duration, url, yt, sc, track, createdAt}`.
- **Çalma**: `play(list, i)` kuyruğu kurar ve çalar, `step(d)` önceki/sonraki şarkıya geçer, `togglePlay()` oynat/duraklat, `isPl()` çalıyor mu, `cur()` şu anki şarkı.
- **Medya bilgisi**: `novaMedia(t, state, position, duration)` tarayıcının mediaSession kaydını yazar. YouTube ve SoundCloud şarkılarında bu kayıt dolmayabilir, bu yüzden Android bildirimi mini oynatıcıdaki öğelerden okur (bkz. Android sayfası).
- **Kapak**: `setTrackCover(img, name, art)`.
- **Çizim**: `render()` listeleri yeniden çizer. Ana sayfa satırları ve "Tümünü görüntüle" paneli `render` fonksiyonunu sarmalayarak kendilerini yeniler.

## Ekranlar ve alt menü

Alt menü (`<nav>`): Ana Sayfa (`home`), Ara (`search`), Ekle (`add`, yalnızca admin görür), İstekte bulun (`request`), Hakkımda (`about`). Geçişi `nav button` tıklama kodu yapar, `#v-home`, `#v-request`, `#v-add`, `#v-about` bölümlerinden hangisinin açık olacağını belirler.

## Ana sayfa

- Sağ üstte sürüm yazısı: `<small class="ver">Sürüm 1.6.7</small>`.
- **Trend** satırı: `#hTrend`.
- **Son Eklenenler**: başlık `.sec`, yatay kart satırı `#hNew`. Kartlar `hrow()` ile çizilir, en fazla 10 kart gösterilir. Veri `L.recentAdd` (= `L.new` kopyası, tarih sınırı yok).
- **Tümünü görüntüle** düğmesi `#hAllNew`: tam ekran panel `#allNew` açar (`#anList` içinde tüm admin şarkıları, `#anBack` geri düğmesi). Panel açılırken `history.pushState` kullanıldığı için Android geri tuşu panele kapatır, uygulamadan çıkarmaz. Alt menüye basınca da kapanır. Satırlar `.anrow` sınıfındadır (normal `.row` sınıfından bilerek ayrı, mevcut tıklama kodlarıyla karışmasın diye).
- Panelin z-index değeri (20) mini oynatıcının (30) ve alt menünün (40) altında, böylece onlar görünür kalır.

## Listeler

- `rows(name)`: trend, arama ve favori satırlarını üretir (kalp ve oynat düğmeli).
- `addRows()`: `L.new` için satır üretir.
- Satır stilleri `.row`, ana sayfa kart stilleri `.hrow` ve `.hc`.

## Şarkı kaynakları

- **Audius**: `https://api.audius.co/v1`, trend (`/tracks/trending`), arama (`/tracks/search`), akış (`/tracks/<id>/stream?app_name=NOVA`).
- **Supabase**: admin şarkıları, bkz. [Veritabanı](#veritabani-supabase).
- **YouTube / SoundCloud**: bazı admin şarkıları bu kaynaklarla çalar. Oynatma kodunun ayrıntısı doğrulanmadı.

## Stil değişkenleri

`--g` ana yeşil, `--gd` koyu yeşil vurgu, `--mut` soluk yazı, `--line` çizgi, `--panel` panel rengi, `--bg` sayfa arka planı. Koyu tema.

## Doğrulanmadı / eksik bilgi

- Arama, favoriler, çalma listesi (mini oynatıcıdaki "listeye ekle") kodunun ayrıntısı
- Hesap / giriş sistemi, `adminUI` ile admin yetkisinin nasıl verildiği
- YouTube ve SoundCloud oynatıcı kodu
- "Ayarlar" ve "Profil düzenle" ekranları