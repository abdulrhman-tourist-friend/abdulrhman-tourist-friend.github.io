/* home rebuilt to Abdo's mockup: full-bleed art + functional hotspots over the baked design */
(function(){try{
function $(i){return document.getElementById(i)}
var css=document.createElement('style');
css.textContent=[
'#home2{position:fixed;inset:0;z-index:8;background:#081430;display:flex;align-items:center;justify-content:center;overflow:hidden}',
'#home2.off{display:none}',
'#home2in{position:relative;width:min(100vw,calc(100vh*0.556));height:min(100vh,calc(100vw*1.799));background-size:100% 100%;background-position:center;background-repeat:no-repeat}',
'.h2hot{position:absolute;background:transparent;border:0;cursor:pointer;padding:0;border-radius:18px;-webkit-tap-highlight-color:transparent}',
'.h2hot:active{background:rgba(244,201,93,.3)}',
'#h2q{position:absolute;background:transparent;border:0;outline:0;font:inherit;font-size:16px;color:#14213d;text-align:center}',
'#h2q::placeholder{color:transparent}',
'#h2toast{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);background:#14213d;color:#ffe08a;border:1px solid #c8962b;border-radius:14px;padding:10px 18px;font-size:15px;display:none;z-index:3;white-space:nowrap}'
].join('');
document.head.appendChild(css);
var H=null;
function toast(t){var e=$('h2toast');if(!e)return;e.textContent=t;e.style.display='block';clearTimeout(e._t);e._t=setTimeout(function(){e.style.display='none'},2200)}
function hide(){if(H)H.classList.add('off')}
function show(){build();H.classList.remove('off')}
function go(fn){try{fn()}catch(e){}}
function build(){
 if(H||!window.HOME_ART)return;
 H=document.createElement('div');H.id='home2';
 var inr=document.createElement('div');inr.id='home2in';inr.style.backgroundImage="url('"+window.HOME_ART+"')";
 H.appendChild(inr);
 var mk=function(id,l,t,w,h,fn,al){var b=document.createElement('button');b.type='button';b.id=id;b.className='h2hot';b.style.left=l;b.style.top=t;b.style.width=w;b.style.height=h;b.setAttribute('aria-label',al);b.onclick=fn;inr.appendChild(b);return b};
 /* top chips */
 mk('h2lang','3.5%','5.2%','32%','5%',function(){go(function(){$('sw').click()})},'language');
 mk('h2new','51%','5.2%','40%','5%',function(){hide();go(function(){newChat()})},'new chat');
 /* search */
 var f=document.createElement('form');f.id='h2f';f.style.cssText='position:absolute;left:10%;top:45.1%;width:80%;height:5.7%;margin:0;display:block';
 var q=document.createElement('input');q.id='h2q';q.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%';q.setAttribute('autocomplete','off');
 f.appendChild(q);inr.appendChild(f);
 f.onsubmit=function(ev){ev.preventDefault();var v=q.value.trim();if(!v)return false;hide();go(function(){ask(v)});q.value='';return false};
 /* tiles: row1 y 54.6-68.6, row2 70.4-84.4; cols x 11-35, 38-62, 65-89 */
 mk('h2map','11%','54.6%','24%','14%',function(){go(function(){$('mapb').click()})},'الخريطة السياحية');
 mk('h2pl','38%','54.6%','24%','14%',function(){go(function(){$('plb').click()})},'أماكن الزيارة');
 mk('h2at','65%','54.6%','24%','14%',function(){go(function(){$('atb').click()})},'معالم مصر');
 mk('h2info','11%','70.4%','24%','14%',function(){go(function(){$('qb').click()})},'معلومات مفيدة');
 mk('h2tr','38%','70.4%','24%','14%',function(){go(function(){$('phb').click()})},'المترجم الذكي');
 mk('h2mic','65%','70.4%','24%','14%',function(){hide();go(function(){$('mic').click()})},'المساعدة الصوتية');
 /* bottom nav */
 mk('h2set','13.5%','88.5%','15%','9.5%',function(){go(function(){$('qb').click()})},'الإعدادات');
 mk('h2trips','34.3%','88.5%','15%','9.5%',function(){go(function(){$('trb').click()})},'رحلاتي');
 mk('h2fav','55.2%','88.5%','15%','9.5%',function(){toast(window.L==='en'?'Still getting ready, my friend ⭐':'لسه بنجهزها يا صاحبي ⭐')},'المفضلة');
 mk('h2home','76%','88.5%','15%','9.5%',function(){show()},'الرئيسية');
 var ts=document.createElement('div');ts.id='h2toast';inr.appendChild(ts);
 document.body.appendChild(H);
}
window.HOME2={show:show,hide:hide};
/* show after splash settles; overlays (name prompt, guide, update bar) sit above it */
var t=setInterval(function(){
 try{
  if(!window.HOME_ART)return;
  build();
  var sp=$('splash');
  var splashGone=!sp||sp.classList.contains('hidden')||sp.classList.contains('out')||getComputedStyle(sp).display==='none';
  if(splashGone){clearInterval(t);show()}
 }catch(e){}
},800);
setTimeout(function(){clearInterval(t)},30000);
}catch(e){}})();
