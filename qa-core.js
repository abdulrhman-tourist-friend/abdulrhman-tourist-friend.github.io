/* Hidden tourist Q&A: core matcher. Load AFTER the main inline script, BEFORE qa-batch files. */
(function(){
var QAX=window.QAX=[];
var SW={};('the a an is are was of to in on at for and or it be do does did i my me you your can could what how where when who which should would will there this that with from about tell please ask about any some very much more و في من على علي عن الي الى ايه ايش هو هي هل لو ده دي دا يا انا انت عايز عايزه اعرف عاوز لازم ممكن').split(' ').forEach(function(w){SW[w]=1});
function stem(w){
  if(/^[a-z']+$/.test(w)){w=w.replace(/'s$/,'');if(w.length>3&&/s$/.test(w)&&!/ss$/.test(w))w=w.slice(0,-1);return w}
  if(w.length>4&&w.indexOf('ال')===0)w=w.slice(2);
  else if(w.length>4&&/^[وبلفك]ال/.test(w))w=w.slice(3);
  else if(w.length>4&&/^[وفب]/.test(w)&&false)w=w.slice(1);
  return w}
function toks(s){var a=norm(s).replace(/(^| )ام (علي|على|عل[يى])( |$)/g,' امعلي ').replace(/['\u2019]s\b/g,'').replace(/[^a-z0-9\u0600-\u06FF ]/g,' ').split(' ').filter(Boolean);var r=a.filter(function(w){return !SW[w]});if(!r.length)r=a;return r.map(stem)}
window.QAtoks=toks;
var MG={};'egypt egyptian cairo giza مصر القاهره القاهرة الجيزه الجيزة مصري'.split(' ').forEach(function(w){MG[stem(w)]=1});
function prep(e){var seen={},ks=[];e._ex=[];(e.k||[]).forEach(function(k){if(k.charAt(0)==='='){var x=norm(k.slice(1));if(x)e._ex.push(x)}});var ex=e.loc?[]:[e.hq.ar,e.hq.en];(e.k||[]).concat(ex).forEach(function(k,ki){if(k.charAt(0)==='=')return;var t=toks(k);if(!t.length)return;if(t.length===1&&t[0].length<3)return;if(t.length===1&&ki>=(e.k||[]).length&&MG[t[0]])return;var key=t.join(' ');if(seen[key])return;seen[key]=1;ks.push(t)});e._kt=ks}
function qaScore(e,qs){var sc=0;for(var i=0;i<e._kt.length;i++){var t=e._kt[i],ok=true,len=0;for(var j=0;j<t.length;j++){if(qs[t[j]]){len+=t[j].length}else{ok=false;break}}if(ok)sc+=len+(t.length>1?2*t.length:0)}return sc}
var oldFind=find;
function oldScore(x){var n=' '+norm(x)+' ',bs=0;for(var i=0;i<T.length;i++){var t=T[i];if(t._qa)continue;var s=0;for(var j=0;j<t.k.length;j++){var nk=norm(t.k[j]);if(/^[a-z ]+$/.test(nk)?n.indexOf(' '+nk+' ')>-1||(nk.length>3&&n.indexOf(nk)>-1):n.indexOf(nk)>-1)s+=nk.length}if(s>bs)bs=s}return bs}
function oldPick(x){var n=' '+norm(x)+' ',b=null,bs=0;for(var i=0;i<T.length;i++){var t=T[i];if(t._qa)continue;var s=0;for(var j=0;j<t.k.length;j++){var nk=norm(t.k[j]);if(/^[a-z ]+$/.test(nk)?n.indexOf(' '+nk+' ')>-1||(nk.length>3&&n.indexOf(nk)>-1):n.indexOf(nk)>-1)s+=nk.length}if(s>bs){b=t;bs=s}}return {t:b,s:bs}}
window.QAadd=function(arr){arr.forEach(function(e){e._qa=1;prep(e);QAX.push(e);T.push(e)})};
window.QAkw=function(m){Object.keys(m).forEach(function(id){for(var i=0;i<T.length;i++){var e=T[i];if(e.id===id){e.k=(e.k||[]).concat(m[id]);if(e._qa)prep(e);break}}})};
var LI={};('فين وين مكان موقع موجود موجوده فينه فينها location located where situated محافظه محافظة انهي عاصمتها وعاصمتها عاصمه capital its').split(' ').forEach(function(w){LI[w]=1});
function locBonus(e,qt,qs){var cov={};for(var i=0;i<e._kt.length;i++){var t=e._kt[i],ok=true;for(var j=0;j<t.length;j++){if(!qs[t[j]]){ok=false;break}}if(ok)t.forEach(function(w){cov[w]=1})}
  var left=0;qt.forEach(function(w){if(!cov[w]&&!LI[w])left++});return left===0}
window.find=function(q){
  var qt=toks(q),qs={};qt.forEach(function(w){qs[w]=1});
  var nq=' '+norm(q)+' ',intent=/ (فين|وين|مكان|موقع|موجود|موجوده|where|location|located|situated|محافظه|انهي) /.test(nq);
  var nx=norm(q);for(var xi=0;xi<QAX.length;xi++){var ex=QAX[xi]._ex;if(ex&&ex.indexOf(nx)>-1)return QAX[xi]}
  var o=oldPick(q);var best=null,bs=0,lb=null,ls=0;for(var i=0;i<QAX.length;i++){var e=QAX[i],s=qaScore(e,qs);if(s>0&&e.card)s+=2;if(s>0&&e.loc){if(intent&&locBonus(e,qt,qs))s=s*2+20;else{if(s>ls&&locBonus(e,qt,qs)){lb=e;ls=s}continue}}if(s>bs){best=e;bs=s}}
  if(!best&&o.s===0&&lb&&ls>=3){best=lb;bs=ls}
  if(best&&bs>=3&&bs*1.5>=o.s)return best;
  return o.t};
})();
