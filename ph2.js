/* merge extra phrase categories into the phrasebook */
(function(){try{if(!window.PH2||typeof PH==='undefined'||typeof PHC==='undefined')return;
var add=[['help','مساعدة وصحة','Help & health'],['hotel','فندق','Hotel'],['num','أرقام','Numbers'],['time','وقت وأيام','Time & days']];
add.forEach(function(c){if(!PHC.some(function(x){return x[0]===c[0]}))PHC.push(c)});
window.PH2.forEach(function(r){PH.push(r)});}catch(e){}})();
