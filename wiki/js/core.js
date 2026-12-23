var W={
  URL:'https://igcmeihdkxkczzgneioa.supabase.co',
  KEY:'sb_publishable_XPy0o9PDLBgukREOKQpG4A_AY3gJNs7',
  APK:'https://github.com/bnmisac12w-coder/NOVAMusic/releases/latest/download/NOVA-Music.apk',
  VER:'https://bnmisac12w-coder.github.io/Nova-music-link/version.json',
  pages:[],admin:false,user:null,cur:null,err:''
};
W.$=function(s){return document.querySelector(s)};
W.esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
W.db=window.supabase.createClient(W.URL,W.KEY);

W.load=async function(){
  var r=await W.db.from('wiki_pages').select('*').order('section').order('sort');
  if(r.error){W.err=r.error.message;return}
  W.err='';
  W.pages=r.data||[];
};

W.who=async function(){
  var s=(await W.db.auth.getSession()).data.session;
  W.user=s?s.user:null;
  W.admin=false;
  if(W.user){
    var p=await W.db.from('profiles').select('role').eq('id',W.user.id).maybeSingle();
    W.admin=!!(p.data&&p.data.role==='admin');
  }
};

W.page=function(slug){
  return W.pages.find(function(p){return p.slug===slug});
};

W.version=async function(){
  try{
    var r=await fetch(W.VER+'?t='+Date.now());
    return await r.json();
  }catch(e){return null}
};

W.boot=async function(){
  await W.who();
  await W.load();
  W.show();
  W.db.auth.onAuthStateChange(function(ev){
    if(ev==='SIGNED_OUT'||ev==='SIGNED_IN'){
      var id=W.user?W.user.id:null;
      W.db.auth.getSession().then(function(r){
        var n=r.data.session?r.data.session.user.id:null;
        if(n!==id)location.reload();
      });
    }
  });
};
