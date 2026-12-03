/* light deterrent: no text select/copy in the app, except inputs and the push-ID box */
(function(){try{
var st=document.createElement('style');
st.textContent='body{user-select:none;-webkit-user-select:none;-moz-user-select:none}*{ -webkit-touch-callout:none!important}input,textarea,[contenteditable=true]{user-select:text!important;-webkit-user-select:text!important;-moz-user-select:text!important;-webkit-touch-callout:default!important}.pidsel{user-select:all!important;-webkit-user-select:all!important;-moz-user-select:all!important}';
document.head.appendChild(st);
function ok(t){try{return !!(t&&t.closest&&t.closest('input,textarea,[contenteditable=true],.pidsel'))}catch(e){return false}}
['selectstart','contextmenu','copy','cut'].forEach(function(ev){
 document.addEventListener(ev,function(e){if(!ok(e.target))e.preventDefault()},true)});
}catch(e){}})();
