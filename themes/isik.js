/* YILBASI ISIKLARI (tema degil, sezonluk susleme). Silmek icin: bu dosyayi, themes/isik.css dosyasini ve index.html icindeki "isik" isaretli 2 satiri sil.
   20 Aralik - 1 Ocak arasi, kullanici o sezon icin kapatmadiysa <html> e nv-xmas sinifi eklenir (kapatma secimi sadece o sezon gecerli, seneye isiklar yine acik baslar); isik.css bunu sadece ucretsiz temalarda gosterir. */
(function(){
  try{
    var d=new Date(),v=(d.getMonth()+1)*100+d.getDate(),season=(v>=1220||v<=101),sid=String(d.getMonth()===0?d.getFullYear()-1:d.getFullYear());
    var api={season:season,
      get:function(){try{return localStorage.getItem('nova_xmas_off')!==sid}catch(e){return true}},
      set:function(on){try{if(on)localStorage.removeItem('nova_xmas_off');else localStorage.setItem('nova_xmas_off',sid)}catch(e){}document.documentElement.classList.toggle('nv-xmas',season&&on)}};
    window.nvXmas=api;
    document.documentElement.classList.toggle('nv-xmas',season&&api.get());
  }catch(e){}
})();
