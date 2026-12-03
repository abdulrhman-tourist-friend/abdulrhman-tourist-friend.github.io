/* Fuzzy Q&A layer. Loads AFTER all qa files. Exact matcher first; when it finds nothing, return the nearest entry (never a dead end). */
(function(){
if(typeof T==='undefined'||typeof find==='undefined'||!window.QAtoks)return;
var toks=window.QAtoks;
var IDX=null,N=0;
function lev(a,b){var m=a.length,n=b.length;if(!m)return n;if(!n)return m;var p=[],i,j;for(j=0;j<=n;j++)p[j]=j;for(i=1;i<=m;i++){var c=[i];for(j=1;j<=n;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a.charAt(i-1)===b.charAt(j-1)?0:1))}p=c}return p[n]}
function sim(a,b){if(a===b)return 1;if(a.length<3||b.length<3)return 0;var m=Math.max(a.length,b.length);
 if(a.length>=4&&b.length>=4&&(a.indexOf(b)>-1||b.indexOf(a)>-1))return 0.85;
 if(Math.abs(a.length-b.length)>2)return 0;var s=1-lev(a,b)/m;return s>=0.72?s:0}
function texts(e){var r=(e.k||[]).slice();if(e.hq){r.push(e.hq.ar||'');r.push(e.hq.en||'')}if(e.q){r.push(e.q.ar||'');r.push(e.q.en||'')}return r}
function build(){var vocab={},ents=[];N=0;
 for(var i=0;i<T.length;i++){var e=T[i];if(!e||!e.a||e.kind==='hello')continue;var set={};texts(e).forEach(function(s){if(!s)return;toks(String(s)).forEach(function(w){if(w.length>=2)set[w]=1})});
  var arr=Object.keys(set);arr.forEach(function(w){vocab[w]=(vocab[w]||0)+1});ents.push({e:e,t:set});N++}
 IDX={vocab:vocab,ents:ents,n:T.length}}
function idf(df){return Math.log((N+1)/(df+0.5))}
function nearest(q){if(!IDX||IDX.n!==T.length)build();var qt=toks(q).filter(function(w){return w.length>=2});if(!qt.length)return null;
 var V=IDX.vocab,vk=Object.keys(V),mm=[],tot=0;
 qt.forEach(function(w){var m={},best=0;vk.forEach(function(v){var s=sim(w,v);if(s>0){m[v]=s;if(s>best)best=s}});
  var wi=idf(V[w]||1);tot+=wi;mm.push({m:m,wi:wi})});
 var top=null,ts=0;
 IDX.ents.forEach(function(x){var sc=0;mm.forEach(function(q){var b=0;for(var v in q.m){if(x.t[v]&&q.m[v]>b)b=q.m[v]}sc+=b*q.wi});if(sc>ts){ts=sc;top=x.e}});
 return {e:top,cov:tot?ts/tot:0}}
var PRE={ar:'مش متأكد إني فهمت سؤالك بالظبط يا صاحبي، بس ده أقرب حاجة عندي:',en:'I am not 100% sure I got your question, my friend, but this is the closest thing I have:'};
var PRE0={ar:'مش متأكد إني فهمت سؤالك بالظبط، جرب تكتبه بكلمات تانية. وده اللي أقدر أساعدك فيه:',en:'I am not sure I got your question. Try rewording it. Here is what I can help with:'};
function wrap(e,pre){var a={};['ar','en'].forEach(function(l){a[l]=pre[l]+'\n\n'+e.a[l]});var o={};for(var k in e)o[k]=e[k];o.a=a;o._fz=1;return o}
var prev=window.find;
window.find=function(q){var r=prev(q);if(r)return r;
 try{var n=nearest(q);if(n&&n.e&&n.cov>=0.5)return wrap(n.e,PRE);
  var h=null;for(var i=0;i<T.length;i++){if(T[i].kind==='hello'){h=T[i];break}}
  if(h)return wrap(h,PRE0);
  if(n&&n.e)return wrap(n.e,PRE)}catch(e){}
 return null};
window.QAfuzzy=nearest;
})();
