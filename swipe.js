// Swipe gestures for the tabs drawer (mobile): swipe left-to-right opens the tabs,
// swipe right-to-left closes them. The ☰ button keeps working as before.
(function(){
var sx=0,sy=0,st=0,on=false;
function qb(o){var b=document.getElementById('qb');if(b)b.setAttribute('aria-expanded',o?'true':'false')}
function panelOpen(){
 var ids=['ph','em','map','hs','cu','pr','fd','dr','at','td','sf'];
 for(var i=0;i<ids.length;i++){var el=document.getElementById(ids[i]);if(el&&!el.hidden)return true}
 var g=document.getElementById('guide');if(g&&g.classList.contains('show'))return true;
 return false;
}
document.addEventListener('pointerdown',function(e){
 if(e.pointerType==='mouse')return;
 if(!e.isPrimary)return;
 sx=e.clientX;sy=e.clientY;st=Date.now();on=true;
},{passive:true});
document.addEventListener('pointerup',function(e){
 if(!on)return;on=false;
 if(e.pointerType==='mouse')return;
 var dx=e.clientX-sx,dy=e.clientY-sy,dt=Date.now()-st;
 if(dt>900)return;                 // slow drags are scrolling, not swipes
 if(Math.abs(dy)>70)return;        // must be clearly horizontal
 var open=document.body.classList.contains('drawer');
 if(dx>=80&&!open&&!panelOpen()){
  document.body.classList.add('drawer');qb(true);
 }else if(dx<=-80&&open){
  document.body.classList.remove('drawer');qb(false);
 }
},{passive:true});
document.addEventListener('pointercancel',function(){on=false},{passive:true});
})();
