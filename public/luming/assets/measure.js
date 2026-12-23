/* Use the main site's opt-in and an isolated, form-free measurement page. */
(()=>{
'use strict';
if(location.origin!=='https://www.ninedr.com'){document.querySelectorAll('[data-preference]').forEach(b=>b.hidden=true);return;}
const K='ninedr-cookie-preference-v2', G='G-S7TGMX204R', T=180*86400000, origin=location.origin;
const pages=['index','faq','privacy','terms','demo','trial'];
const events=['page_view','lm_start','lm_template','lm_modify','lm_register','lm_handoff','lm_cancel','lm_invite','lm_inquiry','lm_copy','lm_line','lm_example'];
function get(){
 try{const a=JSON.parse(localStorage.getItem(K));if(typeof a?.analytics==='boolean'&&Number.isFinite(a.at)&&a.at<=Date.now()&&Date.now()-a.at<T)return a}catch{}
 return null;
}
function clear(){
 for(const name of ['_ga','_ga_S7TGMX204R'])for(const domain of ['','; domain=www.ninedr.com','; domain=.ninedr.com'])document.cookie=name+'=; Max-Age=0; path=/'+domain+'; SameSite=Lax; Secure';
}
const part=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';
if(part==='metrics'){
 if(window.parent===window||!get()?.analytics)return;
 window.dataLayer=[];
 const tag=function(){window.dataLayer.push(arguments)};
 window.gtag=tag;
 let ready=false;
 addEventListener('message',e=>{
  if(e.source!==parent||e.origin!==origin||!get()?.analytics)return;
  const [p,n]=Array.isArray(e.data)?e.data:[];
  if(!pages.includes(p)||!events.includes(n))return;
  const params={page_title:'LuMing '+p,page_location:origin+'/luming/'+(p==='index'?'':p),page_referrer:''};
  if(!ready){
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());tag('set',params);
    tag('config',G,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'www.ninedr.com'});
    const script=document.createElement('script');script.async=true;script.referrerPolicy='no-referrer';
    script.src='https://www.googletagmanager.com/gtag/js?id='+G;document.head.appendChild(script);ready=true;
  }
  tag('event',n,params);
 });
 return;
}
if(!pages.includes(part))return;
let frame=null,timer=0,waiting=[],loaded=false;
function send(n){
 if(!frame||!get()?.analytics||!events.includes(n))return;
 if(loaded)frame.contentWindow.postMessage([part,n],origin);else if(waiting.length<20)waiting.push(n);
}
window.lmEvent=send;
const dlg=document.createElement('dialog');
dlg.setAttribute('aria-label','網站分析偏好');
dlg.style.cssText='position:fixed;inset:0;margin:auto;max-width:min(400px,92vw);height:fit-content;padding:26px;color:#0b3742;border:1px solid #b7cfc4;border-radius:22px;background:white;line-height:1.7';
dlg.innerHTML='<h2 style="font-size:21px">網站分析偏好</h2><p style="margin:12px 0">是否允許九色鹿透過 Google Analytics 4 使用 Cookie，統計瀏覽、試用及洽詢動作？不含報名與洽詢欄位內容。選擇保留 180 天，隨時可由頁尾變更。</p><p id="lm-choice" style="font-weight:600"></p><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px"><button>僅必要</button><button>允許分析</button><button>關閉</button></div>';
document.body.append(dlg);
const state=dlg.querySelector('#lm-choice');
function open(){state.textContent=!get()?'目前未啟用分析':get().analytics?'目前允許分析':'目前僅使用必要功能';dlg.showModal()}
dlg.querySelectorAll('button').forEach((b,i)=>{
 b.style.cssText='color:#0b3742;text-align:center;background:#e2f3ee;border:0;font:inherit;border-radius:10px;padding:10px 12px;cursor:pointer';
 b.onclick=()=>{if(i!==2){try{localStorage.setItem(K,JSON.stringify({analytics:i===1,at:Date.now()}))}catch{state.textContent='瀏覽器未允許儲存設定。';return}sync()}dlg.close()};
});
function sync(){
 clearTimeout(timer);
 const a=get();
 if(a?.analytics){
  timer=setTimeout(sync,Math.min(2147483647,Math.max(50,T-(Date.now()-a.at))));
  if(frame)return;
  frame=document.createElement('iframe');frame.hidden=true;frame.title='網站分析';frame.referrerPolicy='no-referrer';
  frame.src='/luming/metrics';
  frame.onload=()=>{loaded=true;waiting.splice(0).forEach(send)};
  document.body.append(frame);
  send('page_view');
  if(part==='demo')send(document.documentElement.dataset.prefilled==='true'?'lm_template':'lm_start');
 }else{
  if(frame){frame.remove();frame=null;waiting=[];loaded=false;clear()}
  if(a?.analytics===false)clear();
 }
}
addEventListener('storage',e=>{if(!e.key||e.key===K)sync()});
addEventListener('pageshow',sync);
document.addEventListener('click',e=>{
 const a=e.target.closest('a,button');if(!a)return;
 if(a.hasAttribute('data-preference'))open();
 if(a.dataset.open==='contact')send('lm_inquiry');
 if(a.dataset.open==='invite')send('lm_invite');
 if(a.hostname==='line.me')send('lm_line');
 if(a.id==='toggle')send('lm_example');
});
sync();
})();
