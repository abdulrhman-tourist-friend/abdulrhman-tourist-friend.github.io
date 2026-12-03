/* menu order and small section headings */
(function(){try{
var t=document.getElementById('tools');if(!t)return;
var gb=[].slice.call(t.querySelectorAll('.gbtn'));
function B(id){return document.getElementById(id)}
var G=[
 [['🚨 أساسيات','🚨 Essentials'],[B('emb'),B('hib'),B('cub'),B('shb')]],
 [['🛂 قبل ما تسافر','🛂 Before you travel'],[B('vsb'),gb[0],gb[1],B('apb'),B('sfb')]],
 [['🗺 خطط وزور','🗺 Plan and explore'],[B('itb'),B('plb'),B('atb'),gb[2],B('mapb')]],
 [['🚕 تنقل','🚕 Getting around'],[B('tpb'),B('tvb')]],
 [['🍽 ثقافة وأكل','🍽 Culture and food'],[B('fdb'),B('drb'),B('trb'),B('hxb'),B('hgb'),B('prb'),B('phb')]],
 [['🎲 تسلية','🎲 Fun'],[B('qzb'),B('rfb'),B('gfb')]]];
var used=[];G.forEach(function(g){g[1].forEach(function(b){if(b)used.push(b)})});
var oldtg=[].slice.call(t.querySelectorAll('.tg'));
var stc=B('stc');
var heads=[];
G.forEach(function(g){var h=document.createElement('div');h.className='tg';h.setAttribute('data-ar',g[0][0]);h.setAttribute('data-en',g[0][1]);h.textContent=(typeof L!=='undefined'&&L==='ar')?g[0][0]:g[0][1];heads.push(h);t.appendChild(h);g[1].forEach(function(b){if(b)t.appendChild(b)})});
oldtg.forEach(function(d){d.style.display='none';t.appendChild(d)});
/* anything not placed yet goes to the end of the list, before the stats line */
[].slice.call(t.children).forEach(function(c){if(c.tagName==='BUTTON'&&used.indexOf(c)<0){t.appendChild(c)}});
if(stc)t.appendChild(stc);
var _rm=render;render=function(){_rm.apply(this,arguments);var a=typeof L!=='undefined'&&L==='ar';heads.forEach(function(h,i){h.textContent=G[i][0][a?0:1]})};
}catch(e){}})();
