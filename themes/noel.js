/* NOEL TEMASI (kar yagisi). Silmek icin: bu dosyayi, themes/noel.css dosyasini ve index.html icindeki "noel" isaretli 2 satiri sil.
   auto: 20 Aralik - 2 Ocak arasinda, kullanici kendi temasini secmemisse otomatik acilir. Istedigin zaman Ayarlar'dan elle de secilir. */
(function(){
  function flake(S,top){var r=1+S.R()*2.6;return{x:S.R()*S.W,y:top?-6:S.R()*S.H,r:r,vy:20+r*12+S.R()*10,ph:S.R()*6.28,pf:.5+S.R(),pa:6+S.R()*12,a:.45+S.R()*.5}}
  var def={
    id:'noel',name:'Noel',color:'#0a1c16',premium:true,auto:{from:[12,20],to:[1,2]},
    init:function(S){var n=Math.max(26,Math.min(48,Math.round(S.W/9)));for(var i=0;i<n;i++)S.P.push(flake(S,false))},
    step:function(S,dt){
      var cx=S.cx,P=S.P;cx.clearRect(0,0,S.W,S.H);cx.fillStyle='#fff';
      for(var i=0;i<P.length;i++){var p=P[i];
        p.ph+=p.pf*dt;p.y+=p.vy*dt;p.x+=Math.cos(p.ph)*p.pa*dt;
        if(p.y>S.H+6){P[i]=p=flake(S,true)}
        cx.globalAlpha=p.a;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.2832);cx.fill();
      }
      cx.globalAlpha=1;
    }
  };
  /* Sezon (20 Aralik - 2 Ocak): ucretsiz temalarda isik zinciri */
  try{var d=new Date(),v=(d.getMonth()+1)*100+d.getDate();if(v>=1220||v<=102)document.documentElement.classList.add('nv-xmas')}catch(e){}
  if(window.novaTheme)window.novaTheme.add(def);
  else (window.__novaThemeQ=window.__novaThemeQ||[]).push(def);
})();
