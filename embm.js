/* merge official embassy addresses into the embassies list */
(function(){try{if(!window.EMBASSIES||!window.EMBD)return;
var al={'UAE':'United Arab Emirates'};
window.EMBASSIES.forEach(function(e){var n=al[e.country_en]||e.country_en;
 for(var i=0;i<EMBD.length;i++){var x=EMBD[i];if(x.en===n&&!x.t){x.a=e.address_en;x.aa=e.address_ar;if(e.site)x.site=e.site;x.v=1;break}}});
if(window.EMBU&&EMBU.v1){EMBU.v1=['✓ من الموقع الرسمي للسفارة. اتأكد قبل ما تروح','✓ from the embassy\'s own site. Check before you go']}
}catch(e){}})();
