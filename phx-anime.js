/* phx-anime.js - anime character layers for #gchar (guide) and .av (avatars) */
(function(){
  if(window.__PHXA)return;window.__PHXA=1;
  var css=[
   '#gchar{position:relative;aspect-ratio:200/260;display:block}',
   '#gchar .phxl,.av .phxl{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .09s linear;pointer-events:none;user-select:none;-webkit-user-drag:none}',
   '.av{position:relative;aspect-ratio:200/260}',
   '#gchar .tq,.av .tq{position:absolute;top:1%;inset-inline-end:5%;font-size:min(11vw,44px);line-height:1;opacity:0;transition:opacity .25s;pointer-events:none}',
   '#gchar .phxl[data-s="normal"],.av .phxl[data-s="normal"]{opacity:1}',
   '#gchar.phxblink .phxl[data-s="normal"],.av.phxblink .phxl[data-s="normal"]{opacity:0}',
   '#gchar.phxblink .phxl[data-s="blink"],.av.phxblink .phxl[data-s="blink"]{opacity:1}',
   '#gchar.talking .phxl[data-s="normal"],.av.talking .phxl[data-s="normal"]{opacity:0}',
   '#gchar.talking .phxl[data-s="talk"],.av.talking .phxl[data-s="talk"]{opacity:1}',
   '#gchar.laugh .phxl[data-s="normal"],.av.laugh .phxl[data-s="normal"]{opacity:0}',
   '#gchar.laugh .phxl[data-s="laugh"],.av.laugh .phxl[data-s="laugh"]{opacity:1}',
   '#gchar.wow .phxl[data-s="normal"],.av.wow .phxl[data-s="normal"]{opacity:0}',
   '#gchar.wow .phxl[data-s="talk"],.av.wow .phxl[data-s="talk"]{opacity:1}',
   '#gchar.think .phxl[data-s="normal"],.av.think .phxl[data-s="normal"]{opacity:0}',
   '#gchar.think .phxl[data-s="think"],.av.think .phxl[data-s="think"]{opacity:1}',
   '#gchar.think .tq,.av.think .tq{opacity:1}',
   '@media (prefers-reduced-motion:reduce){#gchar .phxl,.av .phxl{transition:none}}'
  ].join('\n');
  var st=document.createElement('style');st.id='phx-anime-css';st.textContent=css;document.head.appendChild(st);
  function all(){return document.querySelectorAll('#gchar,.av')}
  function blinkOnce(el){
    if(el.classList.contains('talking')||el.classList.contains('think')||el.classList.contains('laugh')||el.classList.contains('wow'))return;
    el.classList.add('phxblink');
    setTimeout(function(){el.classList.remove('phxblink')},120);
  }
  function loop(){
    if(!document.hidden){Array.prototype.forEach.call(all(),blinkOnce)}
    setTimeout(loop,2600+Math.random()*2600);
  }
  setTimeout(loop,1400);
  document.addEventListener('click',function(e){
    var t=e.target;var el=(t&&t.closest)?t.closest('#gchar,.av'):null;
    if(!el||el.classList.contains('talking'))return;
    el.classList.add('talking');
    setTimeout(function(){el.classList.remove('talking')},1200);
  },true);

  /* pull-to-refresh on the home screen replays the greeting wave */
  (function(){
    if(!window.__phxWave)return;
    var sy=null,blocked=function(){
      if(!document.querySelector('.m2home.on'))return true;
      var ids=['map','guide','bye','m2run','m2g'],i,el;
      for(i=0;i<ids.length;i++){el=document.getElementById(ids[i]);
        if(el&&(el.classList.contains('on')||el.classList.contains('show')))return true}
      return false;
    };
    window.addEventListener('touchstart',function(e){
      if(e.touches.length!==1){sy=null;return}
      var y=window.pageYOffset||document.documentElement.scrollTop||0;
      sy=(y<=2&&!blocked())?e.touches[0].clientY:null;
    },{passive:true});
    window.addEventListener('touchend',function(e){
      if(sy===null)return;
      var t=e.changedTouches&&e.changedTouches[0],dy=(t?t.clientY:sy)-sy;
      sy=null;
      if(dy>90){try{if(navigator.vibrate)navigator.vibrate(8)}catch(x){}window.__phxWave(2000)}
    },{passive:true});
  })();
})();
