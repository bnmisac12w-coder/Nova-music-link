W.save2file=function(name,text,type){
  var a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:type||'text/plain'}));
  a.download=name;
  document.body.appendChild(a);
  a.click();
  a.remove();
};

W.exportAll=function(){
  var t='# NOVA Wiki dışa aktarımı\n\nTarih: '+new Date().toISOString()+'\nSayfa sayısı: '+W.pages.length+
    '\n\nHer sayfa "=== SAYFA ===" satırıyla başlar. İçe aktarma biçimi için wiki-sistemi sayfasına bak.\n';
  W.pages.forEach(function(p){
    t+='\n\n=== SAYFA: '+p.slug+' | kime: '+p.audience+' | bölüm: '+p.section+' | sıra: '+p.sort+
      ' | güncelleme: '+p.updated_at+' ===\n\n'+p.body;
  });
  W.save2file('nova-wiki-'+new Date().toISOString().slice(0,10)+'.md',t,'text/markdown');
};

W.pickImg=function(){
  var i=document.createElement('input');
  i.type='file';
  i.accept='image/*';
  i.onchange=async function(){
    var f=i.files[0],m=W.$('#msg');
    if(!f)return;
    var name=f.name.toLowerCase().replace(/[^a-z0-9.]+/g,'-');
    m.textContent='Yükleniyor…';
    var r=await W.db.storage.from('wiki-images').upload(name,f,{contentType:f.type,upsert:true});
    if(r.error){m.textContent='Hata: '+r.error.message;return}
    var url=W.URL+'/storage/v1/object/public/wiki-images/'+name;
    var b=W.$('#fb'),pos=b.selectionStart||b.value.length;
    b.value=b.value.slice(0,pos)+'\n![açıklama]('+url+')\n'+b.value.slice(pos);
    m.textContent='Yüklendi: '+name;
  };
  i.click();
};

W.importFile=async function(file){
  var arr,ok=0,bad=[];
  try{arr=JSON.parse(await file.text())}catch(e){alert('Dosya geçerli JSON değil.');return}
  if(!Array.isArray(arr))arr=[arr];
  for(var k=0;k<arr.length;k++){
    var it=arr[k];
    if(!it||!/^[a-z0-9-]+$/.test(it.slug||'')){bad.push('adres hatalı: '+(it&&it.slug));continue}
    var c=W.page(it.slug)||{};
    var row={slug:it.slug,title:it.title||c.title||it.slug,
      audience:it.audience||c.audience||'public',section:it.section||c.section||'baslangic',
      sort:it.sort!=null?it.sort:(c.sort||100),body:it.body!=null?it.body:(c.body||'')};
    if(it.prepend&&row.body.indexOf(it.prepend.trim().split('\n')[0])<0){
      var h=row.body.match(/^# .*\n/);
      row.body=h?row.body.slice(0,h[0].length)+'\n'+it.prepend+'\n'+row.body.slice(h[0].length):it.prepend+'\n'+row.body;
    }
    if(it.append&&row.body.indexOf(it.append.trim().split('\n')[0])<0){
      row.body=row.body.replace(/\s+$/,'')+'\n\n'+it.append+'\n';
    }
    var r=await W.db.from('wiki_pages').upsert(row,{onConflict:'slug'});
    if(r.error)bad.push(it.slug+': '+r.error.message);else ok++;
  }
  await W.load();
  W.show();
  alert(ok+' sayfa kaydedildi.'+(bad.length?'\nHatalar:\n'+bad.join('\n'):''));
};

W.$('#imf').onchange=function(){
  if(this.files[0])W.importFile(this.files[0]);
  this.value='';
};
