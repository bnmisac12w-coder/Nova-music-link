# PRO uyelik (RAFTA)

PRO uyelik su an **kapali**. Herkes tum temalari kullanir, PRO rozetleri gizlidir. Bu klasor gelecekte acmak icin ayrildi.

## Dosyalar ve yerler
- `pro/premium.js` : tek ayar dosyasi. `window.novaPremium = { enforced:false, has:function(){return false} }`
  - `enforced:true` olursa PRO temalar uye olmayanlara kilitlenir ve PRO rozetleri gorunur (`html.pro-on`).
  - `has()` uyenin PRO olup olmadigini soyler. Su an hep false. Acarken profil tablosundan okunmali.
- `index.html` icinde (arama icin `isPrem`, `allowed`, `effective`): tema kaydindaki dorduncu eleman `1` ise tema PRO sayilir.
  PRO temalar: sakura, cyber, matrix. Adminler (`window._as===true`) her zaman kullanir.

## Acarken yapilacaklar
1. Supabase'de `profiles` tablosuna `is_pro boolean default false` ekle (kullanici kendi degerini degistirememeli: `profiles_rol_koru` benzeri tetikleyici).
2. `has()` fonksiyonunu bu alani okuyacak sekilde yaz.
3. Istemci tarafi kontrol sadece gorunum icindir. Gercek koruma icin PRO icerigi sunucuda kontrol edilmeli.
4. `enforced:true` yap.
