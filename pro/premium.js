/* PRO (premium) ayari. Su an herkese acik. Kapatip PRO temalari kilitlemek icin enforced:true yap.
   Adminler PRO olmadan da kullanir. Uyelik eklenince has() fonksiyonu profilden okuyacak. */
window.novaPremium={enforced:false,has:function(){return false}};

try{if(window.novaPremium&&window.novaPremium.enforced)document.documentElement.classList.add('pro-on')}catch(e){}
