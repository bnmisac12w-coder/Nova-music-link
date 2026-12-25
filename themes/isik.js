/* YILBASI ISIKLARI (tema degil, sezonluk susleme). Silmek icin: bu dosyayi, themes/isik.css dosyasini ve index.html icindeki "isik" isaretli 2 satiri sil.
   20 Aralik - 1 Ocak arasi, kullanici kapatmadiysa <html> e nv-xmas sinifi eklenir; isik.css bunu sadece ucretsiz temalarda gosterir. */
(function(){
  try{
    var d=new Date(),v=(d.getMonth()+1)*100+d.getDate(),season=(v>=1220||v<=101);
    var api={season:season,
      get:function(){try{return localStorage.getItem('nova_xmas')!=='off'}catch(e){return true}},
      set:function(on){try{localStorage.setItem('nova_xmas',on?'on':'off')}catch(e){}document.documentElement.classList.toggle('nv-xmas',season&&on)}};
    window.nvXmas=api;
    document.documentElement.classList.toggle('nv-xmas',season&&api.get());
  }catch(e){}
})();
