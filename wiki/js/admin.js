W.tools=function(){
  var h='<div class="grp">Hesap</div><a href="../">← NOVA Music uygulaması</a>';
  if(!W.user)return h+'<a href="#" id="lg">Admin girişi</a>';
  var mail=W.esc(W.user.email||'');
  if(!W.admin)return h+'<small>'+mail+' (admin değil)</small><a href="#" id="lo">Çıkış</a>';
  return h+'<small>'+mail+'</small><a href="#" id="nw">+ Yeni sayfa</a>'+
    '<a href="#" id="ex">AI için dışa aktar</a><a href="#" id="im">İçe aktar</a>'+
    '<a href="#" id="lo">Çıkış</a>';
};

W.edit=function(p){
  var n=p||{slug:'',title:'',body:'# Yeni sayfa\n',audience:'public',section:'baslangic',sort:100};
  var f=function(l,id,v,x){
    return '<label>'+l+'<input id="'+id+'" value="'+W.esc(v)+'" '+(x||'')+'></label>';
  };
  W.$('#main').innerHTML='<form id="f" class="ed"><h1>'+(p?'Düzenle':'Yeni sayfa')+'</h1>'+
    f('Adres (küçük harf ve tire)','fs',n.slug,p?'readonly':'')+
    f('Başlık','ft',n.title)+
    '<label>Kime görünsün<select id="fa"><option value="public">Herkes</option>'+
    '<option value="ai">Sadece admin (AI alanı)</option></select></label>'+
    f('Bölüm (baslangic, yardim, yenilikler, ai)','fc',n.section)+
    f('Sıra','fo',n.sort,'type="number"')+
    '<label>İçerik (Markdown)<textarea id="fb" rows="18">'+W.esc(n.body)+'</textarea></label>'+
    '<div class="row"><button type="submit">Kaydet</button>'+
    '<button type="button" id="cx">Vazgeç</button>'+
    '<button type="button" id="up">Resim ekle</button>'+
    (p?'<button type="button" id="del" class="danger">Sil</button>':'')+
    '</div><p id="msg"></p></form>';
  W.$('#fa').value=n.audience;
  W.$('#f').onsubmit=W.save;
  scrollTo(0,0);
};

W.save=async function(e){
  e.preventDefault();
  var m=W.$('#msg'),slug=W.$('#fs').value.trim();
  if(!/^[a-z0-9-]+$/.test(slug)){m.textContent='Adres sadece küçük harf, rakam ve tire içerebilir.';return}
  var row={slug:slug,title:W.$('#ft').value.trim()||slug,body:W.$('#fb').value,
    audience:W.$('#fa').value,section:W.$('#fc').value.trim()||'baslangic',sort:+W.$('#fo').value||100};
  m.textContent='Kaydediliyor…';
  var r=await W.db.from('wiki_pages').upsert(row,{onConflict:'slug'});
  if(r.error){m.textContent='Hata: '+r.error.message;return}
  await W.load();
  if(location.hash==='#'+slug)W.show();else location.hash='#'+slug;
};

W.del=async function(){
  if(!W.cur||!confirm('"'+W.cur.title+'" sayfası silinsin mi? (Eski hali geçmişte kalır)'))return;
  var r=await W.db.from('wiki_pages').delete().eq('slug',W.cur.slug);
  if(r.error){W.$('#msg').textContent='Hata: '+r.error.message;return}
  await W.load();
  location.hash='#ana-sayfa';
  W.show();
};

document.addEventListener('click',async function(e){
  var id=e.target.id;
  if(!id)return;
  if(id==='lg'){
    e.preventDefault();
    W.db.auth.signInWithOAuth({provider:'google',options:{
      redirectTo:location.origin+location.pathname,queryParams:{prompt:'select_account'}}});
  }else if(id==='lo'){
    e.preventDefault();
    await W.db.auth.signOut();
    location.hash='';
    location.reload();
  }else if(id==='nw'){e.preventDefault();W.edit(null)}
  else if(id==='ed')W.edit(W.cur);
  else if(id==='cx')W.show();
  else if(id==='del')W.del();
  else if(id==='ex'){e.preventDefault();W.exportAll()}
  else if(id==='im'){e.preventDefault();W.$('#imf').click()}
  else if(id==='up')W.pickImg();
});
