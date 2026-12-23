W.SEC={baslangic:'Başlangıç',yardim:'Yardım',yenilikler:'Yenilikler',ai:'AI alanı'};

W.md=function(t){
  return DOMPurify.sanitize(marked.parse(t||''));
};

W.nav=function(cur){
  var order=['baslangic','yardim','yenilikler','ai'],secs={};
  W.pages.forEach(function(p){(secs[p.section]=secs[p.section]||[]).push(p)});
  var keys=order.filter(function(k){return secs[k]}).concat(
    Object.keys(secs).filter(function(k){return order.indexOf(k)<0}));
  var h=keys.map(function(k){
    return '<div class="grp'+(k==='ai'?' ai':'')+'">'+W.esc(W.SEC[k]||k)+'</div>'+
      secs[k].map(function(p){
        return '<a href="#'+W.esc(p.slug)+'" class="'+(p.slug===cur?'on':'')+'">'+W.esc(p.title)+
          (p.audience==='ai'?' <i class="lock">AI</i>':'')+'</a>';
      }).join('');
  }).join('');
  W.$('#side').innerHTML=h+W.tools();
};

W.hero=async function(){
  var v=await W.version();
  return '<section class="hero"><h1>NOVA <b>Music</b></h1>'+
    '<p>Müziğin cebinde. Telefonuna kur, keşfet, dinle.</p>'+
    '<a class="dl" href="'+W.APK+'">Uygulamayı indir'+
    (v&&v.versionName?'<small>sürüm '+W.esc(v.versionName)+'</small>':'')+'</a></section>';
};

W.warn=async function(){
  if(!W.admin)return '';
  var v=await W.version();
  if(!v||!v.versionName)return '';
  var miss=[];
  ['yenilikler','degisiklik-gunlugu'].forEach(function(s){
    var p=W.page(s);
    if(!p||p.body.indexOf('## '+v.versionName)<0)miss.push(s);
  });
  return miss.length?'<div class="warn">Sürüm '+W.esc(v.versionName)+
    ' için wiki girişi eksik: '+miss.map(W.esc).join(', ')+'</div>':'';
};

W.show=async function(){
  var id=(location.hash||'#ana-sayfa').slice(1);
  var p=W.page(id)||W.page('ana-sayfa')||W.pages[0];
  W.nav(p?p.slug:'');
  if(!p){
    W.$('#main').innerHTML='<p>'+(W.err?'Wiki yüklenemedi: '+W.esc(W.err):'Henüz sayfa yok.')+'</p>';
    return;
  }
  W.cur=p;
  var h=await W.warn();
  if(p.slug==='ana-sayfa')h+=await W.hero();
  h+='<article class="md">'+W.md(p.body)+'</article>';
  if(W.admin){
    h+='<div class="adm"><button id="ed" type="button">Düzenle</button> Son güncelleme: '+
      W.esc(new Date(p.updated_at).toLocaleString('tr-TR'))+'</div>';
  }
  W.$('#main').innerHTML=h;
  scrollTo(0,0);
};

W.find=function(q){
  var words=q.toLocaleLowerCase('tr').split(/\s+/).filter(Boolean),out=[];
  W.pages.forEach(function(p){
    var t=p.title+'\n'+p.body,tl=t.toLocaleLowerCase('tr');
    if(!words.every(function(w){return tl.indexOf(w)>-1}))return;
    var i=tl.indexOf(words[0]),s=Math.max(0,i-50);
    var sn=t.slice(s,i+100).replace(/\s+/g,' ');
    out.push('<a class="hit" href="#'+W.esc(p.slug)+'"><b>'+W.esc(p.title)+
      (p.audience==='ai'?' <i class="lock">AI</i>':'')+'</b><span>…'+W.esc(sn)+'…</span></a>');
  });
  W.$('#main').innerHTML='<h1>Arama: '+W.esc(q)+'</h1>'+(out.join('')||'<p>Sonuç yok.</p>');
};

window.addEventListener('hashchange',function(){
  W.$('#side').classList.remove('open');
  W.$('#q').value='';
  W.show();
});
W.$('#menuBtn').onclick=function(){W.$('#side').classList.toggle('open')};
W.$('#side').addEventListener('click',function(e){
  if(e.target.tagName==='A')this.classList.remove('open');
});
W.$('#q').oninput=function(){
  var q=this.value.trim();
  if(q.length<2){W.show();return}
  W.find(q);
};
