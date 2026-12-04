/* pharaonic dark-first look (redesign step 1). Default = dark; the moon toggle (html.dk) = light. */
(function(){try{
var css=document.createElement('style');
css.textContent=[
'body{background:radial-gradient(1100px 700px at 50% -8%,#1d3160 0,#0b1a3a 62%,#081430 100%) fixed;color:#f4ead0}',
'h1#title{color:#f4c95d}',
'#emc{background:#2a1518;border-color:#5c2c28;color:#f0c9c4}#emc a{background:#1e1012;color:#ff9d94;border-color:#5c2c28}',
'.msg.bot{background:#16294f;color:#f4ead0;border:1px solid #2e4a86}',
'.msg.me{background:#c8962b;color:#14213d}',
'.src{color:#c9b98a!important}.src a{color:#f4c95d}',
'.chip{background:#14213d;color:#ffe08a;border-color:#c8962b}',
'input{background:#0f2247;color:#fff;border-color:#c8962b}input::placeholder{color:#9aa7c7}',
'.send{background:#c8962b;color:#14213d;font-weight:800}',
'#mic{background:#14213d;border-color:#c8962b}',
'#vs{color:#f4c95d}',
'footer{color:#c9b98a}',
'a{color:#f4c95d}',
'#sw,#pfbox{background:#14213d!important;color:#ffe08a!important;border-color:#c8962b!important}',
'#qb{background:#14213d;color:#ffe08a;border-color:#c8962b}',
'#spl{background:#0b1a3a}#spln{color:#f4c95d}#spln2{color:#c9b98a}',
'#dkb{background:#c8962b;color:#14213d;border-color:#f4c95d}',
'html.dk body{background:#fffaf0;color:#14213d}',
'html.dk h1#title{color:#14213d}',
'html.dk #emc{background:#fff0f0;border-color:#e5b8b3;color:#14213d}html.dk #emc a{background:#fff;color:#a93226;border-color:#d98880}',
'html.dk .msg.bot{background:#f6e7c1;color:#14213d;border:0}',
'html.dk .msg.me{background:#14213d;color:#fffaf0}',
'html.dk .src{color:#4a5568!important}html.dk .src a{color:#14213d}',
'html.dk .chip{background:#fff;color:#14213d;border-color:#e6d3a3}',
'html.dk input{background:#fff;color:#14213d;border-color:#c9b27a}html.dk input::placeholder{color:#8a93a8}',
'html.dk .send{background:#14213d;color:#fffaf0}',
'html.dk #mic{background:#fff;border-color:#c9b27a}',
'html.dk #vs{color:#14213d}',
'html.dk footer{color:#4a5568}',
'html.dk a{color:#8a6d1f}',
'html.dk #sw,html.dk #pfbox{background:#fff!important;color:#14213d!important;border-color:#c9b27a!important}',
'html.dk #qb{background:#fff;color:#14213d;border-color:#c9b27a}',
'html.dk #spl{background:#fffaf0}html.dk #spln{color:#14213d}html.dk #spln2{color:#4a5568}',
'html.dk #dkb{background:#14213d;color:#ffe08a;border-color:#c9b27a}'
].join('');
document.head.appendChild(css);
}catch(e){}})();
