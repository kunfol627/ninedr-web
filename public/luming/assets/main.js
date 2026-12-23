'use strict';
const $=id=>document.getElementById(id);
function nav(open){
 $('menu').setAttribute('aria-expanded',open);
 $('menu').setAttribute('aria-label',open?'關閉選單':'開啟選單');
 $('nav').classList.toggle('open',open);
}
$('menu').onclick=()=>nav(!$('nav').classList.contains('open'));
document.addEventListener('click',event=>{
 const item=event.target;
 const launch=item.closest('[data-open]');
 if(!item.closest('#menu'))nav(false);
 if(launch)$(launch.dataset.open).showModal();
 if(item.closest('[data-close]'))item.closest('dialog').close();
 if(item.tagName==='DIALOG'){
   const r=item.getBoundingClientRect();
   if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)item.close();
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){nav(false);$('menu').focus();}});
function message(){
  $('brief').value='您好，我想洽詢鹿鳴的社團試辦。我們預計'+($('nextdate').value?'在 '+$('nextdate').value.replaceAll('-','/')+' ':'')+'舉辦'+$('format').value+'，規模約 '+$('amount').value+'。想了解多人報名及名單交接的操作方式，謝謝。';
  $('copied').textContent='開啟 LINE 後，請自行貼上並傳送。此處不會自動送出。';
}
['format','amount','nextdate'].forEach(id=>$(id).onchange=message);
message();
$('brief').addEventListener('input',()=>{$('copied').textContent='內容已修改。請重新複製訊息。';});
$('copy').onclick=async()=>{
  if(!$('brief').value.trim()){$('copied').textContent='請先填寫想洽詢的訊息。';return;}
  try{await navigator.clipboard.writeText($('brief').value);globalThis.lmEvent?.('lm_copy');$('copied').textContent='已複製。請開啟 LINE，貼上並傳送訊息。';}
  catch{$('brief').focus();$('brief').select();$('copied').textContent='文字已選取，請使用裝置的複製功能。';}
};
if($('summary')){
 let cancelled=false,kitchen=true;
 function update(){
  $('toggle').querySelector('span').textContent=cancelled?'復原這次變更':'取消 1 位素食同行者';
  $('effect').textContent=cancelled?'已釋出 1 席，這筆報名剩 2 位，都是葷食。':'目前這筆報名有 3 位，含 2 份葷食、1 份素食。';
  $('version').textContent=cancelled?'V02':'V01';
  $('cater').setAttribute('aria-pressed',kitchen);$('speaker').setAttribute('aria-pressed',!kitchen);
  const veg=cancelled?4:5,total=26+veg;
  $('summary').innerHTML=kitchen?
   '<div class="figures"><div><b>'+total+'</b>總席次</div><div><b>26</b>葷食</div><div><b>'+veg+'</b>素食</div></div><div class="linebar"><span style="flex:26"></span><i style="flex:'+veg+'"></i></div><p>'+(cancelled?'已少 1 份素食，26 份葷食維持不變。':'餐廳只需要餐數，這一聯不列出姓名。')+'</p>':
   '<div class="namelist"><strong>陳映山會長</strong><strong>許嘉禾秘書長</strong><strong>林明遠理事</strong>'+(cancelled?'':'<strong>周嘉敏女士</strong>')+'</div><p>'+(cancelled?'已移除取消出席的周女士，剩 3 位同意唱名。':'共 4 位同意唱名，未同意的同行者不列入。')+'</p>';
 }
 $('toggle').onclick=()=>{cancelled=!cancelled;update();};
 $('cater').onclick=()=>{kitchen=true;update();};
 $('speaker').onclick=()=>{kitchen=false;update();};
 update();
 const themes={a:['新春聯誼例會','週五晚間　18:30–21:00','山光青綠'],b:['授證交接晚宴','週五晚間　18:00–21:00','典雅酒紅'],c:['青年交流論壇','週五下午　14:00–16:30','活力鈷藍']};
 document.querySelectorAll('[data-tpl]').forEach(button=>button.onclick=()=>{
   let id=button.dataset.tpl;
   document.querySelectorAll('[data-tpl]').forEach(b=>b.setAttribute('aria-pressed',b===button));
   $('sample').className=id;
   [$('sampletitle').textContent,$('sampledetail').textContent,$('themename').textContent]=themes[id];
   $('apply').href='demo.html?create='+id;
 });
}
