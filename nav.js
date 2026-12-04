
/* My Egyptian Friend - persistent bottom nav + settings page (cream) */
(function () {
  if (window.__m2nav) return;
  window.__m2nav = 1;

  var HEAD = 'data:image/webp;base64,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';

  var T = {
    ar: {
      home: 'الرئيسية', tr: 'المترجم', map: 'الخريطة', fav: 'المفضلة', set: 'الإعدادات',
      favTitle: 'المفضلة', favEmpty: 'مفيش حاجة محفوظة لسه', favHint: 'دوس مرتين على أي معلومة أو مكان أو عبارة وهتلاقيها هنا.', favDel: 'شيل',
      title: 'الإعدادات',
      lang: 'اللغة', langv: 'العربية', langv2: 'English',
      dark: 'الوضع الليلي', darkon: 'مفعّل', darkoff: 'مطفي',
      nots: 'الإشعارات', notsEmpty: 'مفيش إشعارات جديدة',
      prof: 'ملفي الشخصي', about: 'عن التطبيق',
      joined: 'معانا من', level: 'المستوى', points: 'النقاط',
      made: 'تم إنشاؤه بواسطة المطور عبد الرحمن هاني',
      back: 'رجوع', unread: 'جديد',
      share: 'شارك التطبيق', shareOk: 'اتنسخ لينك التطبيق', dl: 'حمّل التطبيق', time: 'وقت الاستخدام',
      edit: 'تعديل', save: 'حفظ', cancel: 'إلغاء', name: 'الاسم', secret: 'الرقم السري', board: 'ظهورك في المتصدرين',
      on: 'مفعّل', off: 'مطفي', saved: 'اتحفظ', added: 'اتضاف للمفضلة', removed: 'اتشال من المفضلة'
    },
    en: {
      home: 'Home', tr: 'Translator', map: 'Map', fav: 'Favorites', set: 'Settings',
      favTitle: 'Favorites', favEmpty: 'Nothing saved yet', favHint: 'Double tap any fact, place or phrase and it lands here.', favDel: 'Remove',
      title: 'Settings',
      lang: 'Language', langv: 'English', langv2: 'العربية',
      dark: 'Dark mode', darkon: 'On', darkoff: 'Off',
      nots: 'Notifications', notsEmpty: 'No notifications yet',
      prof: 'My profile', about: 'About',
      joined: 'Joined', level: 'Level', points: 'Points',
      made: 'Created by developer Abdelrahman Hany',
      back: 'Back', unread: 'New',
      share: 'Share the app', shareOk: 'App link copied', dl: 'Download the app', time: 'Time in the app',
      edit: 'Edit', save: 'Save', cancel: 'Cancel', name: 'Name', secret: 'Secret number', board: 'Leaderboard visibility',
      on: 'On', off: 'Off', saved: 'Saved', added: 'Added to favorites', removed: 'Removed from favorites'
    }
  };

  function L() { try { return localStorage.getItem('lang') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; } }
  function t(k) { return (T[L()] || T.ar)[k] || k; }
  function el(tag, cls, html) { var d = document.createElement(tag); if (cls) d.className = cls; if (html != null) d.innerHTML = html; return d; }
  function ls(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }

  var CSS = ''
    + ':root{--m2bg:#fdf6e9;--m2card:#fffdf8;--m2line:#eee0c6;--m2ink:#16233f;--m2mut:#8d8677;--m2gold:#b9873a;--m2pink:#fbe9ee;--m2soft:#f6ecd8}'
    + 'html.dk,html.m2d{--m2bg:#0d1526;--m2card:#161f33;--m2line:#243049;--m2ink:#f2eee4;--m2mut:#9aa3b6;--m2gold:#d9b264;--m2pink:#2a1a20;--m2soft:#1b2438}'
    + '#m2nav{position:fixed;left:0;right:0;bottom:0;height:64px;display:flex;align-items:stretch;background:#14213d;border-top:0;border-radius:18px 18px 0 0;z-index:2147483000;padding-bottom:env(safe-area-inset-bottom);box-shadow:0 -8px 22px rgba(20,33,61,.28);direction:inherit}'
    + '#m2nav button{flex:1;border:0;background:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-family:inherit;font-size:11.5px;color:#e8e0cc;padding:7px 0 5px;cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + '#m2nav button svg{width:24px;height:24px;stroke:#e8e0cc;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}'
    + '#m2nav button.on{color:#f4c95d;font-weight:700}'
    + '#m2nav button.on svg{stroke:#f4c95d;stroke-width:2}'
    + '#m2nav button.on::after{content:"";position:absolute;bottom:0;width:26px;height:3px;border-radius:3px 3px 0 0;background:#f4c95d}'
    + '#m2nav button{position:relative}'
    + 'body{padding-bottom:76px!important}'
    + '#dkb,#blb,#bell{display:none!important}'
    + '#m2set,#m2nt,#m2fav{position:fixed;inset:0 0 64px 0;background:var(--m2bg);color:var(--m2ink);z-index:2147482000;overflow-y:auto;-webkit-overflow-scrolling:touch;display:none;font-family:inherit}'
    + '#m2set.show,#m2nt.show,#m2fav.show{display:block}'
    + '.m2h{position:sticky;top:0;background:var(--m2bg);padding:16px 18px 10px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--m2line);z-index:2}'
    + '.m2h h1{font-size:19px;margin:0;font-weight:800}'
    + '.m2h .m2back{border:0;background:var(--m2soft);color:var(--m2ink);width:34px;height:34px;border-radius:12px;font-size:16px;cursor:pointer}'
    + '.m2w{padding:14px 14px 26px}'
    + '.m2r{display:flex;align-items:center;gap:12px;background:var(--m2card);border:1px solid var(--m2line);border-radius:16px;padding:13px 14px;margin-bottom:10px}'
    + '.m2r .ic{width:36px;height:36px;border-radius:12px;background:var(--m2soft);display:flex;align-items:center;justify-content:center;flex:0 0 auto}'
    + '.m2r .ic svg{width:20px;height:20px;stroke:var(--m2gold);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
    + '.m2r .tx{flex:1;min-width:0}'
    + '.m2r .tx b{display:block;font-size:15px;font-weight:700}'
    + '.m2r .tx span{display:block;font-size:12px;color:var(--m2mut);margin-top:2px}'
    + '.m2r .go{color:var(--m2mut);font-size:16px}'
    + '.m2sw{width:46px;height:27px;border-radius:20px;background:#ddd3bd;position:relative;flex:0 0 auto;transition:.18s}'
    + 'html.dk .m2sw{background:#3a4763}'
    + '.m2sw.on{background:var(--m2gold)}'
    + '.m2sw i{position:absolute;top:3px;left:3px;width:21px;height:21px;border-radius:50%;background:#fff;transition:.18s;box-shadow:0 1px 3px rgba(0,0,0,.2)}'
    + '.m2sw.on i{left:22px}'
    + '.m2card{background:var(--m2card);border:1px solid var(--m2line);border-radius:18px;padding:16px;margin-bottom:10px}'
    + '.m2pc{display:flex;align-items:center;gap:13px}'
    + '.m2pc .av{width:54px;height:54px;border-radius:50%;background:var(--m2soft) center/cover no-repeat;flex:0 0 auto;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;color:var(--m2gold)}'
    + '.m2pc .nm{font-size:16px;font-weight:800}'
    + '.m2pc .jn{font-size:12px;color:var(--m2mut);margin-top:3px}'
    + '.m2st{display:flex;gap:10px;margin-top:14px}'
    + '.m2st div{flex:1;background:var(--m2soft);border-radius:14px;padding:10px;text-align:center}'
    + '.m2st b{display:block;font-size:17px;color:var(--m2ink)}'
    + '.m2st span{font-size:11px;color:var(--m2mut)}'
    + '.m2n{background:var(--m2card);border:1px solid var(--m2line);border-radius:16px;padding:13px 14px;margin-bottom:10px;display:flex;gap:11px;align-items:flex-start}'
    + '.m2n .dot{width:9px;height:9px;border-radius:50%;background:var(--m2gold);margin-top:6px;flex:0 0 auto}'
    + '.m2n b{font-size:14px;font-weight:700;display:block}'
    + '.m2n p{margin:4px 0 0;font-size:12px;color:var(--m2mut);line-height:1.5}'
    + '.m2e{text-align:center;color:var(--m2mut);font-size:13px;padding:40px 10px}'
    + '.m2ab{text-align:center;padding:26px 16px}'
    + '.m2ab .lg{font-size:20px;font-weight:800;margin-bottom:6px}'
    + '.m2ab .sm{font-size:13px;color:var(--m2mut)}'
    + '#m2lang{position:fixed;inset:0;z-index:2147482600;display:none;align-items:center;justify-content:center;font-family:inherit}' + '#m2lang.show{display:flex}' + '#m2lang .m2lbd{position:absolute;inset:0;background:rgba(22,35,63,.38)}' + '#m2lang .m2lc{position:relative;width:78%;max-width:320px;background:var(--m2card);border:1px solid var(--m2line);border-radius:20px;padding:18px 16px 14px;box-shadow:0 18px 40px rgba(22,35,63,.18)}' + '#m2lang .m2lt{font-size:16px;font-weight:800;color:var(--m2ink);text-align:center;margin-bottom:12px}' + '#m2lang .m2lo{display:block;width:100%;margin-bottom:8px;padding:12px;border-radius:14px;border:1px solid var(--m2line);background:var(--m2soft);color:var(--m2ink);font-family:inherit;font-size:15px;font-weight:600;cursor:pointer}' + '#m2lang .m2lo.on{border-color:var(--m2gold);background:var(--m2gold);color:#fff}' + '#m2lang .m2lb2{display:flex;gap:8px;margin-top:6px}' + '#m2lang .m2lb2 button{flex:1;padding:11px;border-radius:14px;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer}' + '#m2lang .m2lcn{background:var(--m2soft);color:var(--m2ink);border:1px solid var(--m2line)}' + '#m2lang .m2lok{background:var(--m2ink);color:var(--m2bg);border:1px solid var(--m2ink)}';
    + '#m2nav button.m2home{padding-top:0}' + '#m2nav button.m2home .m2hc{width:62px;height:62px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#e2c481 0%,#c8962b 78%);display:flex;align-items:center;justify-content:center;margin-top:-31px;box-shadow:0 0 24px 6px rgba(214,175,102,.45),0 6px 14px rgba(20,33,61,.35);border:0;box-sizing:border-box}' + '#m2nav button.m2home .m2hc svg{width:27px;height:27px;stroke:#14213d;stroke-width:2;fill:none}' + '#m2nav button.m2home em{margin-top:5px;color:#f4c95d}' + '#m2nav button.m2home.on em{color:#f4c95d;font-weight:700}' + '#m2nav button.m2home.on::after{display:none}' + '#m2nav button.m2home.on .m2hc{box-shadow:0 8px 20px rgba(20,33,61,.5),0 0 0 3px rgba(244,201,93,.25)}';
    + 'html.m2d body{background:#0d1526!important}' + 'html.m2d #home4{background:#0d1526!important}' + 'html.m2d #home4,html.m2d #home4 *{color:#f2eee4!important;filter:none!important;text-shadow:none!important}' + 'html.m2d #home4 .v,html.m2d #home4 .lb,html.m2d #home4 .ch{color:#d9b264!important}' + 'html.m2d #home4 .h4card,html.m2d #home4 .h4n{background:#161f33!important;border-color:#243049!important;box-shadow:none!important}' + 'html.m2d #home4 .ic{background:#1f2a42!important}' + 'html.m2d #home4 .ic svg{stroke:#d9b264!important;fill:none!important}' + 'html.m2d #home4 .h4row{border-color:#243049!important}' + 'html.m2d #h4sheet,html.m2d #h4sc{background:#161f33!important;color:#f2eee4!important;border-color:#243049!important}' + 'html.m2d main{background:#0d1526!important;color:#f2eee4!important}' + 'html.m2d main #hd{background:#0d1526!important;border-bottom-color:#243049!important}html.m2d main #hd #title{color:#f2eee4!important}' + 'html.m2d main #q{background:#161f33!important;color:#f2eee4!important;border-color:#243049!important}' + 'html.m2d main form#f{background:#0d1526!important;border-top-color:#243049!important}' + 'html.m2d main .msg.bot .bub{background:#161f33!important;border-color:#243049!important;color:#f2eee4!important}' + 'html.m2d main #emc{background:#2a1a20!important;border-color:#4a2a33!important;color:#f3c9c4!important}';
    + '#side{background:#fdf6e9!important;color:#14213d!important;border-color:#eee0c6!important}' + '#side #tools button,#tools>button,#tools button{background:#fffdf8!important;background-image:none!important;border:1px solid #eee0c6!important;color:#14213d!important;border-radius:14px!important;box-shadow:0 2px 6px rgba(20,33,61,.05)!important;font-weight:600!important}' + '#side #tools .tg,#tools .tg,#side .tg{color:#b9873a!important;font-weight:800!important}' + '#side #stc,#side #sh,#side #tools{color:#14213d!important}' + '#side #tools button span,#tools button span{color:#14213d!important}' + '#ph,[id^=ph]{background:#fdf6e9!important;color:#14213d!important}' + '#ph>div:first-child,[id^=ph]>div:first-child{background:#fffdf8!important;border-bottom:1px solid #eee0c6!important}' + '#ph>div:first-child *,[id^=ph]>div:first-child *{color:#14213d!important}' + '#ph>div:first-child button,[id^=ph]>div:first-child button{background:#f6ecd8!important;color:#14213d!important;border:0!important}' + '#ph button,[id^=ph] button{background:#f6ecd8!important;background-image:none!important;color:#14213d!important;border:1px solid #eee0c6!important;box-shadow:none!important}' + '#ph button.on,[id^=ph] button.on{background:#b9873a!important;color:#fff!important;border-color:#b9873a!important}' + '#ph .phc,[id^=ph] .phc{background:#fffdf8!important;border:1px solid #eee0c6!important;box-shadow:none!important}' + '#ph .phc *,[id^=ph] .phc *{color:#14213d!important}' + '#ph .phc>div:nth-child(2),[id^=ph] .phc>div:nth-child(2){color:#8a6a1f!important;font-weight:700!important}'
    + '#ph .phc>div:nth-child(3),[id^=ph] .phc>div:nth-child(3){color:#8d8677!important}';
    + '.m2rm{margin-inline-start:auto;border:1px solid var(--m2line);background:var(--m2soft);color:var(--m2ink);border-radius:12px;font-size:12px;padding:6px 10px;font-family:inherit;cursor:pointer;flex:0 0 auto}'
    + '#ph{background:var(--m2bg)!important;color:var(--m2ink)!important;padding-bottom:76px!important}' + '#ph>div:first-child{background:var(--m2card)!important;border-bottom:1px solid var(--m2line)!important;padding:14px 16px!important;display:flex;align-items:center;justify-content:space-between!important}' + '#ph>div:first-child strong{color:var(--m2ink)!important;font-size:19px!important;font-weight:800!important}' + '#ph>div:first-child button{background:var(--m2soft)!important;color:var(--m2ink)!important;border:0!important;width:34px;height:34px;border-radius:12px!important;font-size:15px!important}' + '#ph input{background:var(--m2card)!important;border:1px solid var(--m2line)!important;border-radius:14px!important;color:var(--m2ink)!important;padding:11px 14px!important;font-family:inherit}' + '#ph>div:nth-child(2)>div:nth-child(2) button{background:var(--m2soft)!important;color:var(--m2ink)!important;border:1px solid var(--m2line)!important;border-radius:18px!important;font-size:12.5px!important;padding:6px 11px!important;font-weight:600!important}' + '#ph>div:nth-child(2)>div:nth-child(2) button.on{background:var(--m2gold)!important;color:#fff!important;border-color:var(--m2gold)!important}' + '#ph .phlg{color:var(--m2mut)!important;font-size:12px!important;line-height:1.6!important}' + '#ph .phc{background:var(--m2card)!important;border:1px solid var(--m2line)!important;border-radius:16px!important;padding:13px!important;box-shadow:none!important}' + '#ph .phc>div:first-child{color:var(--m2ink)!important;font-weight:800!important}' + '#ph .phc>div:nth-child(2){color:var(--m2gold)!important;font-weight:700!important}' + '#ph .phc>div:nth-child(3){color:var(--m2mut)!important}'
    + '#ph .phc button{background:var(--m2soft)!important;color:var(--m2ink)!important;border:1px solid var(--m2line)!important;border-radius:14px!important;font-size:12px!important}';

  var st = el('style'); st.id = 'm2css'; st.textContent = CSS;
  document.head.appendChild(st);

  var CSS2 = ''
    + '#mtop{background:#fdf6e9!important;border-bottom:1px solid #eee0c6!important}'
    + '#mbody *{color:#14213d!important}'
    + '#mbody p,#mbody small,#mbody .hint{color:#6b6350!important}'
    + ''
    + '#map #mt strong,#map #mt{color:#14213d!important}'
    + '#map #mx{background:#f6ecd8!important;color:#14213d!important;border:0!important}'
    + '#map #mbody{overflow-y:auto!important;-webkit-overflow-scrolling:touch!important;touch-action:pan-y!important;background:#fdf6e9!important}'
    + '#map #mwrap{touch-action:pan-y!important}'
    + '#map #zc{left:auto!important;right:12px!important;top:96px!important}'
    + '#map #zc button{background:#14213d!important;color:#f4c95d!important;border:1px solid #243049!important;border-radius:12px!important}'
    + '#map #mleg{background:#fffdf8!important;color:#14213d!important;border:1px solid #eee0c6!important;border-radius:12px!important;position:relative!important;left:auto!important;top:auto!important;margin:8px 0 0!important}'
    + '#map #mbody p,#map #mbody span,#map #mbody div{color:#14213d}'
    + '#map #mbody p[style*=color],#map #mbody .muted{color:#8d8677!important}'
    + '#map #msvg path{stroke:#d8c8a4!important}'
    + 'html.m2d #h4head{background-blend-mode:multiply!important;background-color:#0d1526!important}'
    + 'html.m2d #h4scrim{background:linear-gradient(270deg,rgba(13,21,38,.94),rgba(13,21,38,.42))!important}'
    + 'html.m2d #h4head,html.m2d #h4head *{color:#f7f2e6!important;text-shadow:0 2px 12px rgba(0,0,0,.65)!important}'
    + 'html.m2d #map #mtop{background:#0d1526!important;border-bottom-color:#243049!important}'
    + 'html.m2d #map #mt,html.m2d #map #mt strong{color:#f2eee4!important}'
    + 'html.m2d #map #mbody{background:#0d1526!important}'
    + 'html.m2d #map #mleg{background:#161f33!important;color:#f2eee4!important;border-color:#243049!important}'
    + 'html.m2d #map #mbody p,html.m2d #map #mbody span,html.m2d #map #mbody div{color:#f2eee4}'
    + '#m2pedit{position:fixed;inset:0 0 64px 0;background:var(--m2bg);color:var(--m2ink);z-index:2147482400;overflow-y:auto;display:none;font-family:inherit}'
    + '#m2pedit.show{display:block}'
    + '.m2fl{font-size:12.5px;color:var(--m2mut);margin:10px 0 6px;font-weight:700}'
    + '.m2in{width:100%;box-sizing:border-box;padding:12px 13px;border-radius:14px;border:1px solid var(--m2line);background:var(--m2soft);color:var(--m2ink);font-family:inherit;font-size:15px}'
    + '.m2hint{font-size:12.5px;color:var(--m2mut);line-height:1.6}'
    + '.m2pav{width:58px;height:58px;border-radius:50%;background-size:cover;background-position:center top;background-color:#f6ecd8;border:2px solid var(--m2line);flex:0 0 auto;margin-inline-end:12px}'
    + '.m2cov{width:100%;height:96px;border-radius:14px;background-size:cover;background-position:center;background-color:#f6ecd8;border:1px solid var(--m2line)}'
    + '#m2pedit{padding-bottom:30px!important}'
    + '#m2pedit .m2save{margin-bottom:40px!important}'
    + '.m2save{width:100%;padding:14px;border-radius:16px;border:0;background:var(--m2ink);color:var(--m2bg);font-family:inherit;font-size:15px;font-weight:800;margin-top:6px}'
    + '.m2eb{margin-inline-start:auto;border:1px solid var(--m2line);background:var(--m2soft);color:var(--m2ink);border-radius:12px;font-size:12.5px;padding:7px 12px;font-family:inherit;font-weight:700;flex:0 0 auto}'
    + '.m2star{position:absolute;top:8px;inset-inline-start:8px;width:32px;height:32px;border-radius:10px;border:1px solid var(--m2line);background:var(--m2card);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:3}'
    + '.m2star svg{width:17px;height:17px;stroke:var(--m2mut);fill:none;stroke-width:1.7;stroke-linejoin:round}'
    + '.m2star.on{border-color:var(--m2gold);background:#fdf3e0}'
    + '.m2star.on svg{stroke:var(--m2gold);fill:var(--m2gold)}'
    + '#m2toast{position:fixed;left:50%;transform:translateX(-50%) translateY(20px);bottom:92px;background:#14213d;color:#f4ead0;padding:11px 16px;border-radius:14px;font-family:inherit;font-size:13.5px;z-index:2147483600;opacity:0;pointer-events:none;transition:.2s;box-shadow:0 10px 24px rgba(20,33,61,.3)}'
    + '#m2toast.on{opacity:1;transform:translateX(-50%) translateY(0)}'
    + '#m2sheet{position:fixed;inset:0;z-index:2147482600;display:none;align-items:center;justify-content:center;font-family:inherit}'
    + '#m2sheet.show{display:flex}'
    + '#m2sheet .m2lbd{position:absolute;inset:0;background:rgba(22,35,63,.38)}'
    + '#m2sheet .m2lc{position:relative;width:80%;max-width:330px;background:var(--m2card);border:1px solid var(--m2line);border-radius:20px;padding:18px 16px 12px;box-shadow:0 18px 40px rgba(22,35,63,.18)}'
    + '#m2sheet .m2lt{font-size:16px;font-weight:800;color:var(--m2ink);text-align:center;margin-bottom:12px}'
    + '#m2sheet .m2lo{display:block;width:100%;margin-bottom:8px;padding:13px;border-radius:14px;border:1px solid var(--m2line);background:var(--m2soft);color:var(--m2ink);font-family:inherit;font-size:15px;font-weight:600;cursor:pointer}'
    + '#ph,[id^=ph]{background:#fdf6e9!important;color:#14213d!important}'
    + '#ph>div:first-child,[id^=ph]>div:first-child{background:#fffdf8!important;border-bottom:1px solid #eee0c6!important}'
    + '#ph>div:first-child *,[id^=ph]>div:first-child *{color:#14213d!important}'
    + '#ph>div:first-child button,[id^=ph]>div:first-child button{background:#f6ecd8!important;color:#14213d!important;border:0!important;box-shadow:none!important}'
    + '#ph button,[id^=ph] button{background:#f6ecd8!important;background-image:none!important;color:#14213d!important;border:1px solid #eee0c6!important;box-shadow:none!important}'
    + '#ph button.on,[id^=ph] button.on{background:#b9873a!important;color:#fff!important;border-color:#b9873a!important}'
    + '#ph .phc,[id^=ph] .phc{background:#fffdf8!important;border:1px solid #eee0c6!important;box-shadow:none!important}'
    + '#ph .phc div,[id^=ph] .phc div{color:#14213d!important}'
    + '#ph .phc>div:nth-child(2),[id^=ph] .phc>div:nth-child(2){color:#8a6a1f!important;font-weight:700!important}'
    + '#ph{flex-direction:column!important;overflow:hidden!important}'
    + '#phtop{position:relative!important;flex:0 0 auto!important;z-index:6!important;background:#fffdf8!important}'
    + '#phbody{flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch!important;padding-bottom:96px!important;margin-top:0!important}'
    + '.m2star{display:none!important}'
    + '#ph .phc>div:nth-child(3),[id^=ph] .phc>div:nth-child(3){color:#8d8677!important}'
    + '#ph input,[id^=ph] input{background:#fffdf8!important;color:#14213d!important;border:1px solid #eee0c6!important}'
    + '#ph .phlg,[id^=ph] .phlg{color:#8d8677!important}'
    + '#side{background:#fdf6e9!important;color:#14213d!important;border-color:#eee0c6!important}'
    + '#side #tools button,#tools>button,#tools button{background:#fffdf8!important;background-image:none!important;border:1px solid #eee0c6!important;color:#14213d!important;border-radius:14px!important;box-shadow:0 2px 6px rgba(20,33,61,.05)!important;font-weight:600!important}'
    + '#side #tools .tg,#tools .tg,#side .tg{color:#b9873a!important;font-weight:800!important;background:none!important}'
    + '#side #stc,#side #sh,#side #tools{color:#14213d!important}'
    + '#m2nav button.m2home .m2hc{width:62px!important;height:62px!important;border-radius:50%!important;background:radial-gradient(circle at 38% 32%,#e2c481 0%,#c8962b 78%)!important;display:flex!important;align-items:center!important;justify-content:center!important;margin-top:-31px!important;box-shadow:0 0 24px 6px rgba(214,175,102,.45),0 6px 14px rgba(20,33,61,.35)!important;border:0!important;box-sizing:border-box!important}'
    + '#m2nav button.m2home .m2hc svg{width:27px!important;height:27px!important;stroke:#14213d!important;stroke-width:2!important;fill:none!important}'
    + '#m2nav button.m2home em{margin-top:5px!important;color:#f4c95d!important}'
    + '#at{background:#fdf6e9!important;color:#14213d!important}'
    + '#atbody,#atbody p,#atbody div,#atbody h1,#atbody h2,#atbody h3,#atbody h4,#atbody strong,#atbody span,#atbody li{color:#14213d!important}'
    + '#atbody a,#atbody .cr a{color:#8a6a1f!important;text-decoration:underline!important;text-underline-offset:2px!important;font-weight:700!important}'
    + '#atbody .cr{color:#6b5a2e!important;font-size:12.5px!important;line-height:1.75!important}'
    + '#atbody .fnote{color:#6b5a2e!important;font-size:13px!important;line-height:1.85!important}'
    + '#atbody .tg{background:#f6ecd8!important;color:#7a5a12!important;border:1px solid #e6d3ac!important;border-radius:10px!important}'
    + '#atbody .ff{background:#f7eeda!important;color:#14213d!important;border:1px solid #e6d3ac!important;border-radius:14px!important}'
    + '#atbody .fi{background:#f3e8cf!important;border-radius:16px!important}'
    + '#atbody .fi img{background:#f3e8cf!important;display:block}'
    + '#atbody .fi.m2ph{min-height:200px!important;display:flex!important;align-items:center!important;justify-content:center!important}'
    + '#atbody .fi.m2ph img{display:none!important}'
    + '#atbody .fi.m2ph:after{content:attr(data-alt);color:#7a5a12!important;font-size:14px!important;font-weight:800!important;text-align:center;padding:22px;line-height:1.9}'
    + 'html.m2d #at{background:#0d1526!important}'
    + 'html.m2d #atbody,html.m2d #atbody p,html.m2d #atbody div,html.m2d #atbody h1,html.m2d #atbody h2,html.m2d #atbody h3,html.m2d #atbody h4,html.m2d #atbody strong,html.m2d #atbody span,html.m2d #atbody li{color:#f2eee4!important}'
    + 'html.m2d #atbody a,html.m2d #atbody .cr a{color:#d9b264!important}'
    + 'html.m2d #atbody .cr{color:#bdb6a6!important}'
    + 'html.m2d #atbody .fi{background:#161f33!important}'
    + 'html.m2d #atbody .fi.m2ph:after{color:#d9b264!important}'
    + 'html.m2d body{background:#0d1526!important}'
    + 'html.m2d #home4{background:#0d1526!important}'
    + 'html.m2d #home4,html.m2d #home4 *{color:#f2eee4!important;filter:none!important;text-shadow:none!important}'
    + 'html.m2d #home4 .v,html.m2d #home4 .lb,html.m2d #home4 .ch{color:#d9b264!important}'
    + 'html.m2d #home4 .h4card,html.m2d #home4 .h4n{background:#161f33!important;border-color:#243049!important;box-shadow:none!important}'
    + 'html.m2d #home4 .ic{background:#1f2a42!important}'
    + 'html.m2d #home4 .ic svg{stroke:#d9b264!important;fill:none!important}';
  var st2 = el('style'); st2.id = 'm2css2'; st2.textContent = CSS2;
  document.head.appendChild(st2);

  function raiseCss() { try { if (st && st.parentNode) document.head.appendChild(st); if (st2 && st2.parentNode) document.head.appendChild(st2); } catch (e) {} }

  function icon(n) {
    var p = {
      home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9.5 21v-6h5v6"/>',
      map: '<path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4Z"/><path d="M9 4v13"/><path d="M15 6.5v13"/>',
      tr: '<path d="M4 5.5h9.5a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2H8.5L5 17v-3h-.5a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2Z"/><path d="M10.5 9h9a2 2 0 0 1 2 2v3.5a2 2 0 0 1-2 2h-1v2.5L15 16.5h-4.5"/>',
      share: '<path d="M12 15.5V4.2"/><path d="M8.2 7.8 12 4l3.8 3.8"/><path d="M5 14v4.5A1.5 1.5 0 0 0 6.5 20h11A1.5 1.5 0 0 0 19 18.5V14"/>',
      dl: '<path d="M12 4.5v10.8"/><path d="M8.2 11.6 12 15.4l3.8-3.8"/><path d="M5 18.5h14"/>',
      clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.6V12l3 2"/>',
      plan: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3.2v3.6M16 3.2v3.6M3.5 10h17M8.5 14h3M8.5 17h6"/>',
      fun: '<rect x="3" y="7" width="18" height="11" rx="4"/><path d="M8 10.5v4M6 12.5h4"/><circle cx="16" cy="11.2" r="1.1"/><circle cx="18.2" cy="14" r="1.1"/>',
      star: '<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.7l5.8-.8Z"/>',
      gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3.5 9.5h17M3.5 14.5h17"/><path d="M12 3c2.5 2.6 3.7 5.7 3.7 9S14.5 18.4 12 21c-2.5-2.6-3.7-5.7-3.7-9S9.5 5.6 12 3Z"/>',
      moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
      bell: '<path d="M18 9a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6Z"/><path d="M10.3 20a2 2 0 0 0 3.4 0"/>',
      user: '<circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20c.7-3.6 3.6-5.6 7.2-5.6s6.5 2 7.2 5.6"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".9" fill="currentColor" stroke="none"/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:22px;height:22px;display:block">' + (p[n] || '') + '</svg>';
  }

  function row(iconName, label, sub, right, onTap) {
    var r = el('div', 'm2r');
    r.appendChild(el('div', 'ic', icon(iconName)));
    var tx = el('div', 'tx');
    tx.appendChild(el('b', null, label));
    if (sub) tx.appendChild(el('span', null, sub));
    r.appendChild(tx);
    if (right) r.appendChild(right);
    if (onTap) { r.style.cursor = 'pointer'; r.onclick = onTap; }
    return r;
  }

  function chev() { return el('div', 'go', '‹'); }

  /* ---------- nav ---------- */
  var nav = el('div'); nav.id = 'm2nav';
  var tabs = [
    { k: 'tr', ic: 'tr', act: goTr },
    { k: 'map', ic: 'map', act: goMap },
    { k: 'home', ic: 'home', act: goHome, raised: 1 },
    { k: 'fav', ic: 'star', act: goFav },
    { k: 'set', ic: 'gear', act: openSet }
  ];
  tabs.forEach(function (tb) {
    var b = el('button'); b.type = 'button'; b.dataset.k = tb.k;
    if (tb.raised) b.className = 'm2home';
    b.innerHTML = (tb.raised ? '<span class="m2hc">' + icon(tb.ic) + '</span>' : icon(tb.ic)) + '<em style="font-style:normal">' + t(tb.k) + '</em>';
    b.onclick = tb.act;
    nav.appendChild(b);
  });

  function paint() {
    tabs.forEach(function (tb) {
      var b = nav.querySelector('button[data-k="' + tb.k + '"]');
      if (!b) return;
      b.querySelector('em').textContent = t(tb.k);
      b.classList.toggle('on', nav.dataset.cur === tb.k);
    });
  }
  function setCur(k) { nav.dataset.cur = k; paint(); }

  function closeOverlays() {
    ['m2set', 'm2nt', 'm2fav', 'm2pedit'].forEach(function (id) { var e = document.getElementById(id); if (e) e.classList.remove('show'); });
    var _lg = document.getElementById('m2lang'); if (_lg) _lg.classList.remove('show');
    [].forEach(function () {}) || ['m2set', 'm2nt', 'm2fav', 'm2pedit'].forEach(function (id) { var e = document.getElementById(id); if (e) e.classList.remove('show'); });
    document.body.classList.remove('drawer');
    var qb = document.getElementById('qb'); if (qb) qb.setAttribute('aria-expanded', 'false');
    var map = document.getElementById('map'); if (map) { map.hidden = true; map.classList.remove('show'); }
    var bd = document.getElementById('bd'); if (bd) bd.classList.remove('show');
  }


  /* ---------- English pass for the home screen and the drawer ---------- */
  var EN = {
    'صاحبي المصري': 'My Egyptian Friend',
    'دليلك السياحي في مصر': 'Your tourist guide in Egypt',
    'مرحباً بك في مصر، أنا صاحبك المصري...': 'Welcome to Egypt, I am your Egyptian friend...',
    'مرحباً بك في مصر، أنا صاحبك المصري..': 'Welcome to Egypt, I am your Egyptian friend..',
    'أهلا بك يا صديقي في مصر.': 'Welcome to Egypt, my friend.',
    'كيف يمكنني مساعدتك اليوم؟': 'How can I help you today?',
    'المترجم العربي': 'Translator',
    'الخريطة والسياحة': 'Map and sights',
    'اكتشف مصر': 'Discover Egypt',
    'معلومات مفيدة': 'Useful info',
    'طوارئ عاجلة': 'Emergency',
    'الإسعاف': 'Ambulance',
    'شرطة السياحة': 'Tourist police',
    'المفضلة': 'Favorites',
    'حسابي': 'My account',
    'الإعدادات': 'Settings',
    'أرقام الطوارئ': 'Emergency numbers',
    'لسه بنجهز المفضلة يا صاحبي': 'Favorites is coming soon',
    'الملف الشخصي': 'Profile',
    'قريباً': 'Soon',
    'اكتب رسالتك هنا...': 'Type your message here...',
    'اكتب رسالتك هنا': 'Type your message here...',
    'إرسال': 'Send',
    'عربي': 'AR',
    'طوارئ': 'Emergency',
    'عبارات مصرية': 'Egyptian phrases',
    'العملات المصرية': 'Egyptian currency',
    'سجل المحادثات': 'Chat history',
    'شارك التطبيق': 'Share the app',
    'الإسلام': 'Islam',
    'مواقيت الصلاة': 'Prayer times',
    'المسيحية': 'Christianity',
    'مطارات مصر': 'Egypt airports',
    'التأشيرة': 'Visa',
    'السفارات': 'Embassies',
    'برامج جاهزة': 'Ready-made plans',
    'خطط يومك': 'Day plans',
    'أماكن سياحية': 'Tourist places',
    'دليل المحافظات': 'Governorate guide',
    'أماكن وفسح': 'Places and outings',
    'الخريطة': 'Map',
    'المواصلات في مصر': 'Getting around Egypt',
    'المواصلات': 'Transport',
    'الأكل والشرب': 'Food and drink',
    'الأكل المصري': 'Egyptian food',
    'المشروبات': 'Drinks',
    'التقاليد والآداب': 'Traditions and etiquette',
    'التاريخ': 'History',
    'اللغة المصرية القديمة': 'Ancient Egyptian language',
    'تحدي التاريخ': 'History quiz',
    'معلومة عشوائية': 'Random fact',
    'شريحة ونت': 'SIM and internet',
    'بقشيش ونصب': 'Tipping and scams',
    'تسوق وتذكارات': 'Shopping and souvenirs',
    'الديانات في مصر': 'Religions in Egypt',
    'الرئيسية': 'Home',
    'المترجم': 'Translator',
    'الأقسام': 'Sections',
    'اقفل': 'Close'
  };

  var EN_SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1 };

  function swap(root) {
    if (!root || L() !== 'en') return;
    var nodes = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var p = n.parentNode;
      if (!p || EN_SKIP[p.tagName] || p.closest('#m2nav, #m2set, #m2nt, #m2lang, #sw') || p.id === 'sw') continue;
      var raw = n.nodeValue;
      var k = raw.trim();
      if (!k) continue;
      if (EN[k]) { n.nodeValue = raw.replace(k, EN[k]); continue; }
      var out = raw;
      for (var key in EN) {
        if (key.length > 3 && out.indexOf(key) >= 0) out = out.split(key).join(EN[key]);
      }
      if (out !== raw) n.nodeValue = out;
    }
    var els = root.querySelectorAll('[placeholder],[aria-label],[title]');
    for (var i = 0; i < els.length; i++) {
      ['placeholder', 'aria-label', 'title'].forEach(function (a) {
        var v = els[i].getAttribute(a);
        if (v && EN[v.trim()]) els[i].setAttribute(a, EN[v.trim()]);
      });
    }
  }

  function pass() {
    ['home4', 'side', 'tools', 'h4in'].forEach(function (id) { swap(document.getElementById(id)); });
  }

  function hidePages() {
    var keep = { m2nav: 1, m2set: 1, m2nt: 1, m2fav: 1, m2lang: 1, home4: 1, bd: 1, side: 1, MAIN: 1 };
    var all = document.body.querySelectorAll('[id]');
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (keep[e.id]) continue;
      if (e.closest('#home4, #m2nav, #m2set, #m2nt, #m2fav, #m2lang')) continue;
      var cs = getComputedStyle(e);
      if (cs.position !== 'fixed' && cs.position !== 'absolute') continue;
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      var r = e.getBoundingClientRect();
      if (r.width >= innerWidth * 0.8 && r.height >= innerHeight * 0.55) e.style.display = 'none';
    }
  }


  /* ---------- home tiles ---------- */
  var m2sheet = el('div'); m2sheet.id = 'm2sheet';

  function openSheet(titleAr, titleEn, rows) {
    m2sheet.innerHTML = '';
    var bd = el('div', 'm2lbd');
    bd.onclick = function () { m2sheet.classList.remove('show'); };
    m2sheet.appendChild(bd);
    var card = el('div', 'm2lc');
    card.appendChild(el('div', 'm2lt', L() === 'en' ? titleEn : titleAr));
    rows.forEach(function (r) {
      var b = el('button', 'm2lo', (L() === 'en' ? r.en : r.ar));
      b.type = 'button';
      b.onclick = function () {
        m2sheet.classList.remove('show');
        var t = document.getElementById(r.id);
        if (t) t.click();
        setTimeout(raiseCss, 300); setTimeout(raiseCss, 1100);
      };
      card.appendChild(b);
    });
    m2sheet.appendChild(card);
    m2sheet.classList.add('show');
  }

  var CULT = ['isb', 'chb', 'pyb', 'hxb', 'hgb', 'trb', 'prb'];

  function openCulture() {
    openSheet('اكتشف مصر', 'Discover Egypt', [
      { id: 'hxb', ar: 'التاريخ', en: 'History' },
      { id: 'trb', ar: 'الثقافة والتقاليد', en: 'Culture and traditions' },
      { id: 'isb', ar: 'الإسلام', en: 'Islam' },
      { id: 'chb', ar: 'المسيحية', en: 'Christianity' },
      { id: 'pyb', ar: 'مواقيت الصلاة', en: 'Prayer times' },
      { id: 'hgb', ar: 'اللغة المصرية القديمة', en: 'Ancient Egyptian language' }
    ]);
  }

  var TILES = [
    { id: 'h4cTr', ar: 'خطط وبرامج', en: 'Plans and programs', ic: 'plan', rows: [{ id: 'itb', ar: 'برامج جاهزة', en: 'Ready-made plans' }, { id: 'plb', ar: 'خطط اليوم', en: 'Day plans' }], ta: 'خطط وبرامج', te: 'Plans and programs' },
    { id: 'h4cMap', ar: 'التسلية والألعاب', en: 'Fun and games', ic: 'fun', rows: [{ id: 'm2gb', ar: 'لعبة سر الكنز الفرعوني', en: 'Pharaonic Treasure game' }, { id: 'm2rb', ar: 'مهمة الفرعون المجنونة', en: "Pharaoh's Crazy Mission" }, { id: 'qzb', ar: 'تحدي التاريخ', en: 'History quiz' }, { id: 'rfb', ar: 'معلومة عشوائية', en: 'Random fact' }], ta: 'التسلية والألعاب', te: 'Fun and games' }
  ];

  function applyTiles() {
    var pyr = document.getElementById('h4cPyr');
    if (pyr) pyr.onclick = openCulture;
    TILES.forEach(function (d) {
      var t = document.getElementById(d.id);
      if (!t) return;
      var lb = t.querySelector('.lb');
      if (lb) lb.textContent = L() === 'en' ? d.en : d.ar;
      var ic = t.querySelector('.ic');
      if (ic) { ic.innerHTML = icon(d.ic); ic.style.color = '#b9873a'; ic.style.display = 'flex'; ic.style.alignItems = 'center'; ic.style.justifyContent = 'center'; }
      t.onclick = function () { openSheet(d.ta, d.te, d.rows); };
      if (lb && !lb.__m2obs) {
        lb.__m2obs = 1;
        try {
          var mo = new MutationObserver(function () {
            var want = L() === 'en' ? d.en : d.ar;
            if ((lb.textContent || '').trim() !== want) lb.textContent = want;
          });
          mo.observe(lb, { childList: true, characterData: true, subtree: true });
        } catch (e) {}
      }
    });
  }

  /* ---------- drawer: strip emoji ---------- */
  var EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}]/gu;
  function cleanDrawer() {
    var tools = document.getElementById('tools');
    if (!tools) return;
    CULT.forEach(function (id) { var b = document.getElementById(id); if (b && b.closest('#tools')) b.style.display = 'none'; });
    var dbtns = tools.querySelectorAll('button');
    for (var db = 0; db < dbtns.length; db++) {
      var dt = (dbtns[db].textContent || '').trim();
      if (dt.indexOf('شارك التطبيق') >= 0 || dt === 'Share the app') dbtns[db].style.display = 'none';
    }
    var heads = tools.querySelectorAll('.tg');
    for (var h = 0; h < heads.length; h++) {
      var nx = heads[h].nextElementSibling, any = 0;
      while (nx && !nx.classList.contains('tg')) {
        if (nx.tagName === 'BUTTON' && nx.style.display !== 'none') any = 1;
        nx = nx.nextElementSibling;
      }
      heads[h].style.display = any ? '' : 'none';
    }
    var w = document.createTreeWalker(tools, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var v = n.nodeValue;
      if (!v) continue;
      var c = v.replace(EMOJI, '').replace(/\s{2,}/g, ' ').trim();
      if (c !== v) n.nodeValue = c ? c : '';
    }
  }

  /* ---------- android back ---------- */
  var backArmed = false, backTimer = null;
  function anyOpen() {
    if (document.getElementById('m2set').classList.contains('show')) return 1;
    if (document.getElementById('m2nt').classList.contains('show')) return 1;
    if (document.getElementById('m2fav').classList.contains('show')) return 1;
    if (document.getElementById('m2lang').classList.contains('show')) return 1;
    if (m2sheet.classList.contains('show')) return 1;
    if (document.body.classList.contains('drawer')) return 1;
    var ids = ['ph', 'map', 'em', 'hs', 'guide', 'pl'];
    for (var i = 0; i < ids.length; i++) {
      var e = document.getElementById(ids[i]);
      if (e && !e.hidden && getComputedStyle(e).display !== 'none') return 1;
    }
    var all = document.body.querySelectorAll('[id]');
    for (var j = 0; j < all.length; j++) {
      var x = all[j];
      if (x.closest('#home4, #m2nav, #m2set, #m2nt, #m2fav, #m2lang, #m2sheet')) continue;
      var cs = getComputedStyle(x);
      if (cs.position !== 'fixed' && cs.position !== 'absolute') continue;
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      var r = x.getBoundingClientRect();
      if (r.width >= innerWidth * 0.8 && r.height >= innerHeight * 0.55) return 1;
    }
    return 0;
  }

  function toast(msg) {
    var t = document.getElementById('m2toast');
    if (!t) {
      t = el('div'); t.id = 'm2toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(t.__h);
    t.__h = setTimeout(function () { t.classList.remove('on'); }, 1800);
  }

  function appPageOpen() {
    var all = document.body.querySelectorAll('[id]');
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (e.closest('#home4, #m2nav, #m2set, #m2nt, #m2fav, #m2lang, #m2sheet, #m2pedit')) continue;
      var cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      if (cs.position !== 'fixed' && cs.position !== 'absolute') continue;
      var r = e.getBoundingClientRect();
      if (r.width >= innerWidth * 0.8 && r.height >= innerHeight * 0.55) return true;
    }
    return false;
  }

  function initBack() {
    try { history.pushState({ m2: 1 }, ''); } catch (e) {}
    window.addEventListener('popstate', function () {
      var open = false;
      try { open = anyOpen() || appPageOpen(); } catch (e) {}
      window.__m2back = (window.__m2back || 0) + 1;
      if (!open) return;
      closeOverlays();
      try { closeAppPages(); } catch (e) {}
      try { hidePages(); } catch (e) {}
      try { history.pushState({ m2: 1 }, ''); } catch (e) {}
    });
  }


  function closeAppPages() {
    var all = document.body.querySelectorAll('[id]');
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (e.closest('#home4, #m2nav, #m2set, #m2nt, #m2fav, #m2lang, #m2sheet, #m2pedit')) continue;
      var cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      if (cs.position !== 'fixed' && cs.position !== 'absolute') continue;
      var r = e.getBoundingClientRect();
      if (r.width < innerWidth * 0.8 || r.height < innerHeight * 0.55) continue;
      var btns = e.querySelectorAll('button');
      for (var b = 0; b < btns.length; b++) {
        var bt = (btns[b].textContent || '').trim();
        if (bt === '✕' || bt === '×' || bt === 'X' || bt === 'إغلاق' || bt === 'Close' || btns[b].getAttribute('aria-label') === 'Close') { btns[b].click(); break; }
      }
    }
  }

  function goHome() {
    closeOverlays();
    try { closeAppPages(); } catch (e) {}
    hidePages();
    window.scrollTo(0, 0);
    var m = document.querySelector('main'); if (m) m.scrollTop = 0;
    setCur('home');
    setTimeout(pass, 150);
  }

  function goTr() {
    closeOverlays();
    var pb = document.getElementById('phb');
    if (pb) { pb.click(); }
    setCur('tr');
    setTimeout(raiseCss, 350); setTimeout(raiseCss, 1200);
    setTimeout(decorateStars, 500); setTimeout(decorateStars, 1400);
    setTimeout(function () {
      var xb = document.querySelector('#ph > div:first-child button');
      if (xb && !xb.__m2x) {
        xb.__m2x = 1;
        xb.addEventListener('click', function () { setTimeout(function () { setCur('home'); }, 60); });
      }
    }, 120);
  }

  function readFavs() {
    try {
      var a = JSON.parse(localStorage.getItem('sayyah_favs') || '[]');
      return Array.isArray(a) ? a.filter(function (x) { return x && (x.t || x.title); }) : [];
    } catch (e) { return []; }
  }

  function buildFav() {
    fav.innerHTML = '';
    fav.appendChild(head(t('favTitle'), goHome));
    var w = el('div', 'm2w');
    var list = readFavs();
    if (!list.length) {
      var e = el('div', 'm2card m2ab');
      e.innerHTML = '<div style="width:44px;height:44px;margin:0 auto 10px"><svg viewBox="0 0 24 24" style="width:44px;height:44px;stroke:var(--m2gold);fill:none;stroke-width:1.5;stroke-linejoin:round">'
        + '<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.7l5.8-.8Z"/></svg></div>'
        + '<div class="lg" style="font-size:16px">' + t('favEmpty') + '</div>'
        + '<div class="sm" style="margin-top:6px;line-height:1.6">' + t('favHint') + '</div>';
      w.appendChild(e);
    } else {
      list.forEach(function (it, i) {
        var c = el('div', 'm2n');
        c.appendChild(el('div', 'dot'));
        var b = el('div');
        b.appendChild(el('b', null, it.t || it.title));
        if (it.s) b.appendChild(el('p', null, it.s));
        c.appendChild(b);
        var rm = el('button', 'm2rm', t('favDel'));
        rm.type = 'button';
        rm.onclick = function () {
          list.splice(i, 1);
          try { localStorage.setItem('sayyah_favs', JSON.stringify(list)); } catch (e) {}
          buildFav();
        };
        c.appendChild(rm);
        w.appendChild(c);
      });
    }
    fav.appendChild(w);
  }

  function goFav() {
    closeOverlays();
    buildFav();
    fav.classList.add('show');
    setCur('fav');
    setTimeout(raiseCss, 200);
  }



  function m2phFix(im) {
    if (!im || im.tagName !== 'IMG') return;
    if (im.naturalWidth > 0) { im.style.display = ''; if (im.parentElement) im.parentElement.classList.remove('m2ph'); return; }
    var f = im.parentElement; if (!f) return;
    if (!f.getAttribute('data-alt')) f.setAttribute('data-alt', (im.getAttribute('alt') || 'صورة المكان'));
    f.classList.add('m2ph');
  }
  function fixPlaces() {
    var b = document.getElementById('atbody'); if (!b) return;
    var ims = b.querySelectorAll('img');
    for (var i = 0; i < ims.length; i++) {
      var im = ims[i];
      try { im.setAttribute('loading', 'eager'); } catch (e) {}
      if (im.complete) m2phFix(im);
      else {
        im.addEventListener('load', function () { m2phFix(this); });
        im.addEventListener('error', function () { m2phFix(this); });
      }
    }
    setTimeout(function () { var a = b.querySelectorAll('img'); for (var j = 0; j < a.length; j++) if (a[j].complete) m2phFix(a[j]); }, 1500);
  }
  document.addEventListener('error', function (e) { if (e.target && e.target.tagName === 'IMG') m2phFix(e.target); }, true);
  document.addEventListener('click', function (e) {
    var t = e.target; var hops = 0;
    while (t && hops < 6 && t.id !== 'atb') { t = t.parentElement; hops++; }
    if (t && t.id === 'atb') { setTimeout(fixPlaces, 300); setTimeout(fixPlaces, 1600); }
  }, true);




  function fixMap() {
    var svg = document.getElementById('msvg');
    if (!svg || svg.__fixed) return;
    svg.__fixed = 1;
    var ps = svg.querySelectorAll('path');
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      try {
        var b = p.getBBox();
        if (b && b.width * b.height > 6000) { p.style.fill = '#efe3c8'; p.style.stroke = '#d8c8a4'; p.style.strokeWidth = '1'; }
      } catch (e) {}
    }
  }

  function goMap() {
    closeOverlays();
    var mb = document.getElementById('mapb');
    if (mb) { mb.click(); }
    setCur('map');
    setTimeout(fixMap, 200); setTimeout(fixMap, 800); setTimeout(fixPlaces, 900);
    setTimeout(raiseCss, 350); setTimeout(raiseCss, 1200);
  }

  /* ---------- settings ---------- */
  var set = el('div'); set.id = 'm2set';
  var fav = el('div'); fav.id = 'm2fav';
  var nt = el('div'); nt.id = 'm2nt';

  function head(title, onBack) {
    var h = el('div', 'm2h');
    var b = el('button', 'm2back', '›'); b.type = 'button'; b.onclick = onBack;
    h.appendChild(b);
    h.appendChild(el('h1', null, title));
    return h;
  }


  var lng = el('div'); lng.id = 'm2lang';

  function doSwitch(to) {
    if (window.__m2switching) return;
    window.__m2switching = 1;
    try { localStorage.setItem('lang', to); } catch (e) {}
    try {
      var sp = document.getElementById('splash');
      if (sp) {
        sp.classList.remove('hidden'); sp.classList.remove('out');
        sp.style.cssText = 'display:flex;opacity:1;z-index:2147483600;pointer-events:none';
      }
    } catch (e) {}
    setTimeout(function () { try { location.reload(); } catch (e) {} }, 1700);
  }
  function askSwitch() {
    var to = L() === 'ar' ? 'en' : 'ar';
    lng.innerHTML = '';
    var bd = el('div', 'm2lbd');
    bd.onclick = function () { lng.classList.remove('show'); };
    lng.appendChild(bd);
    var card = el('div', 'm2lc');
    card.appendChild(el('div', 'm2lt', L() === 'ar' ? '\u062a\u062d\u0648\u0651\u0644 \u0644\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u061f' : 'Switch to Arabic?'));
    var rowb = el('div', 'm2lb2');
    var cancel = el('button', 'm2lcn', L() === 'ar' ? '\u0625\u0644\u063a\u0627\u0621' : 'Cancel');
    cancel.type = 'button';
    cancel.onclick = function () { lng.classList.remove('show'); };
    var ok = el('button', 'm2lok', L() === 'ar' ? '\u062a\u0623\u0643\u064a\u062f' : 'Confirm');
    ok.type = 'button';
    ok.onclick = function () { lng.classList.remove('show'); doSwitch(to); };
    rowb.appendChild(cancel); rowb.appendChild(ok);
    card.appendChild(rowb);
    lng.appendChild(card);
    lng.classList.add('show');
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#h4lang, #sw') : null;
    if (!b) return;
    if (window.__m2allow) return;
    e.stopImmediatePropagation(); e.preventDefault();
    askSwitch();
  }, true);

  function openLang() {
    lng.innerHTML = '';
    var bd = el('div', 'm2lbd');
    bd.onclick = function () { lng.classList.remove('show'); };
    lng.appendChild(bd);
    var card = el('div', 'm2lc');
    card.appendChild(el('div', 'm2lt', L() === 'ar' ? 'اختار اللغة' : 'Choose language'));
    var pick = L();
    var opts = [{ k: 'ar', n: 'العربية' }, { k: 'en', n: 'English' }];
    opts.forEach(function (o) {
      var b = el('button', 'm2lo' + (pick === o.k ? ' on' : ''), o.n);
      b.type = 'button';
      b.onclick = function () {
        pick = o.k;
        var all = card.querySelectorAll('.m2lo');
        for (var i = 0; i < all.length; i++) all[i].classList.remove('on');
        b.classList.add('on');
      };
      card.appendChild(b);
    });
    var rowb = el('div', 'm2lb2');
    var cancel = el('button', 'm2lcn', L() === 'ar' ? 'إلغاء' : 'Cancel');
    cancel.type = 'button';
    cancel.onclick = function () { lng.classList.remove('show'); };
    var ok = el('button', 'm2lok', L() === 'ar' ? 'تأكيد' : 'Confirm');
    ok.type = 'button';
    ok.onclick = function () { lng.classList.remove('show'); if (pick === L()) return; doSwitch(pick); };

    rowb.appendChild(cancel); rowb.appendChild(ok);
    card.appendChild(rowb);
    lng.appendChild(card);
    lng.classList.add('show');
  }


  /* ---------- time in the app ---------- */
  function bumpTime() {
    try {
      var st = parseInt(localStorage.getItem('sayyah_time') || '0', 10) || 0;
      var since = parseInt(localStorage.getItem('sayyah_time_start') || '0', 10) || 0;
      if (since) { st += Math.max(0, Date.now() - since); localStorage.setItem('sayyah_time', String(st)); }
      localStorage.setItem('sayyah_time_start', String(Date.now()));
    } catch (e) {}
  }
  function fmtTime() {
    try {
      var ms = parseInt(localStorage.getItem('sayyah_time') || '0', 10) || 0;
      var since = parseInt(localStorage.getItem('sayyah_time_start') || '0', 10) || 0;
      if (since) ms += Math.max(0, Date.now() - since);
      var m = Math.floor(ms / 60000), h = Math.floor(m / 60);
      m = m % 60;
      if (L() === 'en') return h ? h + 'h ' + m + 'm' : m + ' min';
      return h ? h + ' ساعة و ' + m + ' دقيقة' : m + ' دقيقة';
    } catch (e) { return '—'; }
  }

  /* ---------- favorites ---------- */
  function favKey(t) { return String(t || '').trim().slice(0, 60); }
  function favList() {
    try { var a = JSON.parse(localStorage.getItem('sayyah_favs') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function favSave(a) { try { localStorage.setItem('sayyah_favs', JSON.stringify(a)); } catch (e) {} }
  function favHas(t) { var k = favKey(t); return favList().some(function (x) { return favKey(x.t || x.title) === k; }); }
  function favToggle(t, sub) {
    var k = favKey(t); if (!k) return false;
    var a = favList();
    var i = a.findIndex(function (x) { return favKey(x.t || x.title) === k; });
    if (i >= 0) { a.splice(i, 1); favSave(a); return false; }
    a.unshift({ t: k, s: String(sub || '').slice(0, 120), at: Date.now() });
    favSave(a); return true;
  }

  function starFor(t, sub) {
    var b = el('button', 'm2star' + (favHas(t) ? ' on' : ''));
    b.type = 'button';
    b.innerHTML = icon('star');
    b.onclick = function (ev) {
      ev.stopPropagation(); ev.preventDefault();
      var added = favToggle(t, sub);
      b.classList.toggle('on', added);
      toast(added ? t('added') : t('removed'));
      if (fav.classList.contains('show')) buildFav();
    };
    return b;
  }

  function decorateStars() {
    var olds = document.querySelectorAll('.m2star');
    for (var i = 0; i < olds.length; i++) if (olds[i].parentNode) olds[i].parentNode.removeChild(olds[i]);
  }

  function initDoubleTap() {
    var lastT = 0, lastEl = null;
    document.addEventListener('click', function (ev) {
      var tg = ev.target;
      if (tg.closest('#m2nav, #m2set, #m2nt, #m2fav, #m2lang, #m2sheet, .m2star')) return;
      var card = tg.closest('.phc, .h4card, .m2n, [data-fav]');
      if (!card) return;
      var now = Date.now();
      if (card === lastEl && now - lastT < 420) {
        var txt = (card.innerText || '').split('\n').filter(function (x) { return x.trim(); });
        var ttl = (txt[0] || '').trim(), sub = (txt[1] || '').trim();
        if (favHas(ttl)) toast(L() === 'en' ? 'Already in favorites' : 'موجود في المفضلة');
        else { favToggle(ttl, sub); toast(t('added')); }
        lastT = 0; lastEl = null;
        return;
      }
      lastT = now; lastEl = card;
    }, true);
  }

  /* ---------- profile edit ---------- */

  function shrink(file, maxW, maxH, cb) {
    try {
      var fr = new FileReader();
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          try {
            var w0 = img.naturalWidth, h0 = img.naturalHeight;
            var k = Math.min(1, maxW / w0, maxH / h0);
            var w = Math.max(1, Math.round(w0 * k)), h = Math.max(1, Math.round(h0 * k));
            var c = document.createElement('canvas'); c.width = w; c.height = h;
            c.getContext('2d').drawImage(img, 0, 0, w, h);
            cb(c.toDataURL('image/jpeg', 0.82));
          } catch (e) { cb(null); }
        };
        img.onerror = function () { cb(null); };
        img.src = fr.result;
      };
      fr.onerror = function () { cb(null); };
      fr.readAsDataURL(file);
    } catch (e) { cb(null); }
  }

  function paintProfile() {
    var d = profData();
    var ph = d.photo || HEAD;
    var avs = document.querySelectorAll('.m2pav');
    for (var i = 0; i < avs.length; i++) avs[i].style.backgroundImage = 'url(' + ph + ')';
    var hv = document.getElementById('h4avwrap');
    if (hv) hv.style.backgroundImage = 'url(' + ph + ')';
    var cv = document.querySelectorAll('.m2cov');
    for (var j = 0; j < cv.length; j++) cv[j].style.backgroundImage = d.cover ? 'url(' + d.cover + ')' : '';
  }

  function profData() {
    var d = { name: 'عبد الرحمن', secret: '', board: 1, photo: '', cover: '' };
    try {
      var p = JSON.parse(localStorage.getItem('sayyah_profile_v1') || '{}');
      if (p && typeof p === 'object') { for (var k in d) if (p[k] !== undefined) d[k] = p[k]; }
    } catch (e) {}
    return d;
  }
  function profSave(d) { try { localStorage.setItem('sayyah_profile_v1', JSON.stringify(d)); } catch (e) {} }

  var pedit = el('div'); pedit.id = 'm2pedit';

  function openEdit() {
    var d = profData();
    pedit.innerHTML = '';
    pedit.appendChild(head(t('edit'), function () { pedit.classList.remove('show'); set.classList.add('show'); buildSet(); }));
    var w = el('div', 'm2w');

    var f1 = el('div', 'm2card');
    f1.appendChild(el('div', 'm2fl', t('name')));
    var i1 = el('input', 'm2in'); i1.type = 'text'; i1.value = d.name;
    f1.appendChild(i1);
    f1.appendChild(el('div', 'm2fl', t('secret')));
    var i2 = el('input', 'm2in'); i2.type = 'tel'; i2.inputMode = 'numeric'; i2.maxLength = 6; i2.value = d.secret || ''; i2.placeholder = '••••';
    f1.appendChild(i2);
    var swr = el('div', 'm2r'); swr.style.marginTop = '10px';
    var tx = el('div', 'tx'); tx.appendChild(el('b', null, t('board'))); tx.appendChild(el('span', null, d.board ? t('on') : t('off')));
    swr.appendChild(tx);
    var swb = el('div', 'm2sw' + (d.board ? ' on' : ''), '<i></i>');
    var board = !!d.board;
    swb.onclick = function () { board = !board; swb.classList.toggle('on', board); tx.querySelector('span').textContent = board ? t('on') : t('off'); };
    swr.appendChild(swb);
    f1.appendChild(swr);
    w.appendChild(f1);

    var f2 = el('div', 'm2card');
    f2.appendChild(el('div', 'm2fl', L() === 'en' ? 'Photo and cover' : 'الصورة والغلاف'));
    var photo = d.photo || '', cover = d.cover || '';

    var prow = el('div', 'm2r'); prow.style.marginTop = '4px';
    var pav = el('div', 'm2pav'); pav.style.backgroundImage = 'url(' + (photo || HEAD) + ')';
    prow.appendChild(pav);
    var pcol = el('div'); pcol.style.flex = '1';
    pcol.appendChild(el('div', 'm2hint', L() === 'en' ? 'Your photo stays on this device.' : 'صورتك بتتخزن على جهازك بس.'));
    var pbtns = el('div'); pbtns.style.display = 'flex'; pbtns.style.gap = '8px'; pbtns.style.marginTop = '8px';
    var pbtn = el('button', 'm2eb', L() === 'en' ? 'Pick a photo' : 'اختار صورة'); pbtn.type = 'button';
    var prm = el('button', 'm2eb', L() === 'en' ? 'Remove' : 'شيل'); prm.type = 'button';
    prm.style.display = photo ? '' : 'none';
    pbtns.appendChild(pbtn); pbtns.appendChild(prm); pcol.appendChild(pbtns);
    prow.appendChild(pcol);
    f2.appendChild(prow);

    var pin = el('input'); pin.type = 'file'; pin.accept = 'image/*'; pin.style.display = 'none';
    f2.appendChild(pin);
    pbtn.onclick = function () { pin.click(); };
    pin.onchange = function () {
      var f = pin.files && pin.files[0]; if (!f) return;
      shrink(f, 640, 640, function (url) {
        if (!url) { toast(L() === 'en' ? 'That image did not load' : 'الصورة دي مش راضية تفتح'); return; }
        photo = url; pav.style.backgroundImage = 'url(' + url + ')'; prm.style.display = '';
      });
    };
    prm.onclick = function () { photo = ''; pav.style.backgroundImage = 'url(' + HEAD + ')'; prm.style.display = 'none'; };

    var crow = el('div'); crow.style.marginTop = '14px';
    crow.appendChild(el('div', 'm2fl', L() === 'en' ? 'Cover' : 'الغلاف'));
    var ccov = el('div', 'm2cov'); ccov.style.backgroundImage = cover ? 'url(' + cover + ')' : '';
    crow.appendChild(ccov);
    var cbtn = el('button', 'm2eb', L() === 'en' ? 'Pick a cover' : 'اختار غلاف'); cbtn.type = 'button';
    cbtn.style.marginTop = '8px';
    var cin = el('input'); cin.type = 'file'; cin.accept = 'image/*'; cin.style.display = 'none';
    crow.appendChild(cbtn); crow.appendChild(cin);
    cbtn.onclick = function () { cin.click(); };
    cin.onchange = function () {
      var f = cin.files && cin.files[0]; if (!f) return;
      shrink(f, 1100, 560, function (url) {
        if (!url) { toast(L() === 'en' ? 'That image did not load' : 'الصورة دي مش راضية تفتح'); return; }
        cover = url; ccov.style.backgroundImage = 'url(' + url + ')';
      });
    };
    f2.appendChild(crow);
    w.appendChild(f2);

    var save = el('button', 'm2save', t('save')); save.type = 'button';
    save.onclick = function () {
      var nd = profData();
      nd.name = i1.value.trim() || nd.name;
      nd.secret = i2.value.trim();
      nd.board = board ? 1 : 0;
      nd.photo = photo || '';
      nd.cover = cover || '';
      profSave(nd);
      paintProfile();
      pedit.classList.remove('show'); set.classList.add('show'); buildSet();
      toast(t('saved'));
    };
    w.appendChild(save);
    pedit.appendChild(w);
    pedit.classList.add('show');
    set.classList.remove('show');
  }

  /* ---------- share / download ---------- */
  function shareApp() {
    var url = location.origin + location.pathname;
    if (navigator.share) { navigator.share({ title: 'صاحبي المصري', url: url }).catch(function () {}); return; }
    try { navigator.clipboard.writeText(url); toast(t('shareOk')); } catch (e) { toast(url); }
  }

  function readNotifs() {
    try {
      var raw = localStorage.getItem('nots');
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (n) { return n && n.t; }).map(function (n) {
        var tx = n.t[L()] || n.t.ar || n.t.en || '';
        var body = n.b ? (n.b[L()] || n.b.ar || '') : '';
        return { id: n.id, title: tx, body: body };
      });
    } catch (e) { return []; }
  }

  function readProfile() {
    var name = 'عبد الرحمن', first = 0, level = 0, pts = 0;
    try {
      var p = JSON.parse(localStorage.getItem('sayyah_profile_v1') || '{}');
      if (p && p.name) name = p.name;
      var an = JSON.parse(localStorage.getItem('sayyah-an') || '{}');
      if (an && an.first) first = an.first;
    } catch (e) {}
    try {
      var lv = ls('sayyah_level', ''); if (lv) level = parseInt(lv, 10) || 0;
      var pt = ls('sayyah_points', ''); if (pt) pts = parseInt(pt, 10) || 0;
      if (!pts) { var sc = ls('sayyah_score', ''); if (sc) pts = parseInt(sc, 10) || 0; }
    } catch (e) {}
    return { name: name, first: first, level: level, points: pts };
  }

  function fmtDate(ms) {
    if (!ms) return '—';
    try {
      var d = new Date(ms);
      return d.toLocaleDateString(L() === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) { return '—'; }
  }


  var themedRecs = [];
  function themeHome(on) {
    var root = document.getElementById('home4');
    if (!root) return;
    if (on) {
      if (root.__themed) return;
      root.__themed = 1; themedRecs = [];
      var els = root.querySelectorAll('*');
      for (var i = 0; i < els.length; i++) {
        var e = els[i], cs = getComputedStyle(e);
        themedRecs.push({ e: e, bg: e.style.backgroundColor, col: e.style.color });
        var b = (cs.backgroundColor || '').match(/\d+(\.\d+)?/g);
        if (b && b.length >= 3) {
          var s3 = (+b[0]) + (+b[1]) + (+b[2]);
          var a = b.length > 3 ? +b[3] : 1;
          if (s3 > 560 && a > 0.4) e.style.backgroundColor = '#161f33';
        }
        var c = (cs.color || '').match(/\d+(\.\d+)?/g);
        if (c && c.length >= 3) {
          var t3 = (+c[0]) + (+c[1]) + (+c[2]);
          if (t3 < 340) e.style.color = '#f2eee4';
        }
      }
    } else if (root.__themed) {
      root.__themed = 0;
      themedRecs.forEach(function (r) { r.e.style.backgroundColor = r.bg; r.e.style.color = r.col; });
      themedRecs = [];
    }
  }

  function darkOn() { return document.documentElement.classList.contains('m2d'); }

  function buildSet() {
    set.innerHTML = '';
    set.appendChild(head(t('title'), goHome));
    var w = el('div', 'm2w');

    w.appendChild(row('globe', t('lang'), L() === 'ar' ? 'العربية' : 'English', chev(), openLang));

    var sw = el('div', 'm2sw' + (darkOn() ? ' on' : ''), '<i></i>');
    w.appendChild(row('moon', t('dark'), darkOn() ? t('darkon') : t('darkoff'), sw, function () {
      var on = !darkOn();
      document.documentElement.classList.toggle('m2d', on);
      document.documentElement.classList.remove('dk');
      try { localStorage.setItem('m2d', on ? '1' : '0'); localStorage.setItem('dk', '0'); } catch (e) {}
      sw.classList.toggle('on', on);
      themeHome(on);
      var tx = sw.parentNode.querySelector('.tx span');
      if (tx) tx.textContent = on ? t('darkon') : t('darkoff');
    }));

    w.appendChild(row('bell', t('nots'), '', chev(), function () { buildNt(); nt.classList.add('show'); }));

    var pc = el('div', 'm2card');
    var p = readProfile();
    var pcRow = el('div', 'm2pc');
    var av = el('div', 'av');
    av.style.backgroundImage = 'url(' + HEAD + ')';
    av.textContent = '';
    pcRow.appendChild(av);
    var nm = el('div');
    nm.appendChild(el('div', 'nm', p.name));
    nm.appendChild(el('div', 'jn', t('joined') + ' ' + fmtDate(p.first)));
    pcRow.appendChild(nm);
    pc.appendChild(pcRow);
    var stats = el('div', 'm2st');
    stats.innerHTML = '<div><b>' + (p.level || 1) + '</b><span>' + t('level') + '</span></div><div><b>' + (p.points || 0) + '</b><span>' + t('points') + '</span></div>';
    pc.appendChild(stats);
    var eb = el('button', 'm2eb', t('edit')); eb.type = 'button'; eb.onclick = openEdit;
    pcRow.appendChild(eb);
    var profRow = row('user', t('prof'), '', null, null);
    profRow.style.marginBottom = '10px';
    w.appendChild(profRow);
    w.appendChild(pc);

    w.appendChild(row('share', t('share'), '', chev(), shareApp));
    w.appendChild(row('dl', t('dl'), '', chev(), function () { location.href = 'install.html'; }));
    w.appendChild(row('clock', t('time'), fmtTime(), null, null));

    var ab = el('div', 'm2card m2ab');
    ab.innerHTML = '<div class="lg">' + (L() === 'ar' ? 'صاحبي المصري' : 'My Egyptian Friend') + '</div><div class="sm">' + t('made') + '</div>';
    w.appendChild(row('info', t('about'), '', null, null));
    w.appendChild(ab);

    set.appendChild(w);
  }

  function buildNt() {
    nt.innerHTML = '';
    nt.appendChild(head(t('nots'), function () { nt.classList.remove('show'); set.classList.add('show'); }));
    var w = el('div', 'm2w');
    var list = readNotifs();
    if (!list.length) {
      w.appendChild(el('div', 'm2e', t('notsEmpty')));
    } else {
      list.slice().reverse().forEach(function (n) {
        var c = el('div', 'm2n');
        c.appendChild(el('div', 'dot'));
        var b = el('div');
        b.appendChild(el('b', null, n.title));
        if (n.body) b.appendChild(el('p', null, n.body));
        c.appendChild(b);
        w.appendChild(c);
      });
    }
    nt.appendChild(w);
  }

  function openSet() {
    closeOverlays();
    buildSet();
    set.classList.add('show');
    setCur('set');
    setTimeout(raiseCss, 200);
  }

  function mount() {
    document.body.appendChild(nav);
    document.body.appendChild(set);
    document.body.appendChild(nt);
    document.body.appendChild(fav);
    document.body.appendChild(lng);
    document.body.appendChild(m2sheet);
    document.body.appendChild(pedit);
    bumpTime();
    window.addEventListener('pagehide', bumpTime);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') bumpTime(); });
    initDoubleTap();
    setCur('home');
    if (ls('m2d', '0') === '1') { document.documentElement.classList.add('m2d'); document.documentElement.classList.remove('dk'); }
    applyTiles(); cleanDrawer(); initBack(); paintProfile();
    setTimeout(pass, 500); setTimeout(pass, 1500); setTimeout(pass, 3500);
    setTimeout(function () { applyTiles(); cleanDrawer(); decorateStars(); paintProfile(); }, 1600);
    setTimeout(function () { applyTiles(); cleanDrawer(); decorateStars(); if (darkOn()) themeHome(true); }, 3600);
    var qb0 = document.getElementById('qb');
    if (qb0 && !qb0.__m2q) {
      qb0.__m2q = 1;
      qb0.addEventListener('click', function () { setTimeout(raiseCss, 120); setTimeout(raiseCss, 600); setTimeout(pass, 300); setTimeout(cleanDrawer, 350); });
    }
    var old = window.render;
    if (typeof old === 'function' && !old.__m2) {
      var wrapped = function () { var r = old.apply(this, arguments); try { paint(); } catch (e) {} try { setTimeout(pass, 120); } catch (e) {} return r; };
      wrapped.__m2 = 1;
      window.render = wrapped;
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();


/* 2026-12-04: language pill text guard + input text fit */
(function () {
  if (window.__m2fix4) return; window.__m2fix4 = 1;
  function pill() {
    var b = document.getElementById('h4lang'); if (!b) return;
    var s = b.querySelector('span'); if (!s) return;
    var t = (s.textContent || '').replace(/\s+/g, ' ').trim();
    if (t !== '\u0627\u0644\u0639\u0631\u0628\u064a\u0629') s.textContent = '\u0627\u0644\u0639\u0631\u0628\u064a\u0629';
  }
  pill();
  var n = 0, iv = setInterval(function () { pill(); if (++n > 60) clearInterval(iv); }, 250);
  try {
    var mo = new MutationObserver(pill);
    var hk = setInterval(function () {
      var b = document.getElementById('h4lang');
      if (b) { mo.observe(b, { childList: true, subtree: true, characterData: true }); clearInterval(hk); }
    }, 300);
    setTimeout(function () { clearInterval(hk); }, 20000);
  } catch (e) {}
  document.addEventListener('click', function () { setTimeout(pill, 50); setTimeout(pill, 300); }, true);
  try {
    var c = document.createElement('style'); c.id = 'm2fix4';
    c.textContent = '#q,#h4q,#f input{min-width:0;text-overflow:ellipsis}';
    (document.head || document.documentElement).appendChild(c);
  } catch (e) {}
})();


/* 2026-12-04 b: chat page input row clears the bottom bar, bar keeps room for the gesture bar */
(function () {
  if (window.__m2fix5) return; window.__m2fix5 = 1;
  try {
    var c = document.createElement('style'); c.id = 'm2fix5';
    c.textContent = '#m2nav{box-sizing:content-box!important;padding-bottom:calc(5px + env(safe-area-inset-bottom,0px))!important}'
      + '#m2nav button{padding:6px 0 8px!important}'
      + '#col{padding-bottom:calc(88px + env(safe-area-inset-bottom,0px))!important}'
      + '#col #f{position:sticky!important;bottom:calc(76px + env(safe-area-inset-bottom,0px))!important;background:#fdf6e8!important;z-index:60!important;padding-top:6px!important;padding-bottom:8px!important;box-shadow:0 -8px 14px rgba(0,0,0,.06)!important}';
    (document.head || document.documentElement).appendChild(c);
  } catch (e) {}
})();


/* 2026-12-04 c: lift the chat input row clear of the raised home circle */
(function () {
  try {
    var c = document.createElement('style'); c.id = 'm2fix6';
    c.textContent = '#col #f{padding-bottom:calc(40px + env(safe-area-inset-bottom,0px))!important}';
    (document.head || document.documentElement).appendChild(c);
  } catch (e) {}
})();


/* 2026-12-04 d: keep the legacy chat composer behind the cream home (it is the chat page's own input) */
(function () {
  try {
    var c = document.createElement('style'); c.id = 'm2fix7';
    c.textContent = '#col #f{z-index:6!important}';
    (document.head || document.documentElement).appendChild(c);
  } catch (e) {}
})();


/* 2026-12-04 e: the install row shows only when installing is a real option */
(function () {
  if (window.__m2fix8) return; window.__m2fix8 = 1;
  var bip = null;
  try { window.addEventListener('beforeinstallprompt', function (e) { bip = e; apply(); }); } catch (e) {}
  function installed() {
    try {
      if (navigator.standalone === true) return true;
      var mm = window.matchMedia;
      if (mm && (mm('(display-mode: standalone)').matches || mm('(display-mode: fullscreen)').matches || mm('(display-mode: minimal-ui)').matches)) return true;
      if (/^android-app:\/\//.test(document.referrer || '')) return true;
      if (window.Capacitor) return true;
    } catch (e) {}
    return false;
  }
  function canInstall() {
    if (bip) return true;
    var ua = navigator.userAgent || '';
    if (/iP(hone|ad|od)/.test(ua)) return true;
    return false;
  }
  function apply() {
    var set = document.getElementById('m2set');
    if (!set) return;
    var rows = set.querySelectorAll('.m2r');
    var hide = installed() || !canInstall();
    for (var i = 0; i < rows.length; i++) {
      var b = rows[i].querySelector('b');
      var txt = b ? (b.textContent || '').trim() : '';
      if (txt === '\u062d\u0645\u0651\u0644 \u0627\u0644\u062a\u0637\u0628\u064a\u0642' || /^(Download the app|Install the app|Download app)$/i.test(txt)) {
        rows[i].style.display = hide ? 'none' : '';
      }
    }
  }
  window.__m2applyInstallRow = apply;
  document.addEventListener('click', function () { setTimeout(apply, 60); setTimeout(apply, 350); }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();

/* 2026-12-04 f: title clears the pill, smaller raised home circle */
(function () {
  try {
    var c = document.createElement('style'); c.id = 'm2fix9';
    c.textContent = '#h4head #h4txt{transform:translateY(14px)}'
      + '#m2nav button.m2home .m2hc{width:54px!important;height:54px!important;margin-top:-16px!important}'
      + '#m2nav button.m2home .m2hc svg{width:24px!important;height:24px!important}'
      + '#m2nav button.m2home em{margin-top:3px!important}';
    (document.head || document.documentElement).appendChild(c);
  } catch (e) {}
})();

/* 2026-12-04 h: leaving dark mode must not leave the dark class behind; hide the bar while the splash is up */
(function () {
  try {
    if (localStorage.getItem('m2d') !== '1') document.documentElement.classList.remove('dk');
    var c = document.createElement('style'); c.id = 'm2fix14';
    c.textContent = 'body:has(#splash:not(.hidden):not(.out)) #m2nav{display:none!important}';
    (document.head || document.documentElement).appendChild(c);
  } catch (e) {}
})();

;(function(){try{
  var c=document.createElement('style');c.id='m2fix15';
  c.textContent='html.m2d #ph,html.m2d #phbody,html.m2d #phlist,html.m2d #map{background:#0d1526!important;color:#f2eee4!important}'
  +'html.m2d #ph *{border-color:#243049!important}'
  +'html.m2d #ph button,html.m2d #ph .card,html.m2d #ph li,html.m2d #ph [class*=ph],html.m2d #phlist>*{background-color:#161f33!important;color:#f2eee4!important}'
  +'html.m2d #ph input,html.m2d #ph textarea,html.m2d #ph select{background:#161f33!important;color:#f2eee4!important;caret-color:#d9b264}'
  +'html.m2d #ph input::placeholder{color:#9aa3b6!important}';
  (document.head||document.documentElement).appendChild(c);
}catch(e){}})();

;(function(){try{
  var c=document.createElement('style');c.id='m2fix16';
  c.textContent='html.m2d #phtop,html.m2d #phcats,html.m2d #phmsg{background:#0d1526!important;color:#f2eee4!important;border-color:#243049!important}'
  +'html.m2d #phtop *{color:#f2eee4}'
  +'#phlist{padding-bottom:110px!important}'
  +'#ph input{caret-color:#b9873a;line-height:normal}'
  +'#ph input::placeholder{opacity:.7}';
  (document.head||document.documentElement).appendChild(c);
}catch(e){}})();

;(function(){try{
  var c=document.createElement('style');c.id='m2fix17';
  c.textContent='html.m2d #phtop>*:not(button),html.m2d #phtop span,html.m2d #phtop h1,html.m2d #phtop h2,html.m2d #phtop div{background:transparent!important}'
  +'html.m2d #phcats button{background:#1b2438!important;border:1px solid #2c3a57!important;color:#f2eee4!important}';
  (document.head||document.documentElement).appendChild(c);
}catch(e){}})();

;(function(){try{
  var c=document.createElement('style');c.id='m2fix18';
  c.textContent='html.m2d body #ph #phtop{background:#0d1526!important;color:#f2eee4!important;border-bottom:1px solid #243049!important}'
  +'html.m2d body #ph #phtop strong{color:#f2eee4!important;background:transparent!important}'
  +'html.m2d body #ph #phtop button{background:#1b2438!important;color:#f2eee4!important}'
  +'html.m2d body #ph #phlist *{color:inherit}';
  (document.head||document.documentElement).appendChild(c);
}catch(e){}})();

;(function(){try{
  var c=document.createElement('style');c.id='m2fix19';
  c.textContent='html.m2d body #map #mcard{background:#161f33!important;color:#f2eee4!important;border-color:#243049!important}'
  +'html.m2d body #map #mcard *{color:#f2eee4!important}'
  +'html.m2d body #map #mside button{background:#1b2438!important;color:#f2eee4!important;border:1px solid #2c3a57!important}'
  +'html.m2d body #map #mx{background:#1b2438!important;color:#f2eee4!important}';
  (document.head||document.documentElement).appendChild(c);
}catch(e){}})();

;(function(){try{
  var IDS=['pl','hs','em','sf','gf','tv','hxp','vs','gpsim','gptip','gpfun','gv','tp','ap','rf','qz','qzal','qzrv','it','fp','bell','pushask','pfbox','guide','bye','upd'];
  function P(c){var m=c.match(/rgba?\(([^)]+)\)/);if(!m)return null;var a=m[1].split(',').map(parseFloat);return {r:a[0],g:a[1],b:a[2],a:a.length>3?a[3]:1}}
  function L(p){return (0.299*p.r+0.587*p.g+0.114*p.b)/255}
  function S(p){return Math.max(p.r,p.g,p.b)-Math.min(p.r,p.g,p.b)}
  function fix(root){
    var all=[root].concat([].slice.call(root.querySelectorAll('*')));
    all.forEach(function(e){
      if(e.tagName=='IMG'||e.tagName=='svg'||e.tagName=='path'||e.tagName=='VIDEO'||e.tagName=='CANVAS')return;
      var cs=getComputedStyle(e);
      var b=P(cs.backgroundColor);
      if(b&&b.a>0.5&&L(b)>0.72&&S(b)<60&&!e.hasAttribute('data-m2b')){e.setAttribute('data-m2b',e.style.backgroundColor||'');e.style.setProperty('background-color',e===root?'#0d1526':'#161f33','important')}
      var c=P(cs.color);
      if(c&&!(b&&b.a>0.5&&S(b)>=60)&&L(c)<0.45&&S(c)<70&&!e.hasAttribute('data-m2c')){e.setAttribute('data-m2c',e.style.color||'');e.style.setProperty('color','#f2eee4','important')}
      var bc=P(cs.borderTopColor);
      if(bc&&L(bc)>0.7&&parseFloat(cs.borderTopWidth)>0&&!e.hasAttribute('data-m2l')){e.setAttribute('data-m2l','1');e.style.setProperty('border-color','#243049','important')}
    });
  }
  function undo(){
    [].slice.call(document.querySelectorAll('[data-m2b],[data-m2c],[data-m2l]')).forEach(function(e){
      if(e.hasAttribute('data-m2b')){e.style.removeProperty('background-color');var v=e.getAttribute('data-m2b');if(v)e.style.backgroundColor=v;e.removeAttribute('data-m2b')}
      if(e.hasAttribute('data-m2c')){e.style.removeProperty('color');var v2=e.getAttribute('data-m2c');if(v2)e.style.color=v2;e.removeAttribute('data-m2c')}
      if(e.hasAttribute('data-m2l')){e.style.removeProperty('border-color');e.removeAttribute('data-m2l')}
    });
  }
  var was=false;
  setInterval(function(){
    var on=document.documentElement.classList.contains('m2d');
    if(!on){if(was){undo();was=false}return}
    was=true;
    var seen={};IDS.forEach(function(id){var e=document.getElementById(id);if(e)seen[id]=e});[].slice.call(document.querySelectorAll('[id$="top"]')).forEach(function(t){var p=t.parentElement;if(p&&p.id&&p!==document.body)seen[p.id]=p});Object.keys(seen).forEach(function(k){var e=seen[k];if(k.indexOf('m2')==0||k=='home4'||k=='map'||k=='ph')return;if(getComputedStyle(e).display!='none')fix(e)});
  },600);
}catch(e){}})();

;(function(){try{
  var c=document.createElement('style');c.id='m2fix20';
  c.textContent='#qz #qztop{background:#14213d!important;color:#f4c95d!important;border-bottom:2px solid #c9962f!important}'
  +'#qz #qztop *{color:#f4c95d!important}'
  +'#qz #qztop button{background:rgba(244,201,93,.14)!important}'
  +'#qz #qzbar{background:#d9d2c0!important}'
  +'html.m2d #qz #qzbar{background:#243049!important}'
  +'#qz #qzbar i{background:#c9962f!important}'
  +'#qz #qzgo{background:#c9962f!important;color:#14213d!important}'
  +'#qz #qzalbtn{color:#c9962f!important;border-color:#c9962f!important}'
  +'#qz{padding-bottom:84px!important;box-sizing:border-box!important}'
  +'#qz img{max-height:130px!important;width:auto!important;object-fit:contain}'
  +'#pl,#hs,#em,#sf,#gf,#tv,#hxp,#vs,#gpsim,#gptip,#gpfun,#gv,#tp,#ap,#rf,#qzal,#it,#fp{padding-bottom:84px!important;box-sizing:border-box!important}'
  +'#mbody{padding-bottom:110px!important;box-sizing:border-box!important}';
  (document.head||document.documentElement).appendChild(c);
}catch(e){}})();

;(function(){try{
  [['icon','image/png','favicon-32.png','32x32'],['apple-touch-icon','','apple-touch-icon.png','180x180']].forEach(function(a){
    [].slice.call(document.querySelectorAll('link[rel="'+a[0]+'"]')).forEach(function(o){o.parentNode.removeChild(o)});
    var l=document.createElement('link');l.rel=a[0];if(a[1])l.type=a[1];l.sizes=a[3];l.href=a[2];document.head.appendChild(l);
  });
}catch(e){}})();

;(function(){try{
  window.byeShow=function(){};
  var c=document.createElement('style');c.id='m2fix21';
  c.textContent='#bye{display:none!important;visibility:hidden!important}';
  (document.head||document.documentElement).appendChild(c);
}catch(e){}})();

;(function(){try{
  var c=document.createElement('style');c.id='m2fix22';
  c.textContent='#splash{background:#14213d!important}';
  (document.head||document.documentElement).appendChild(c);
}catch(e){}})();

;(function(){try{
  var c=document.createElement('style');c.id='m2fix23';
  var T='body>div>[id$="top"]:not(#phtop):not(#mtop):not(#qztop)';
  c.textContent=T+'{background:#14213d!important;color:#f4c95d!important;border-bottom:2px solid #c9962f!important}'
  +T+' *{color:#f4c95d!important}'
  +T+' button{background:rgba(244,201,93,.14)!important}'
  +'body>div:has(>[id$="top"]):not(#map):not(#ph){padding-bottom:84px!important;box-sizing:border-box!important}';
  (document.head||document.documentElement).appendChild(c);
}catch(e){}})();


/* map render fix: no CSS filters on the SVG map (they tile/band on some Android GPUs) */
(function(){try{var s=document.createElement('style');s.id='m2fixmapgpu';s.textContent='#msvg .pin .pb,#msvg .g,#msvg .g:hover,#msvg .g:focus,#msvg .pin:hover .pb,#msvg .pin:focus .pb{filter:none!important;-webkit-filter:none!important}#msvg .g{transition:none!important}';document.head.appendChild(s)}catch(e){}})();

/* m2fixemg: emergency sheet exits - Home tab closes it, phone back closes it and stays on home, tapping the dim area closes it */
try{(function(){
var OV=['map','em','ph','hs','cu','pr','fd','hg','dr','at','tp','pl'];
var pushed=false,skipPop=false,done=false;
function anyOv(){for(var i=0;i<OV.length;i++){var o=document.getElementById(OV[i]);if(o&&!o.hidden)return true}return false}
function setup(sh,mn){
 if(done)return;done=true;
 function isOpen(){return sh.classList.contains('on')}
 function closeSheet(){sh.classList.remove('on')}
 new MutationObserver(function(){
  if(isOpen()){if(!pushed){try{history.pushState({h4em:1},'');pushed=true}catch(e){}}}
  else if(pushed){pushed=false;skipPop=true;try{history.back()}catch(e){skipPop=false}}
 }).observe(sh,{attributes:true,attributeFilter:['class']});
 window.addEventListener('popstate',function(){
  if(skipPop){skipPop=false;return}
  if(!pushed)return;
  if(anyOv()){try{history.pushState({h4em:1},'')}catch(e){}return}
  pushed=false;closeSheet();
 },true);
 mn.addEventListener('click',function(){if(isOpen())closeSheet()},true);
 sh.addEventListener('click',function(e){if(e.target===sh)closeSheet()});
}
var n=0;var iv=setInterval(function(){
 var sh=document.getElementById('h4sheet'),mn=document.getElementById('m2nav');
 if(sh&&mn){clearInterval(iv);setup(sh,mn)}
 else if(++n>60){clearInterval(iv)}
},500);
})();}catch(e){}

/* m2compmove: home composer sits right under the emergency card with a small gap */
try{(function(){
var done=false,n=0;
var iv=setInterval(function(){
 var em=document.getElementById('h4em'),cp=document.getElementById('h4comp');
 if(em&&cp){clearInterval(iv);if(!done){done=true;em.parentNode.insertBefore(cp,em.nextSibling);cp.style.marginTop='2px'}}
 else if(++n>60){clearInterval(iv)}
},500);
})();}catch(e){}

/* m2wachat: chat screen, messaging-app style - remove the two floating pills, one clean composer bar, bubbles not full width */
try{(function(){
var c=document.createElement('style');c.id='m2wachat';
c.textContent='#ncb,#sw{display:none!important}'
+'main #hd{padding-top:10px!important;min-height:56px!important}'
+'main form#f,#col #f{background:transparent!important;border-top:0!important;gap:8px!important;padding:8px 10px calc(12px + env(safe-area-inset-bottom,0px))!important}'
+'main #q{height:48px!important;box-sizing:border-box!important;border-radius:24px!important;border:1px solid #e6d8ba!important;background:#fffdf8!important;padding:0 18px!important;font-size:15px!important;box-shadow:0 2px 8px rgba(20,33,61,.05)!important}'
+'main #mic{min-width:48px!important;width:48px!important;height:48px!important;border-radius:50%!important;border:1px solid #e6d8ba!important;background:#fffdf8!important;font-size:20px!important;padding:0!important}'
+'main #micl{display:none!important}'
+'main #send{min-width:48px!important;width:48px!important;height:48px!important;border-radius:50%!important;background:linear-gradient(180deg,#e6c684,#c9a24a)!important;padding:0!important;font-size:0!important;display:flex!important;align-items:center!important;justify-content:center!important;box-shadow:0 4px 12px rgba(201,162,74,.4)!important}'
+'main .msg.bot{width:auto!important;max-width:92%!important}'
+'main .msg.bot .bub{flex:0 1 auto!important;width:auto!important;max-width:100%!important}'
+'main .msg.me{max-width:82%!important}';
(document.head||document.documentElement).appendChild(c);
var SEND='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3a2c10" stroke-width="1.8"><path d="M4 20l16-8L4 4l3 8z"/></svg>';
function paintSend(){var s=document.getElementById('send');if(s&&!s.querySelector('svg'))s.innerHTML=SEND}
var n2=0;
var iv2=setInterval(function(){
 var s=document.getElementById('send');
 if(s){clearInterval(iv2);paintSend();new MutationObserver(paintSend).observe(s,{childList:true})}
 else if(++n2>60){clearInterval(iv2)}
},500);
})();}catch(e){}

/* m2fixhome: from the chat screen, the Home tab and the phone back button return to home */
try{(function(){
function h4(){return document.getElementById('home4')}
function chatUp(){var h=h4();return h&&h.classList.contains('off')}
function showHome(){try{if(window.HOME4&&typeof HOME4.show==='function')HOME4.show()}catch(e){}}
function overlayUp(){
 var ids=['m2set','m2nt','m2fav','m2lang','m2sheet','m2pedit'];
 for(var i=0;i<ids.length;i++){var e=document.getElementById(ids[i]);if(e&&e.classList.contains('show'))return true}
 var sh=document.getElementById('h4sheet');if(sh&&sh.classList.contains('on'))return true;
 var ov=['map','em','ph','hs','cu','pr','fd','hg','dr','at','tp','pl'];
 for(var j=0;j<ov.length;j++){var o=document.getElementById(ov[j]);if(o&&!o.hidden)return true}
 return false;
}
var n=0;
var iv=setInterval(function(){
 var mn=document.getElementById('m2nav');
 if(mn){clearInterval(iv);
  mn.addEventListener('click',function(ev){
   var b=ev.target&&ev.target.closest?ev.target.closest('button[data-k="home"]'):null;
   if(b&&chatUp())showHome();
  },true);
 } else if(++n>60){clearInterval(iv)}
},500);
window.addEventListener('popstate',function(){
 if(!chatUp()||overlayUp())return;
 showHome();
 try{history.pushState({m2:1},'')}catch(e){}
},true);
})();}catch(e){}

/* m2fixhl: keep the bottom bar highlight on Home after back returns to home */
try{(function(){
function fix(){var h=document.getElementById('home4'),mn=document.getElementById('m2nav');if(!h||!mn)return;
 if(h.classList.contains('off'))return;
 var ids=['m2set','m2nt','m2fav','m2lang','m2sheet','m2pedit'];for(var i=0;i<ids.length;i++){var e=document.getElementById(ids[i]);if(e&&e.classList.contains('show'))return}
 var ov=['map','em','ph','hs','cu','pr','fd','hg','dr','at','tp','pl'];for(var j=0;j<ov.length;j++){var o=document.getElementById(ov[j]);if(o&&!o.hidden)return}
 mn.dataset.cur='home';var bs=mn.querySelectorAll('button');for(var k=0;k<bs.length;k++)bs[k].classList.toggle('on',bs[k].dataset.k==='home')}
window.addEventListener('popstate',function(){setTimeout(fix,120);setTimeout(fix,500)});
})();}catch(e){}

try{(function(){var s=document.createElement('style');s.id='m2fix1';
s.textContent='.hgi,#hgbody input{color:#14213d!important;-webkit-text-fill-color:#14213d!important;caret-color:#14213d}'+
'html:not(.m2d) .gp .gpbody,html:not(.m2d) .gp .gpc{color:#14213d}';
document.head.appendChild(s)})();}catch(e){}

try{(function(){var s=document.createElement('style');s.id='m2fix2';
s.textContent='html:not(.m2d) .gpc .wr,html:not(.m2d) .gp .gpn{color:#14213d}';
document.head.appendChild(s)})();}catch(e){}

/* m2backexit v2: inner screens never exit. One back from any inner screen lands on home (and a second back there stays on home). Exit only from home: first back = toast, second within 2.2s = exit. */
try{(function(){
if(window.__m2bx2)return;window.__m2bx2=1;
var IDS=['map','em','ph','hs','cu','pr','fd','hg','dr','at','tp','pl','guide','sf','gf','tv','hxp','vs','gpsim','gptip','gpfun','gv','ap','rf','qz','qzal','qzrv','it','fp','td','hi','hist'];
var M2=['m2set','m2nt','m2fav','m2lang','m2sheet','m2pedit'];
var KEEP='#home4,#m2nav,#m2set,#m2nt,#m2fav,#m2lang,#m2sheet,#m2pedit,#m2entry';
function bigPage(e){
 if(e.closest(KEEP))return false;
 var cs=getComputedStyle(e);
 if(cs.display==='none'||cs.visibility==='hidden')return false;
 if(cs.position!=='fixed'&&cs.position!=='absolute')return false;
 var r=e.getBoundingClientRect();
 return r.width>=innerWidth*0.8&&r.height>=innerHeight*0.55}
function pages(){var all=document.body.querySelectorAll('[id]'),o=[];for(var i=0;i<all.length;i++){if(bigPage(all[i]))o.push(all[i])}return o}
function isHome(){
 var h=document.getElementById('home4');if(!h||h.classList.contains('off'))return false;
 if(document.body.classList.contains('drawer'))return false;
 var sh=document.getElementById('h4sheet');if(sh&&sh.classList.contains('on'))return false;
 for(var i=0;i<M2.length;i++){var e=document.getElementById(M2[i]);if(e&&e.classList.contains('show'))return false}
 for(var j=0;j<IDS.length;j++){var o=document.getElementById(IDS[j]);if(o&&!o.hidden&&getComputedStyle(o).display!=='none'&&o.getBoundingClientRect().width>innerWidth*0.5)return false}
 return pages().length===0}
function forceClose(){
 try{document.body.classList.remove('drawer')}catch(e){}
 try{var sh=document.getElementById('h4sheet');if(sh)sh.classList.remove('on')}catch(e){}
 try{for(var i=0;i<M2.length;i++){var m=document.getElementById(M2[i]);if(m)m.classList.remove('show')}}catch(e){}
 try{var ps=pages();for(var k=0;k<ps.length;k++){var bs=ps[k].querySelectorAll('button');for(var b=0;b<bs.length;b++){var t=(bs[b].textContent||'').trim(),al=bs[b].getAttribute('aria-label')||'';if(t==='✕'||t==='×'||t==='X'||t==='إغلاق'||t==='Close'||/close/i.test(al)){bs[b].click();break}}}}catch(e){}
 try{for(var j=0;j<IDS.length;j++){var o=document.getElementById(IDS[j]);if(o&&!o.closest(KEEP)&&!o.hidden&&getComputedStyle(o).display!=='none'&&o.getBoundingClientRect().width>innerWidth*0.5&&o.hasAttribute('hidden')===false&&o.tagName!=='BUTTON'){o.hidden=true}}}catch(e){}
 try{var hb=document.querySelector('#m2nav button[data-k="home"]');if(hb&&!isHome())hb.click()}catch(e){}}
var prog=0,armed=0,exiting=0;
var ob=history.back;history.back=function(){prog=Date.now();return ob.apply(this,arguments)};
var og=history.go;history.go=function(){prog=Date.now();return og.apply(this,arguments)};
var lastHome=false;setInterval(function(){try{lastHome=isHome();if(!lastHome)armed=0}catch(e){}},100);
function ar(){try{return L==='ar'}catch(e){return true}}
function toast(){var t=document.getElementById('m2toast');
 if(!t){t=document.createElement('div');t.id='m2toast';document.body.appendChild(t)}
 t.textContent=ar()?'اضغط رجوع تاني للخروج':'Press back again to exit';
 t.classList.add('on');clearTimeout(t.__bx);t.__bx=setTimeout(function(){t.classList.remove('on')},2000)}
function leave(){exiting++;prog=Date.now();try{ob.call(history)}catch(e){}}
function sentinel(){try{history.pushState({m2:1},'')}catch(e){}}
function soft(){sentinel();needG=1}
/* Browsers skip history entries a page adds without a real tap, and touchstart/pointerdown do not count as a tap. Add backed-up entries only on events that carry user activation. */
var needG=1,gn=0;
function act(){try{return navigator.userActivation?navigator.userActivation.hasBeenActive:true}catch(e){return true}}
function gest(){if(!needG||!act())return;needG=0;gn++;sentinel()}
['pointerup','touchend','click','keydown'].forEach(function(n){document.addEventListener(n,gest,true)});
window.addEventListener('popstate',function(ev){
 if(exiting){ev.stopImmediatePropagation();prog=Date.now();if(exiting<200&&history.state!==null)leave();else{exiting=0;try{ob.call(history)}catch(e){}}return}
 var now=Date.now();
 if(now-prog<700)return;
 var home=lastHome;/* state before this press: other back handlers already ran and may have closed the screen */
 if(!home){
  armed=0;
  setTimeout(function(){
   try{if(history.state===null)soft();else needG=1}catch(e){}
   try{if(!isHome()){forceClose();setTimeout(function(){try{if(!isHome())forceClose()}catch(e){}},200)}}catch(e){}
  },90);
  return}
 ev.stopImmediatePropagation();
 if(armed&&now-armed<2200){armed=0;if(history.state!==null)leave();else{prog=Date.now();try{ob.call(history)}catch(e){}}return}
 armed=now;soft();toast()
},true);
})();}catch(e){}

try{(function(){var s=document.createElement('style');s.id='m2fix3';
s.textContent='html:not(.m2d) [id$="body"]:not(#m2body),html:not(.m2d) .gpbody{color:#14213d}'+
'html:not(.m2d) [id$="body"] input::placeholder,html:not(.m2d) [id$="body"] textarea::placeholder{color:#5a6377;opacity:1}';
document.head.appendChild(s)})();}catch(e){}

try{(function(){var s=document.createElement('style');s.id='m2fix4';
s.textContent='html:not(.m2d) #apbody a,html:not(.m2d) #rfbody a{color:#1d4f91}';
document.head.appendChild(s)})();}catch(e){}

try{(function(){var s=document.createElement('style');s.id='m2fix5';
s.textContent='html.m2d .gpc .wr,html.m2d .gp .gpn{color:#f4ead0!important}';
document.head.appendChild(s)})();}catch(e){}

try{(function(){var s=document.createElement('style');s.id='m2fix6';
s.textContent=[
/* light surfaces: dark text, both themes */
'.fu{color:#14213d!important}',
'#foot{color:#3b4360!important}',
'html:not(.m2d) .src,html.m2d #home4 .src{color:#5a5340!important}',
'html:not(.m2d) #qzalb p{color:#14213d!important}',
'html:not(.m2d) .phlg,html:not(.m2d) .phe{color:#5c5646!important}',
/* dark mode: cream rows in the emergency sheet keep a cream card, so label and number need dark colours */
'html.m2d #h4sheet .h4row{color:#14213d!important}',
'html.m2d #h4sheet .h4row .v{color:#8a5a00!important}',
/* dark mode: dim colours on navy */
'html.m2d #em .num b{color:#ff9a90!important}',
'html.m2d .vsn,html.m2d .gvn,html.m2d .bdg.mid{color:#f0c36a!important}',
'html.m2d .cd{color:#6fe0a8!important}'
].join('');
document.head.appendChild(s)})();}catch(e){}

/* m2entry: one calm "ابدأ" screen per open. The tap gives the page the user activation that the back button needs. */
try{(function(){
if(window.__m2entry)return;window.__m2entry=1;
try{if(!document.documentElement.classList.contains('ns'))return}catch(e){return}
try{if(sessionStorage.getItem('m2entry')==='1')return}catch(e){}
var en=false;try{en=localStorage.getItem('lang')==='en'}catch(e){}
var css=document.createElement('style');css.id='m2entrycss';
css.textContent='#m2entry{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:radial-gradient(120% 80% at 50% 0%,#1d2c4d 0%,#14213d 55%,#0e182d 100%);color:#f4ead0;opacity:0;transition:opacity .45s ease;font-family:inherit}'
+'#m2entry.on{opacity:1}#m2entry.out{opacity:0;pointer-events:none}'
+'#m2entry .m2el{position:absolute;top:calc(env(safe-area-inset-top,0px) + 16px);inset-inline-end:16px;border:1px solid rgba(217,178,100,.55);background:transparent;color:#f4ead0;border-radius:999px;padding:8px 16px;font:600 14px inherit;font-family:inherit;cursor:pointer}'
+'#m2entry img{width:116px;height:116px;border-radius:28px;box-shadow:0 0 0 2px rgba(217,178,100,.55),0 18px 50px rgba(0,0,0,.35)}'
+'#m2entry h1{margin:0;font-size:30px;font-weight:800;color:#e6c88a;letter-spacing:.2px}'
+'#m2entry .m2eb{position:static!important;align-self:center!important;margin:10px 0 0!important;width:220px;max-width:80vw;padding:16px 32px;border:0;border-radius:999px;background:linear-gradient(180deg,#e2c27a,#c9a24a);color:#14213d;font:800 20px inherit;font-family:inherit;box-shadow:0 10px 28px rgba(0,0,0,.35);cursor:pointer}'
+'#m2entry .m2eb:active{transform:scale(.98)}'
+'@media (prefers-reduced-motion:reduce){#m2entry{transition:none}}';
document.head.appendChild(css);
var d=document.createElement('div');d.id='m2entry';d.setAttribute('role','dialog');d.dir=en?'ltr':'rtl';
d.innerHTML='<button type="button" class="m2el"></button><img alt="" src="icon-192.png"><h1></h1><button type="button" class="m2eb"></button>';
d.querySelector('h1').textContent=en?'My Egyptian Friend':'صاحبي المصري';
d.querySelector('.m2eb').textContent=en?'Start':'ابدأ';
d.querySelector('.m2el').textContent=en?'العربية':'English';
d.querySelector('.m2el').onclick=function(){try{localStorage.setItem('lang',en?'ar':'en')}catch(e){}try{location.reload()}catch(e){}};
d.querySelector('.m2eb').onclick=function(){try{sessionStorage.setItem('m2entry','1')}catch(e){}d.classList.remove('on');d.classList.add('out');setTimeout(function(){try{d.remove()}catch(e){}},500)};
function mount(){if(!document.body)return setTimeout(mount,30);document.body.appendChild(d);requestAnimationFrame(function(){d.classList.add('on')})}
mount();
})();}catch(e){}

/* m2game: Pharaonic Treasure, phase 1 (home + stage 1). Lives under التسلية والألعاب. */
try{(function(){
if(window.__m2game)return;window.__m2game=1;
var KEY='m2g1';
function lg(){try{var s=localStorage.getItem('m2glang');if(s)return s;return localStorage.getItem('lang')==='en'?'en':'ar'}catch(e){return 'ar'}}
function ld(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&typeof o.pts==='number')return o}catch(e){}return {pts:0,q:0,miss:0,badges:[],started:0}}
function sv(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
var QS=[
{q:['مين الملك اللي بنى الهرم الأكبر في الجيزة؟','Which king built the Great Pyramid at Giza?'],o:[['خوفو','Khufu'],['رمسيس الثاني','Ramses II'],['توت عنخ آمون','Tutankhamun']],a:0,
 e:['الهرم الأكبر بناه الملك خوفو من الأسرة الرابعة من حوالي 4500 سنة. رمسيس الثاني وتوت عنخ آمون جم بعده بقرون كتير.','The Great Pyramid was built for King Khufu of the Fourth Dynasty, about 4,500 years ago. Ramses II and Tutankhamun came many centuries later.']},
{q:['أبو الهول في الجيزة بيتنسب وجهه لأنهي ملك؟','Whose face is the Great Sphinx of Giza usually linked to?'],o:[['خفرع','Khafre'],['رمسيس الثاني','Ramses II'],['كليوباترا','Cleopatra']],a:0,
 e:['أبو الهول واقف جنب هرم الملك خفرع، والأغلب إن وشه بيمثله. كليوباترا عاشت بعده بحوالي ألفين سنة.','The Sphinx stands beside the pyramid of Khafre, and most scholars link its face to him. Cleopatra lived about two thousand years later.']},
{q:['إيه اسم كتابة المصريين القدماء بالرموز والصور؟','What is the picture-symbol writing of ancient Egypt called?'],o:[['الهيروغليفية','Hieroglyphs'],['المسمارية','Cuneiform'],['اللاتينية','Latin']],a:0,
 e:['الهيروغليفية هي كتابة مصر القديمة. المسمارية كانت كتابة بلاد الرافدين، واللاتينية جت بعد كده بكتير.','Hieroglyphs are the writing of ancient Egypt. Cuneiform belongs to Mesopotamia, and Latin came much later.']},
{q:['أي نهر قامت على ضفافه الحضارة المصرية القديمة؟','Which river was the heart of ancient Egyptian civilization?'],o:[['نهر النيل','The Nile'],['نهر الفرات','The Euphrates'],['نهر الأمازون','The Amazon']],a:0,
 e:['النيل كان شريان الحياة: فيضانه كل سنة بيسيب أرض خصبة للزراعة. الفرات في العراق والأمازون في أمريكا الجنوبية.','The Nile was the lifeline: its yearly flood left fertile land for farming. The Euphrates is in Iraq and the Amazon in South America.']},
{q:['مين الملك الصغير اللي اتكشفت مقبرته كاملة سنة 1922؟','Which boy king had his nearly intact tomb found in 1922?'],o:[['توت عنخ آمون','Tutankhamun'],['خوفو','Khufu'],['أخناتون','Akhenaten']],a:0,
 e:['هاوارد كارتر اكتشف مقبرة توت عنخ آمون في وادي الملوك سنة 1922، وكانت شبه سليمة بكنوزها.','Howard Carter found the tomb of Tutankhamun in the Valley of the Kings in 1922, with its treasures almost intact.']},
{q:['أي حجر ساعد العلماء على فك رموز الهيروغليفية؟','Which stone helped scholars decipher hieroglyphs?'],o:[['حجر رشيد','The Rosetta Stone'],['الحجر الأسود','The Black Stone'],['حجر الصوان','Flint stone']],a:0,
 e:['حجر رشيد اتلاقى سنة 1799 ومكتوب عليه نص واحد بتلات خطوط، وشامبليون فك الرموز بيه سنة 1822.','The Rosetta Stone was found in 1799 and carries one text in three scripts. Champollion used it to decipher hieroglyphs in 1822.']}
];
var BG=[
['pyr','مستكشف الأهرامات','Pyramid Explorer','خلّص لغز أبو الهول','Finish the Sphinx riddle'],
['sec','حارس الأسرار','Keeper of Secrets','خلّص المرحلة من غير غلطة','Finish a stage with no mistakes'],
['dis','مكتشف الحضارة','Civilization Discoverer','خلّص أسرار المقبرة','Finish the tomb secrets'],
['trs','حارس الكنوز','Treasure Keeper','خلّص كنوز توت عنخ آمون','Finish the Tutankhamun treasures'],
['kng','ملك الألغاز الفرعونية','King of Pharaonic Riddles','اجمع 100 نقطة','Collect 100 points']
];
var T={
 ttl:['سر الكنز الفرعوني','Pharaonic Treasure'],
 tag:['اكتشف أسرار مصر... وعيش مغامرة عبر آلاف السنين','Discover the secrets of Egypt... and live an adventure across thousands of years'],
 go:['ابدأ المغامرة','Start the adventure'],res:['استكمال اللعب','Continue'],gd:['دليل اللعبة','How to play'],rw:['الجوائز والمكافآت','Rewards'],
 st1:['المرحلة الأولى: لغز أبو الهول','Stage 1: The Sphinx riddle'],
 pts:['نقطة','pts'],ok:['برافو! إجابة صحيحة','Well done! Correct answer'],no:['مش دي، بس اتعلمنا حاجة جديدة','Not this one, but now you know more'],
 again:['جرب تاني','Try again'],next:['السؤال الجاي','Next question'],menu:['القائمة','Menu'],
 done:['خلصت المرحلة الأولى!','Stage 1 complete!'],bonus:['مكافأة المرحلة','Stage bonus'],tot:['مجموع نقاطك','Your points'],
 again2:['العب المرحلة من الأول','Play the stage again'],
 gtxt:[['كل سؤال ليه تلات اختيارات، اختار الإجابة الصح.','Every question has three choices. Pick the right one.'],['إجابة صح من أول مرة: 10 نقط. بعد محاولة تانية: 5 نقط.','Right on the first try: 10 points. After a retry: 5 points.'],['لو غلطت هتشوف معلومة تاريخية بسيطة وتجرب تاني.','If you miss, you get a short historical fact and a retry.'],['تقدمك بيتحفظ، تقدر ترجع تكمل في أي وقت.','Your progress is saved, so you can continue any time.'],['المراحل الجاية هتتفتح بالنقط.','More stages will unlock with your points.']],
 q:['سؤال','Question'],of:['من','of'],locked:['لسه مقفول','Locked'],got:['اتفتح','Unlocked']
};

T.stg=['المراحل','Stages'];T.start=['ابدأ','Start'];T.cont=['كمّل','Continue'];T.replay=['العب تاني','Play again'];T.soon=['قريباً','Soon'];
T.lk2=['خلّص المرحلة الأولى الأول','Finish stage 1 first'];T.s2=['المرحلة الثانية: أسرار المقبرة','Stage 2: Secrets of the tomb'];
T.s3=['المرحلة الثالثة: كنوز توت عنخ آمون','Stage 3: Treasures of Tutankhamun'];T.s4=['المرحلة الرابعة: الذاكرة الفرعونية','Stage 4: Pharaonic memory'];T.s5=['المرحلة الخامسة: الكنز الأخير','Stage 5: The final treasure'];
T.d1=['اكتشف الرموز','Discover the symbols'];T.d2=['دوس على كل رمز عشان تعرف معناه','Tap each symbol to learn its meaning'];T.seen=['اكتشفت','Found'];
T.m1=['إيه معنى الرمز ده؟','What does this symbol mean?'];T.mok=['تمام! معنى صح','Yes! Right meaning'];T.mno=['مش ده، الرمز ده معناه','Not this one. This symbol means'];
T.r1=['افتح الباب','Open the door'];T.r2=['رتب الرموز بالترتيب الصح','Put the symbols in the right order'];
T.rh=['الحياة الأول، بعدها نور النهار، وبعدها اللي بيسقي الأرض','First life, then the light of day, then what waters the land'];
T.rno=['الباب لسه مقفول، رتبهم تاني','The door is still shut. Try another order'];T.rok=['الباب اتفتح! برافو','The door is open! Well done'];
T.f2=['خلصت المرحلة التانية!','Stage 2 complete!'];T.bn=['مكافأة','Bonus'];
var SYM=[
{n:['الحياة','Life'],d:['مفتاح الحياة (عنخ)، رمز الحياة الأبدية عند المصريين القدماء.','The ankh, symbol of eternal life for the ancient Egyptians.'],p:'<ellipse cx="32" cy="18" rx="9" ry="12"/><path d="M32 30V58M18 38H46"/>'},
{n:['الشمس','The Sun'],d:['قرص الشمس، رمز الإله رع إله الشمس.','The sun disc, symbol of Ra, the sun god.'],p:'<circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="4" fill="currentColor"/>'},
{n:['الميّه','Water'],d:['خطوط متموجة بتدل على الميّه، زي مية النيل.','Wavy lines that stand for water, like the Nile.'],p:'<path d="M10 22l8-6 8 6 8-6 8 6 8-6M10 34l8-6 8 6 8-6 8 6 8-6M10 46l8-6 8 6 8-6 8 6 8-6"/>'},
{n:['الحماية','Protection'],d:['عين حورس، رمز الحماية والصحة.','The Eye of Horus, symbol of protection and good health.'],p:'<path d="M8 30Q32 10 56 30Q32 46 8 30Z"/><circle cx="32" cy="30" r="6" fill="currentColor"/><path d="M32 42V52Q30 58 24 58M20 38Q14 44 10 48"/>'},
{n:['التجدد','Renewal'],d:['الجعران، رمز التجدد وبداية جديدة.','The scarab beetle, symbol of renewal and new beginnings.'],p:'<ellipse cx="32" cy="36" rx="14" ry="17"/><circle cx="32" cy="16" r="6"/><path d="M32 19V53M18 28L8 22M18 38H6M18 48L8 54M46 28L56 22M46 38H58M46 48L56 54"/>'}
];
var MORD=[3,0,4,1,2],DOOR=[0,1,2];
function svg(i,sz){return '<svg viewBox="0 0 64 64" width="'+sz+'" height="'+sz+'" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+SYM[i].p+'</svg>'}
function s2(){if(!S.s2)S.s2={st:'d',seen:[],mq:0,miss:0,doorOk:0};return S.s2}
var cur2=-1,doorSeq=[],doorBad=0;
function mopts(k){var a=[k,(k+1)%5,(k+3)%5],r=k%3,o=a.slice(r).concat(a.slice(0,r));return o}

T.s3n=['كنوز توت عنخ آمون','Treasures of Tutankhamun'];T.lk3=['خلّص المرحلة التانية الأول','Finish stage 2 first'];
T.a1=['إيه اسم القطعة دي؟','What is this piece called?'];T.aok=['تمام! اسم صح','Yes! Right name'];T.ano=['مش ده، دي','Not this one. This is'];
T.b1=['ركّب القناع الذهبي','Assemble the golden mask'];T.b2=['رتّب القطع من فوق لتحت: غطاء الراس، بعدها الوش، بعدها الياقة','Order the pieces from top to bottom: headdress, face, collar'];
T.bno=['مش دي دلوقتي، جرب قطعة تانية','Not that piece yet. Try another one'];T.bok=['القناع اتركّب! برافو','The mask is assembled! Well done'];
T.c1=['أسئلة عن الكنوز','Questions about the treasures'];T.f3=['خلصت المرحلة التالتة!','Stage 3 complete!'];
var ART=[
{n:['القناع الذهبي','The golden mask'],d:['القناع الذهبي كان على وش مومياء توت عنخ آمون، وهو من الذهب ومرصّع بأحجار ملونة.','The golden mask covered the face of Tutankhamun\'s mummy. It is gold inlaid with coloured stones.'],p:'<path d="M16 30Q16 8 32 8Q48 8 48 30L54 54L42 46V28Q42 18 32 18Q22 18 22 28V46L10 54Z"/><ellipse cx="32" cy="30" rx="10" ry="13"/><path d="M27 27h3M34 27h3M32 29v6M29 38q3 2 6 0"/><path d="M14 58Q32 42 50 58M21 58Q32 49 43 58"/>'},
{n:['العرش الذهبي','The golden throne'],d:['العرش الذهبي متزين بصورة الملك وزوجته على ضهر الكرسي.','The golden throne shows the king and his wife on its backrest.'],p:'<path d="M20 8H44V34H20Z"/><path d="M14 34H50V42H14Z"/><path d="M18 42V58M46 42V58M14 24H20M44 24H50V34"/>'},
{n:['الأواني الكانوبية','Canopic jars'],d:['الأواني الكانوبية كانت بتحفظ أعضاء الجسم بعد التحنيط.','Canopic jars kept the body\'s organs after mummification.'],p:'<path d="M22 26H42V50Q42 58 32 58Q22 58 22 50Z"/><path d="M24 26Q24 8 32 8Q40 8 40 26"/><path d="M24 36H40"/>'},
{n:['الصولجان والمذراة','The crook and flail'],d:['الصولجان والمذراة رمز سلطة الملك.','The crook and flail are symbols of the king\'s power.'],p:'<path d="M14 58V18Q14 8 22 8Q28 8 28 14"/><path d="M50 58V20M50 20L42 30M50 20V30M50 20L58 30"/>'}
];
var MASK=['<path d="M16 30Q16 8 32 8Q48 8 48 30L54 54L42 46V28Q42 18 32 18Q22 18 22 28V46L10 54Z"/>','<ellipse cx="32" cy="30" rx="10" ry="13"/><path d="M27 27h3M34 27h3M32 29v6M29 38q3 2 6 0"/>','<path d="M14 58Q32 42 50 58M21 58Q32 49 43 58"/>'];
var AORD=[2,0,3,1],BPOOL=[2,0,1];
var CQ=[
{q:['بدأ توت عنخ آمون حكمه وهو عنده كام سنة تقريباً؟','About how old was Tutankhamun when he became king?'],o:[['25 سنة','25'],['9 سنين','9'],['40 سنة','40']],a:1,e:['اتولى الحكم وهو حوالي 9 سنين، وحكم حوالي 10 سنين.','He became king at about 9 years old and ruled for about 10 years.']},
{q:['مين اللي اكتشف مقبرة توت عنخ آمون سنة 1922؟','Who discovered Tutankhamun\'s tomb in 1922?'],o:[['هاوارد كارتر','Howard Carter'],['شامبليون','Champollion'],['نابليون','Napoleon']],a:0,e:['الأثري هاوارد كارتر لقاها في وادي الملوك.','The archaeologist Howard Carter found it in the Valley of the Kings.']},
{q:['القناع الذهبي معمول من إيه؟','What is the golden mask made of?'],o:[['النحاس','Copper'],['الفضة','Silver'],['الذهب والأحجار الملونة','Gold and coloured stones']],a:2,e:['القناع من الذهب ومرصّع بأحجار زي اللازورد.','The mask is gold inlaid with stones such as lapis lazuli.']}
];
function asvg(i,sz){return '<svg viewBox="0 0 64 64" width="'+sz+'" height="'+sz+'" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ART[i].p+'</svg>'}
function msvg(n,sz,only){var b='';for(var i=0;i<3;i++){if(only!==undefined){if(i===only)b+=MASK[i]}else if(i<n)b+=MASK[i];else b+='<g opacity=".25" stroke-dasharray="3 4">'+MASK[i]+'</g>'}return '<svg viewBox="0 0 64 64" width="'+sz+'" height="'+sz+'" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+b+'</svg>'}
function s3(){if(!S.s3)S.s3={st:'a',aq:0,cq:0,miss:0,bn:0,bok:0};return S.s3}
var bBad=0;
function aopts(k){var a=[k,(k+1)%4,(k+2)%4],r=k%3;return a.slice(r).concat(a.slice(0,r))}
function s3prog(n){return '<div class="m2gst">'+esc(t('s3'))+'</div><div class="m2gpr"><i style="width:'+n+'%"></i></div>'+chip()}
function s3a(){var L=lg()==='en'?1:0,z=s3();if(z.aq>=4)return s3b();var k=AORD[z.aq],o=aopts(k);
 var h=top(true)+'<div class="m2gc">'+s3prog(z.aq/4*33)+'<div class="m2gq">'+esc(t('q'))+' '+(z.aq+1)+' '+esc(t('of'))+' 4</div><div class="m2gbigs">'+asvg(k,96)+'</div><h2>'+esc(t('a1'))+'</h2><div class="m2go">';
 o.forEach(function(s,i){var c='m2gop';if(sel===i)c+=(s===k?' ok':' bad');else if(wrongMark[i])c+=' bad dim';else if(sel>=0&&o[sel]===k&&s!==k)c+=' dim';h+='<button type="button" class="'+c+'" data-a="apick" data-i="'+i+'">'+esc(ART[s].n[L])+'</button>'});
 h+='</div>';
 if(sel>=0){if(o[sel]===k)h+='<div class="m2gfb ok"><b>'+esc(t('aok'))+'</b><span>'+esc(ART[k].d[L])+'</span></div>'+btn('pri',t('next'),'anext');
  else h+='<div class="m2gfb"><b>'+esc(t('ano'))+' '+esc(ART[k].n[L])+'</b><span>'+esc(ART[k].d[L])+'</span></div>'+btn('pri',t('again'),'retry')}
 return h+'</div>'}
function s3b(){var z=s3(),n=z.bok?3:z.bn;
 var h=top(true)+'<div class="m2gc">'+s3prog(33+(z.bok?33:0))+'<h2>'+esc(t('b1'))+'</h2><div class="m2gq">'+esc(t('b2'))+'</div><div class="m2gbigs">'+msvg(n,120)+'</div>';
 if(!z.bok){h+='<div class="m2gsy">';BPOOL.forEach(function(p){var used=p<z.bn;h+='<button type="button" class="m2gsb'+(used?' on':'')+'" data-a="bpick" data-i="'+p+'">'+msvg(0,40,p)+'</button>'});h+='</div>';if(bBad)h+='<div class="m2gfb"><b>'+esc(t('bno'))+'</b></div>'}
 else h+='<div class="m2gfb ok"><b>'+esc(t('bok'))+'</b></div>'+btn('pri',t('cont'),'s3c');
 return h+'</div>'}
function s3c(){var L=lg()==='en'?1:0,z=s3();if(z.cq>=3)return s3fin();var q=CQ[z.cq];
 var h=top(true)+'<div class="m2gc">'+s3prog(66+z.cq/3*34)+'<div class="m2gq">'+esc(t('c1'))+' '+(z.cq+1)+' '+esc(t('of'))+' 3</div><h2>'+esc(q.q[L])+'</h2><div class="m2go">';
 q.o.forEach(function(o,i){var c='m2gop';if(sel===i)c+=(i===q.a?' ok':' bad');else if(wrongMark[i])c+=' bad dim';else if(sel===q.a&&i!==q.a)c+=' dim';h+='<button type="button" class="'+c+'" data-a="cpick" data-i="'+i+'">'+esc(o[L])+'</button>'});
 h+='</div>';
 if(sel>=0){if(sel===q.a)h+='<div class="m2gfb ok"><b>'+esc(t('ok'))+'</b><span>'+esc(q.e[L])+'</span></div>'+btn('pri',t('next'),'cnext');
  else h+='<div class="m2gfb"><b>'+esc(t('no'))+'</b><span>'+esc(q.e[L])+'</span></div>'+btn('pri',t('again'),'retry')}
 return h+'</div>'}
function s3fin(){return top(true)+'<div class="m2gc m2gh"><div class="m2gey">✦</div><h1>'+esc(t('f3'))+'</h1><div class="m2gbig">'+S.pts+'</div><p class="m2gtag">'+esc(t('tot'))+'</p>'+btn('pri',t('stg'),'stages')+btn('sec',t('rw'),'rewards')+'</div>'}
function t(k){var v=T[k];return v[lg()==='en'?1:0]}
var S=ld(),root,view='home',sel=-1,wrongMark={};
var SV=function(){return '';var _old='<svg class="m2gsc" viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="m2gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b264" stop-opacity=".30"/><stop offset="1" stop-color="#d9b264" stop-opacity=".05"/></linearGradient></defs><circle cx="305" cy="48" r="20" fill="#e6c88a" opacity=".28"/><polygon points="40,185 120,70 200,185" fill="url(#m2gs)"/><polygon points="130,185 225,48 320,185" fill="url(#m2gs)"/><polygon points="270,185 325,105 380,185" fill="url(#m2gs)"/><path d="M0 185 Q100 168 200 182 T400 178 V220 H0Z" fill="#e8d9b5" opacity=".14"/><g fill="#0b1630" opacity=".85"><path d="M28 188 V180 Q28 176 34 176 H58 V150 Q58 134 70 132 Q84 132 86 148 V168 H146 Q156 170 156 188Z"/><path d="M84 140 L100 170 H84Z"/></g></svg>'};
function esc(s){return String(s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function btn(c,txt,act){return '<button type="button" class="m2gb '+c+'" data-a="'+act+'">'+esc(txt)+'</button>'}
function top(back){return '<div class="m2gt"><button type="button" class="m2gx" aria-label="Close">✕</button>'+(back?'<button type="button" class="m2gk" data-a="home">'+esc(t('menu'))+'</button>':'<span></span>')+'<button type="button" class="m2gl" data-a="lang">'+(lg()==='en'?'العربية':'English')+'</button></div>'}
function chip(){return '<div class="m2gp">'+S.pts+' '+esc(t('pts'))+'</div>'}
function home(){
 var has=S.started;
 return top(false)+SV()+'<div class="m2gc m2gh"><h1>'+esc(t('ttl'))+'</h1><p class="m2gtag">'+esc(t('tag'))+'</p>'+
 btn('pri',t('go'),'stages')+btn(has?'sec':'sec dis',t('res'),has?'resume':'none')+btn('sec',t('gd'),'guide')+btn('sec',t('rw'),'rewards')+'</div>'}
function quiz(){
 var q=QS[S.q];if(!q)return fin();var L=lg()==='en'?1:0;
 var h=top(true)+'<div class="m2gc"><div class="m2gst">'+esc(t('st1'))+'</div><div class="m2gpr"><i style="width:'+(S.q/QS.length*100)+'%"></i></div>'+chip()+
 '<div class="m2gq">'+esc(t('q'))+' '+(S.q+1)+' '+esc(t('of'))+' '+QS.length+'</div><h2>'+esc(q.q[L])+'</h2><div class="m2go">';
 q.o.forEach(function(o,i){var c='m2gop';if(sel===i)c+=(i===q.a?' ok':' bad');else if(wrongMark[i])c+=' bad dim';else if(sel===q.a&&i!==q.a)c+=' dim';h+='<button type="button" class="'+c+'" data-a="pick" data-i="'+i+'">'+esc(o[L])+'</button>'});
 h+='</div>';
 if(sel>=0){if(sel===q.a)h+='<div class="m2gfb ok"><b>'+esc(t('ok'))+'</b><span>'+esc(q.e[L])+'</span></div>'+btn('pri',S.q+1>=QS.length?t('done'):t('next'),'next');
  else h+='<div class="m2gfb"><b>'+esc(t('no'))+'</b><span>'+esc(q.e[L])+'</span></div>'+btn('pri',t('again'),'retry')}
 return h+'</div>'}
function fin(){
 return top(true)+'<div class="m2gc m2gh"><div class="m2gey">✦</div><h1>'+esc(t('done'))+'</h1><div class="m2gbig">'+S.pts+'</div><p class="m2gtag">'+esc(t('tot'))+'</p>'+btn('pri',t('stg'),'stages')+btn('sec',t('rw'),'rewards')+btn('sec',t('again2'),'new')+'</div>'}

function stages(){
 var d1=S.done,h=top(true)+'<div class="m2gc"><h2>'+esc(t('stg'))+'</h2>'+chip()+'<div class="m2gbd">';
 function row(ttl,state,b){return '<div class="m2gbi on"><div class="m2gmd">'+state+'</div><div><b>'+esc(ttl)+'</b></div>'+(b||'')+'</div>'}
 var b1=S.started&&!S.done?btn('pri sm',t('cont'),'resume1'):btn('pri sm',d1?t('replay'):t('start'),'new');
 h+=row(t('st1'),d1?'✦':'○',b1);
 if(d1){var s=S.s2;var b2=btn('pri sm',S.done2?t('replay'):(s&&(s.seen.length||s.mq||s.st!=='d')?t('cont'):t('start')),S.done2?'s2new':'s2go');h+=row(t('s2'),S.done2?'✦':'○',b2)}
 else h+='<div class="m2gbi"><div class="m2gmd">○</div><div><b>'+esc(t('s2'))+'</b><span>'+esc(t('lk2'))+'</span></div></div>';
 if(S.done2){var z3=S.s3;h+=row(t('s3'),S.done3?'✦':'○',btn('pri sm',S.done3?t('replay'):(z3&&(z3.aq||z3.bn||z3.bok||z3.cq)?t('cont'):t('start')),S.done3?'s3new':'s3go'))}
 else h+='<div class="m2gbi"><div class="m2gmd">○</div><div><b>'+esc(t('s3'))+'</b><span>'+esc(t('lk3'))+'</span></div></div>';
 ['s4','s5'].forEach(function(k){h+='<div class="m2gbi"><div class="m2gmd">○</div><div><b>'+esc(t(k))+'</b></div><em>'+esc(t('soon'))+'</em></div>'});
 return h+'</div></div>'}
function s2prog(n){return '<div class="m2gst">'+esc(t('s2'))+'</div><div class="m2gpr"><i style="width:'+n+'%"></i></div>'+chip()}
function s2d(){var L=lg()==='en'?1:0,z=s2(),h=top(true)+'<div class="m2gc">'+s2prog(z.seen.length/5*33)+'<h2>'+esc(t('d1'))+'</h2><div class="m2gq">'+esc(t('d2'))+' ('+esc(t('seen'))+' '+z.seen.length+'/5)</div><div class="m2gsy">';
 for(var i=0;i<5;i++){h+='<button type="button" class="m2gsb'+(z.seen.indexOf(i)>=0?' on':'')+(cur2===i?' cur':'')+'" data-a="sym" data-i="'+i+'">'+svg(i,40)+'</button>'}
 h+='</div>';
 if(cur2>=0)h+='<div class="m2gfb ok"><b>'+esc(SYM[cur2].n[L])+'</b><span>'+esc(SYM[cur2].d[L])+'</span></div>';
 if(z.seen.length>=5)h+=btn('pri',t('cont'),'s2m');
 return h+'</div>'}
function s2m(){var L=lg()==='en'?1:0,z=s2();if(z.mq>=5)return s2r();var k=MORD[z.mq],o=mopts(k);
 var h=top(true)+'<div class="m2gc">'+s2prog(33+z.mq/5*33)+'<div class="m2gq">'+esc(t('q'))+' '+(z.mq+1)+' '+esc(t('of'))+' 5</div><div class="m2gbigs">'+svg(k,84)+'</div><h2>'+esc(t('m1'))+'</h2><div class="m2go">';
 o.forEach(function(s,i){var c='m2gop';if(sel===i)c+=(s===k?' ok':' bad');else if(wrongMark[i])c+=' bad dim';else if(sel>=0&&o[sel]===k&&s!==k)c+=' dim';h+='<button type="button" class="'+c+'" data-a="mpick" data-i="'+i+'">'+esc(SYM[s].n[L])+'</button>'});
 h+='</div>';
 if(sel>=0){if(o[sel]===k)h+='<div class="m2gfb ok"><b>'+esc(t('mok'))+'</b><span>'+esc(SYM[k].d[L])+'</span></div>'+btn('pri',t('next'),'mnext');
  else h+='<div class="m2gfb"><b>'+esc(t('mno'))+' '+esc(SYM[k].n[L])+'</b><span>'+esc(SYM[k].d[L])+'</span></div>'+btn('pri',t('again'),'retry')}
 return h+'</div>'}
function s2r(){var L=lg()==='en'?1:0,z=s2(),open=z.doorOk;
 var h=top(true)+'<div class="m2gc">'+s2prog(66+(open?34:0))+'<h2>'+esc(t('r1'))+'</h2><div class="m2gq">'+esc(t('rh'))+'</div>'+
 '<div class="m2gdr'+(open?' open':'')+'"><div class="m2gdl"></div><div class="m2gdrr"></div><div class="m2gslots">';
 for(var i=0;i<3;i++){var v=open?DOOR[i]:doorSeq[i];h+='<div class="m2gsl'+(v!==undefined?' on':'')+'">'+(v!==undefined?svg(v,34):'')+'</div>'}
 h+='</div></div>';
 if(!open){h+='<div class="m2gsy">';for(var j=0;j<5;j++){h+='<button type="button" class="m2gsb'+(doorSeq.indexOf(j)>=0?' on':'')+'" data-a="dpick" data-i="'+j+'">'+svg(j,40)+'</button>'}h+='</div>';
  if(doorBad)h+='<div class="m2gfb"><b>'+esc(t('rno'))+'</b></div>'+btn('pri',t('again'),'dretry')}
 else h+='<div class="m2gfb ok"><b>'+esc(t('rok'))+'</b></div>'+btn('pri',t('cont'),'s2f');
 return h+'</div>'}
function s2fin(){return top(true)+'<div class="m2gc m2gh"><div class="m2gey">✦</div><h1>'+esc(t('f2'))+'</h1><div class="m2gbig">'+S.pts+'</div><p class="m2gtag">'+esc(t('tot'))+'</p>'+btn('pri',t('stg'),'stages')+btn('sec',t('rw'),'rewards')+'</div>'}
function guide(){var L=lg()==='en'?1:0;var h=top(true)+'<div class="m2gc"><h2>'+esc(t('gd'))+'</h2><ul class="m2gl2">';T.gtxt.forEach(function(x){h+='<li>'+esc(x[L])+'</li>'});return h+'</ul></div>'}
function rewards(){var L=lg()==='en'?1:0;var h=top(true)+'<div class="m2gc"><h2>'+esc(t('rw'))+'</h2>'+chip()+'<div class="m2gbd">';
 BG.forEach(function(b){var on=S.badges.indexOf(b[0])>=0;h+='<div class="m2gbi'+(on?' on':'')+'"><div class="m2gmd">'+(on?'✦':'○')+'</div><div><b>'+esc(b[L?2:1])+'</b><span>'+esc(b[L?4:3])+'</span></div><em>'+esc(on?t('got'):t('locked'))+'</em></div>'});
 return h+'</div></div>'}
function render(){
 if(!root)return;root.dir=lg()==='en'?'ltr':'rtl';
 var h=view==='home'?home():view==='quiz'?quiz():view==='guide'?guide():view==='rewards'?rewards():view==='stages'?stages():view==='s2d'?s2d():view==='s2m'?s2m():view==='s2r'?s2r():view==='s2f'?s2fin():view==='s3a'?s3a():view==='s3b'?s3b():view==='s3c'?s3c():view==='s3f'?s3fin():fin();
 root.setAttribute('data-v',view==='home'?'h':'s');root.innerHTML=h;var s=root.querySelector('.m2gc');if(s){s.classList.add('in')}
 try{var bt=root.querySelector('.m2gb.pri')||root.querySelector('.m2gfb');if(bt&&(sel>=0||doorBad||(s2().doorOk&&view==='s2r')))bt.scrollIntoView({block:'nearest'})}catch(e){}
}
function addBadge(k){if(S.badges.indexOf(k)<0)S.badges.push(k)}
function chk(){if(S.pts>=100)addBadge('kng')}
function act(a,i){
 if(a==='lang'){try{localStorage.setItem('m2glang',lg()==='en'?'ar':'en')}catch(e){}render();return}
 if(a==='home'){view='home';sel=-1;render();return}
 if(a==='s3go'||a==='s3new'){if(a==='s3new'){S.s3=null;S.done3=0}var z=s3();S.cur=3;sel=-1;wrongMark={};bBad=0;view=z.st==='a'?'s3a':z.st==='b'?'s3b':z.st==='c'?'s3c':'s3f';sv(S);render();return}
 if(a==='apick'){var z=s3(),k=AORD[z.aq],o=aopts(k);if(sel>=0&&o[sel]===k)return;sel=i;
  if(o[i]===k){S.pts+=Object.keys(wrongMark).length?5:10;chk();sv(S)}else{wrongMark[i]=1;z.miss++;sv(S)}render();return}
 if(a==='anext'){var z=s3();z.aq++;sel=-1;wrongMark={};if(z.aq>=4)z.st='b';sv(S);view=z.aq>=4?'s3b':'s3a';render();return}
 if(a==='bpick'){var z=s3();if(z.bok)return;if(i===BPOOL.indexOf(i)&&false)return;
  var need=[0,1,2][z.bn];if(i===need){bBad=0;z.bn++;if(z.bn>=3){z.bok=1;z.st='b';S.pts+=20;chk()}}else{bBad=1;z.miss++}sv(S);render();return}
 if(a==='s3c'){var z=s3();z.st='c';sv(S);view='s3c';sel=-1;wrongMark={};render();return}
 if(a==='cpick'){var z=s3(),q=CQ[z.cq];if(sel===q.a)return;sel=i;
  if(i===q.a){S.pts+=Object.keys(wrongMark).length?5:10;chk();sv(S)}else{wrongMark[i]=1;z.miss++;sv(S)}render();return}
 if(a==='cnext'){var z=s3();z.cq++;sel=-1;wrongMark={};
  if(z.cq>=3){z.st='f';S.done3=1;S.pts+=30;addBadge('trs');if(!z.miss)addBadge('sec');chk();view='s3f'}
  sv(S);render();return}

 if(a==='stages'){view='stages';sel=-1;render();return}
 if(a==='resume1'){S.cur=1;view=S.q>=QS.length?'fin':'quiz';sel=-1;wrongMark={};sv(S);render();return}
 if(a==='s2go'||a==='s2new'){if(a==='s2new'){S.s2=null;S.done2=0}var z=s2();S.cur=2;cur2=-1;sel=-1;wrongMark={};doorSeq=[];doorBad=0;view=z.st==='d'?'s2d':z.st==='m'?'s2m':z.st==='r'?'s2r':'s2f';sv(S);render();return}
 if(a==='sym'){var z=s2();cur2=i;if(z.seen.indexOf(i)<0){z.seen.push(i);if(z.seen.length===5)S.pts+=5;sv(S)}render();return}
 if(a==='s2m'){var z=s2();z.st='m';sv(S);view='s2m';sel=-1;wrongMark={};render();return}
 if(a==='mpick'){var z=s2(),k=MORD[z.mq],o=mopts(k);if(sel>=0&&o[sel]===k)return;sel=i;
  if(o[i]===k){S.pts+=Object.keys(wrongMark).length?5:10;chk();sv(S)}else{wrongMark[i]=1;z.miss++;sv(S)}render();return}
 if(a==='mnext'){var z=s2();z.mq++;sel=-1;wrongMark={};if(z.mq>=5)z.st='r';sv(S);view=z.mq>=5?'s2r':'s2m';render();return}
 if(a==='dpick'){if(doorBad||doorSeq.indexOf(i)>=0)return;doorSeq.push(i);
  if(doorSeq.length===3){var z=s2();if(doorSeq.join()===DOOR.join()){z.doorOk=1;z.st='r';S.pts+=30;chk();sv(S)}else{doorBad=1;z.miss++;sv(S)}}
  render();return}
 if(a==='dretry'){doorSeq=[];doorBad=0;render();return}
 if(a==='s2f'){var z=s2();z.st='f';S.done2=1;addBadge('dis');if(!z.miss)addBadge('sec');chk();sv(S);view='s2f';render();return}

 if(a==='new'){S={pts:S.pts,q:0,miss:0,badges:S.badges,started:1,done:0,cur:1,s2:S.s2,done2:S.done2,s3:S.s3,done3:S.done3};wrongMark={};sel=-1;sv(S);view='quiz';render();return}
 if(a==='resume'){if(S.cur===2){act('s2go');return}if(S.cur===3){act('s3go');return}view=S.q>=QS.length?'fin':'quiz';sel=-1;wrongMark={};render();return}
 if(a==='guide'){view='guide';render();return}
 if(a==='rewards'){view='rewards';render();return}
 if(a==='pick'){var q=QS[S.q];if(sel===q.a)return;sel=i;
  if(i===q.a){S.pts+=Object.keys(wrongMark).length?5:10;chk();sv(S)}else{wrongMark[i]=1;S.miss++;sv(S)}render();return}
 if(a==='retry'){sel=-1;render();return}
 if(a==='next'){S.q++;sel=-1;wrongMark={};
  if(S.q>=QS.length){S.done=1;S.pts+=20;addBadge('pyr');if(!S.miss)addBadge('sec');chk();view='fin'}
  sv(S);render();return}
}
var css=document.createElement('style');css.id='m2gcss';
css.textContent='#m2g{position:fixed;inset:0;z-index:99980;background:linear-gradient(180deg,#14213d 0%,#0b1630 100%);color:#faf4e4;font-family:inherit;overflow-y:auto;opacity:0;transition:opacity .35s ease;display:none}'
+'#m2g.on{opacity:1}'
+'#m2g .m2gt{position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;padding:14px 16px}'
+'#m2g .m2gx,#m2g .m2gl,#m2g .m2gk{background:rgba(250,244,228,.08);border:1px solid rgba(217,178,100,.5);color:#f4ead0;border-radius:999px;padding:8px 16px;font:600 14px inherit;font-family:inherit;cursor:pointer}'
+'#m2g .m2gsc{position:absolute;left:0;right:0;bottom:0;width:100%;height:46%;pointer-events:none;z-index:0}'
+'#m2g .m2gc{position:relative;z-index:2;max-width:480px;margin:0 auto;padding:8px 20px 150px;display:flex;flex-direction:column;gap:12px;opacity:0;transform:translateY(8px);transition:opacity .45s ease,transform .45s ease}'
+'#m2g .m2gc.in{opacity:1;transform:none}'
+'#m2g .m2gh{align-items:center;text-align:center;padding-top:6vh}'
+'#m2g .m2gey{font-size:54px;color:#d9b264;opacity:.9;animation:m2gf 5s ease-in-out infinite}'
+'@keyframes m2gf{50%{transform:translateY(-5px)}}'
+'#m2g h1{margin:0;font-size:32px;font-weight:800;color:#e6c88a}'
+'#m2g h2{margin:4px 0;font-size:21px;line-height:1.6;color:#faf4e4;font-weight:700}'
+'#m2g .m2gtag{margin:0 0 10px;font-size:15px;line-height:1.7;color:#e8d9b5;opacity:.92}'
+'#m2g .m2gb{width:100%;max-width:300px;padding:15px 20px;border-radius:999px;font:700 18px inherit;font-family:inherit;cursor:pointer;border:1px solid rgba(217,178,100,.55);transition:transform .2s ease,opacity .2s}'
+'#m2g .m2gb:active{transform:scale(.98)}'
+'#m2g .m2gb.pri{background:linear-gradient(180deg,#e2c27a,#c9a24a);color:#14213d;border:0;align-self:center}'
+'#m2g .m2gb.sec{background:rgba(47,168,160,.16);color:#faf4e4}'
+'#m2g .m2gb.dis{opacity:.4}'
+'#m2g .m2gst{color:#7fd0c8;font-weight:700;font-size:15px}'
+'#m2g .m2gpr{height:6px;border-radius:6px;background:rgba(250,244,228,.12);overflow:hidden}#m2g .m2gpr i{display:block;height:100%;background:#d9b264;transition:width .5s ease}'
+'#m2g .m2gp{align-self:flex-start;background:rgba(217,178,100,.16);border:1px solid rgba(217,178,100,.45);color:#e6c88a;border-radius:999px;padding:5px 14px;font-weight:700;font-size:14px}'
+'#m2g .m2gq{color:#e8d9b5;font-size:14px;opacity:.85}'
+'#m2g .m2go{display:flex;flex-direction:column;gap:10px;margin-top:6px}'
+'#m2g .m2gop{padding:15px 16px;border-radius:16px;border:1px solid rgba(47,168,160,.55);background:rgba(47,168,160,.14);color:#faf4e4;font:600 17px inherit;font-family:inherit;text-align:start;cursor:pointer;transition:background .3s,opacity .3s,border-color .3s}'
+'#m2g .m2gop.ok{background:rgba(47,168,160,.42);border-color:#7fd0c8}#m2g .m2gop.bad{background:rgba(201,162,74,.2);border-color:#c9a24a}#m2g .m2gop.dim{opacity:.45}'
+'#m2g .m2gfb{background:rgba(232,217,181,.1);border:1px solid rgba(232,217,181,.3);border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:6px;line-height:1.7;font-size:15px;animation:m2gi .4s ease}'
+'#m2g .m2gfb b{color:#e6c88a}#m2g .m2gfb.ok b{color:#7fd0c8}'
+'@keyframes m2gi{from{opacity:0;transform:translateY(6px)}}'
+'#m2g .m2gl2{margin:0;padding:0 18px;line-height:2;font-size:16px;color:#faf4e4}'
+'#m2g .m2gbd{display:flex;flex-direction:column;gap:10px}'
+'#m2g .m2gbi{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;background:rgba(250,244,228,.06);border:1px solid rgba(250,244,228,.14);opacity:.7}'
+'#m2g .m2gbi.on{opacity:1;border-color:#d9b264;background:rgba(217,178,100,.14)}'
+'#m2g .m2gbi div:nth-child(2){flex:1;display:flex;flex-direction:column;gap:2px}#m2g .m2gbi span{font-size:13px;color:#e8d9b5}#m2g .m2gbi em{font-style:normal;font-size:12px;color:#7fd0c8}'
+'#m2g .m2gmd{font-size:26px;color:#d9b264}'
+'#m2g .m2gbig{font-size:60px;font-weight:800;color:#e6c88a}'
+'#m2g .m2gb,#m2g .m2gfb{scroll-margin-bottom:120px}'
+'#m2g .m2gb.sm{width:auto;max-width:none;padding:8px 18px;font-size:15px}'
+'#m2g .m2gsy{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:6px 0}'
+'#m2g .m2gsb{width:62px;height:62px;border-radius:16px;border:1px solid rgba(47,168,160,.55);background:rgba(47,168,160,.12);color:#d9b264;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .3s,opacity .3s}'
+'#m2g .m2gsb.on{background:rgba(217,178,100,.18);border-color:#d9b264}#m2g .m2gsb.cur{box-shadow:0 0 0 2px rgba(127,208,200,.6)}'
+'#m2g .m2gbigs{align-self:center;color:#d9b264;padding:8px}'
+'#m2g .m2gdr{position:relative;height:170px;width:150px;align-self:center;border:3px solid #c9a24a;border-radius:75px 75px 6px 6px;background:#0b1630;overflow:hidden;margin:8px 0}'
+'#m2g .m2gdl,#m2g .m2gdrr{position:absolute;top:0;bottom:0;width:50%;background:linear-gradient(180deg,#24365e,#16254a);transition:transform 1.1s ease;z-index:1}'
+'#m2g .m2gdl{left:0;border-right:1px solid #c9a24a}#m2g .m2gdrr{right:0;border-left:1px solid #c9a24a}'
+'#m2g .m2gdr.open .m2gdl{transform:translateX(-100%)}#m2g .m2gdr.open .m2gdrr{transform:translateX(100%)}'
+'#m2g .m2gdr.open{background:radial-gradient(circle,rgba(230,200,138,.55),#0b1630 75%)}'
+'#m2g .m2gslots{position:absolute;z-index:2;left:0;right:0;bottom:12px;display:flex;gap:6px;justify-content:center}'
+'#m2g .m2gsl{width:36px;height:36px;border-radius:10px;border:1px dashed rgba(217,178,100,.7);color:#d9b264;display:flex;align-items:center;justify-content:center;background:rgba(11,22,48,.8)}#m2g .m2gsl.on{border-style:solid}'
+'#m2g[data-v=h]{background:linear-gradient(180deg,rgba(11,22,48,.30) 0%,rgba(11,22,48,0) 30%,rgba(11,22,48,.55) 62%,rgba(11,22,48,.92) 100%),#0b1630 url(1-m2g-home.jpg) center top/cover no-repeat}'
+'#m2g[data-v=s]{background:linear-gradient(180deg,rgba(11,22,48,.55),rgba(11,22,48,.8)),#0b1630 url(2-m2g-stage.jpg) center/cover no-repeat}'
+'#m2g[data-v=h] .m2gh{min-height:calc(100vh - 90px);padding-top:8vh;justify-content:flex-start}'
+'#m2g[data-v=h] .m2gh .m2gtag{margin-bottom:auto}'
+'#m2g[data-v=h] .m2gh .m2gb{padding:12px 20px;font-size:17px}'
+'#m2g[data-v=h] .m2gh{gap:9px;padding-bottom:110px}'
+'#m2g[data-v=h] .m2gb.sec{background:rgba(11,22,48,.55)}'
+'@media (prefers-reduced-motion:reduce){#m2g,#m2g *{transition:none!important;animation:none!important}}';
document.head.appendChild(css);
function open(){
 S=ld();view='home';sel=-1;wrongMark={};
 if(!root){root=document.createElement('div');root.id='m2g';root.setAttribute('role','dialog');
  root.addEventListener('click',function(e){var x=e.target.closest&&e.target.closest('.m2gx');if(x){close();return}var b=e.target.closest&&e.target.closest('[data-a]');if(b){var a=b.getAttribute('data-a');if(a==='none')return;act(a,+b.getAttribute('data-i'))}});
  document.body.appendChild(root)}
 root.style.display='block';render();requestAnimationFrame(function(){root.classList.add('on')})}
function close(){if(!root)return;root.classList.remove('on');setTimeout(function(){if(root&&!root.classList.contains('on'))root.style.display='none'},350)}
var hb=document.createElement('button');hb.id='m2gb';hb.type='button';hb.style.display='none';hb.onclick=open;
function mount(){if(!document.body)return setTimeout(mount,30);document.body.appendChild(hb)}mount();
})();}catch(e){}

/* m2run: Pharaoh's Crazy Mission, stage 1 Pyramid Escape (runner prototype). Lives under التسلية والألعاب. Local-only, no libraries. */
try{(function(){
if(window.__m2run)return;window.__m2run=1;
var KEY='m2rn1';
function lg(){try{var s=localStorage.getItem('m2glang');if(s)return s;return localStorage.getItem('lang')==='en'?'en':'ar'}catch(e){return 'ar'}}
var T={
 ttl:['مهمة الفرعون المجنونة',"Pharaoh's Crazy Mission"],
 st:['المرحلة الأولى: الهروب من الهرم','Stage 1: Pyramid Escape'],
 how:['اسحب يمين وشمال عشان تغيّر المسار، لفوق عشان تنط، ولتحت عشان تنزلق. اجمع العملات وابعد عن الحجر الكبير.','Swipe left or right to change lane, up to jump, down to slide. Grab the coins and stay ahead of the big boulder.'],
 go:['يلا نجري','Let\'s run'],
 best:['أفضل نتيجة','Best'],
 over:['الحجر لحقك!','The boulder got you!'],
 score:['النتيجة','Score'],
 dist:['م','m'],
 again:['جرب تاني','Try again'],
 exit:['خروج','Exit'],
 warn:['الحجر قريب!','Boulder close!'],
 newb:['رقم قياسي جديد!','New best!'],
 coins:['عملات','Coins']
};
function t(k){return T[k][lg()==='en'?1:0]}
function ld(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function sv(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}

var D=380,FARZ=1700,TILE=110,NAVY=[11,22,48],GR=12,JV=4.4;
function S(z){return 1/(1+z/D)}
function mix(c,f){f=f<0?0:f>1?1:f;return 'rgb('+Math.round(c[0]+(NAVY[0]-c[0])*f)+','+Math.round(c[1]+(NAVY[1]-c[1])*f)+','+Math.round(c[2]+(NAVY[2]-c[2])*f)+')'}
function fog(z){var f=z/FARZ;if(f<0)f=0;if(f>1)f=1;return f*0.9}

var root,cv,c,W=360,H=640,Hu=556,dpr=1,lw=100,hy=180,gy=470,cx=180;
var st='idle',G,raf=0,last=0,hudT=0,ui={};
var tx=0,ty=0,tdone=1;

function css(){
 var s=document.createElement('style');s.id='m2runcss';
 s.textContent='#m2run{position:fixed;inset:0;z-index:99981;background:#0b1630;display:none;touch-action:none;user-select:none;-webkit-user-select:none;font-family:inherit;color:#faf4e4;overflow:hidden;opacity:0;transition:opacity .3s ease}'
 +'#m2run.on{opacity:1}'
 +'#m2run canvas{position:absolute;left:0;top:0;display:block}'
 +'#m2run .rx{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);inset-inline-end:14px;z-index:5;background:rgba(11,22,48,.55);border:1px solid rgba(217,178,100,.5);color:#f4ead0;border-radius:999px;padding:8px 16px;font:600 14px inherit;font-family:inherit;cursor:pointer}'
 +'#m2run .rh{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);inset-inline-start:14px;z-index:4;display:flex;flex-direction:column;gap:6px;pointer-events:none}'
 +'#m2run .rp{background:rgba(11,22,48,.55);border:1px solid rgba(217,178,100,.4);border-radius:999px;padding:6px 14px;font-size:14px;font-weight:700;color:#e6c88a;width:max-content}'
 +'#m2run .rc{height:6px;width:110px;border-radius:99px;background:rgba(250,244,228,.14);overflow:hidden}'
 +'#m2run .rc i{display:block;height:100%;width:0;background:linear-gradient(90deg,#2fa8a0,#d9b264 60%,#e0714a);transition:width .15s linear}'
 +'#m2run .rw{position:absolute;left:0;right:0;top:20%;text-align:center;z-index:4;font-weight:800;font-size:20px;color:#ffd9a0;text-shadow:0 2px 10px rgba(0,0,0,.6);opacity:0;transition:opacity .2s;pointer-events:none}'
 +'#m2run .rw.on{opacity:1}'
 +'#m2run .rv{position:absolute;inset:0;z-index:6;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px 24px 100px;text-align:center;background:rgba(7,14,32,.55)}'
 +'#m2run .rv.on{display:flex}'
 +'#m2run .rv h1{margin:0;font-size:30px;font-weight:800;color:#e6c88a}'
 +'#m2run .rv h2{margin:0;font-size:18px;font-weight:700;color:#7fd6cf}'
 +'#m2run .rv p{margin:0;max-width:320px;font-size:16px;line-height:1.7;color:#f4ead0}'
 +'#m2run .rv .big{font-size:54px;font-weight:800;color:#e6c88a;line-height:1}'
 +'#m2run .rb{width:100%;max-width:280px;padding:14px 20px;border-radius:999px;font:700 18px inherit;font-family:inherit;cursor:pointer;border:1px solid rgba(217,178,100,.55);background:rgba(47,168,160,.16);color:#faf4e4}'
 +'#m2run .rb.pri{background:linear-gradient(180deg,#e2c27a,#c9a24a);color:#14213d;border:0}'
 +'#m2run .rb:active{transform:scale(.98)}';
 document.head.appendChild(s)}

function build(){
 root=document.createElement('div');root.id='m2run';root.setAttribute('role','dialog');
 root.innerHTML='<canvas></canvas><button type="button" class="rx" aria-label="Close">✕</button>'
 +'<div class="rh"><div class="rp" id="m2rs"></div><div class="rp" id="m2rcn"></div><div class="rc" title=""><i id="m2rch"></i></div></div>'
 +'<div class="rw" id="m2rw"></div><div class="rv" id="m2rv"></div>';
 document.body.appendChild(root);
 cv=root.querySelector('canvas');c=cv.getContext('2d');
 root.querySelector('.rx').onclick=close;
 ui.s=root.querySelector('#m2rs');ui.cn=root.querySelector('#m2rcn');ui.ch=root.querySelector('#m2rch');ui.w=root.querySelector('#m2rw');ui.v=root.querySelector('#m2rv');
 ui.v.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a');if(a==='go')start();else if(a==='x')close()});
 var tp=function(e){return e.touches&&e.touches[0]?e.touches[0]:e};
 root.addEventListener('touchstart',function(e){if(st!=='play')return;var p=tp(e);tx=p.clientX;ty=p.clientY;tdone=0},{passive:true});
 root.addEventListener('touchmove',function(e){if(st!=='play'||tdone)return;var p=tp(e),dx=p.clientX-tx,dy=p.clientY-ty;if(Math.abs(dx)<26&&Math.abs(dy)<26)return;tdone=1;if(Math.abs(dx)>Math.abs(dy))lane(dx>0?1:-1);else if(dy<0)jump();else slide();if(e.cancelable)e.preventDefault()},{passive:false});
 root.addEventListener('mousedown',function(e){if(st!=='play'||e.target.closest('button'))return;tx=e.clientX;ty=e.clientY;tdone=0});
 root.addEventListener('mousemove',function(e){if(st!=='play'||tdone||!(e.buttons&1))return;var dx=e.clientX-tx,dy=e.clientY-ty;if(Math.abs(dx)<26&&Math.abs(dy)<26)return;tdone=1;if(Math.abs(dx)>Math.abs(dy))lane(dx>0?1:-1);else if(dy<0)jump();else slide()});
 document.addEventListener('keydown',function(e){if(!root||st!=='play'||root.style.display==='none')return;var k=e.key;
  if(k==='ArrowLeft'||k==='a')lane(-1);else if(k==='ArrowRight'||k==='d')lane(1);else if(k==='ArrowUp'||k==='w'||k===' ')jump();else if(k==='ArrowDown'||k==='s')slide();else return;e.preventDefault()});
 document.addEventListener('visibilitychange',function(){if(document.hidden&&st==='play')pause()});
 window.addEventListener('resize',function(){if(root&&root.style.display!=='none')resize()});
}
function resize(){
 var r=root.getBoundingClientRect();W=r.width||innerWidth;H=r.height||innerHeight;
 dpr=Math.min(window.devicePixelRatio||1,1.75);
 cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+'px';cv.style.height=H+'px';
 Hu=H-84;lw=Math.min(W*0.27,Hu*0.28);hy=Hu*0.34;gy=Hu*0.86;cx=W/2}

/* ---------- state ---------- */
function reset(){
 G={t:0,dist:0,coins:0,speed:560,ln:1,px:0,jy:0,jv:0,sl:0,obs:[],next:700,hit:0,chase:0,shake:0,flash:0,parts:[],inv:0,warn:0,stum:0,run:0,seed:1}}
function rnd(){return Math.random()}
function pick(a){return a[Math.floor(rnd()*a.length)]}
function lane(d){if(!G||G.hit)return;var n=G.ln+d;if(n<0||n>2)return;G.ln=n}
function jump(){if(!G||G.hit)return;if(G.jy<=0.001){G.jv=JV;G.jy=0.001;G.sl=0}}
function slide(){if(!G||G.hit)return;if(G.jy>0.001){G.jv=-JV*1.1;}G.sl=0.65}

/* ---------- spawning ---------- */
function add(k,l,z,o){var e={k:k,l:l,z:z,w:1,d:60,h:0.5,e:0,y:0,ph:rnd()*6.28,dead:0};if(o)for(var i in o)e[i]=o[i];G.obs.push(e);return e}
function coinLine(l,z0,n,ys){for(var i=0;i<n;i++)add('coin',l,z0+i*58,{d:10,y:ys?ys[i%ys.length]:0.15})}
var ARC=[0.2,0.55,0.8,0.55,0.2];
var PAT={
 low:function(z,d){var l=pick([0,1,2]);add('low',l,z,{h:0.42,d:50});coinLine(l,z-130,5,ARC);return 120},
 spikes:function(z,d){add('spike',1,z,{w:3.1,h:0.16,d:80});coinLine(1,z-110,5,ARC);return 130},
 beam:function(z,d){add('high',1,z,{w:3.2,h:0.32,e:0.5,d:60});coinLine(pick([0,1,2]),z-60,4,[0.15]);return 100},
 walls:function(z,d){var f=pick([0,1,2]);for(var l=0;l<3;l++)if(l!==f)add('wall',l,z,{h:1.3,d:70});coinLine(f,z-120,5,[0.15]);return 150},
 boulder:function(z,d){var l=pick([0,1,2]);add('boulder',l,z+120,{h:0.95,d:70});coinLine((l+1)%3,z-60,4,[0.15]);return 170},
 pit:function(z,d){var l=pick([0,1,2]);var w=rnd()<0.4+d*0.3?2:1;var l0=w===2?pick([0.5,1.5]):l;add('pit',l0,z,{w:w,h:0,d:90});coinLine(Math.round(l0),z-60,5,ARC);return 150},
 mover:function(z,d){add('mover',1,z,{h:0.9,d:60,w:1});coinLine(pick([0,2]),z-80,4,[0.15]);return 120},
 chest:function(z,d){var l=pick([0,1,2]);add('chest',l,z,{h:0.4,d:50});coinLine(l,z-200,3,[0.15]);add('wall',(l+1)%3,z-20,{h:1.3,d:60});return 100}
};
function spawn(){
 var d=Math.min(1,G.t/90),pool=['low','low','beam','spikes'];
 if(G.t>6)pool.push('walls','pit');if(G.t>14)pool.push('boulder');if(G.t>22)pool.push('mover');if(G.t>10)pool.push('chest');
 if(G.run<2){pool=['low','beam']}
 var k=pick(pool),len=PAT[k](G.next,d);
 G.run++;
 G.next+=len+G.speed*(1.25-0.4*d)+rnd()*120}

/* ---------- update ---------- */
function update(dt){
 G.t+=dt;var d=Math.min(1,G.t/90);
 G.speed=560+500*d;var sp=G.speed;
 G.dist+=sp*dt;
 var tg=G.ln-1;G.px+=(tg-G.px)*Math.min(1,dt*14);
 if(G.jy>0){G.jv-=GR*dt;G.jy+=G.jv*dt;if(G.jy<=0){G.jy=0;G.jv=0}}
 if(G.sl>0)G.sl-=dt;
 if(G.inv>0)G.inv-=dt;
 if(G.stum>0)G.stum-=dt;
 G.chase=Math.max(0,G.chase-dt*0.07);
 G.next-=sp*dt;
 while(G.next<FARZ+300)spawn();
 var o=G.obs;
 for(var i=o.length-1;i>=0;i--){var e=o[i];
  e.z-=(sp+(e.k==='boulder'?230:0))*dt;
  if(e.k==='mover')e.l=1+Math.sin(G.t*1.7+e.ph);
  if(e.z<-160||e.dead){o.splice(i,1);continue}
  if(e.z>30||e.z+e.d<-12)continue;
  var lo=Math.abs(e.l-G.px),reach=e.w/2+0.34;
  if(lo>=reach)continue;
  if(e.k==='coin'){if(Math.abs(e.y-G.jy)<0.55){e.dead=1;G.coins++;burst(e,'#ffd978',4)}continue}
  if(e.k==='chest'){if(G.jy<0.35){e.dead=1;G.coins+=10;burst(e,'#ffd978',14)}continue}
  var bad=0;
  if(e.k==='low'||e.k==='spike')bad=G.jy<e.h-0.02;
  else if(e.k==='pit')bad=G.jy<0.12;
  else if(e.k==='high')bad=!(G.sl>0);
  else if(e.k==='wall'||e.k==='boulder')bad=G.jy<e.h-0.05;
  else if(e.k==='mover')bad=G.jy<0.5;
  if(bad&&G.inv<=0)crash(e)}
 for(var p=G.parts.length-1;p>=0;p--){var q=G.parts[p];q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=500*dt;q.l-=dt;if(q.l<=0)G.parts.splice(p,1)}
 G.shake=Math.max(0,G.shake-dt*3);G.flash=Math.max(0,G.flash-dt*2.5);
 if(G.chase>=1&&!G.hit)end()}
function burst(e,col,n){var s=S(e.z),x=cx+(e.l-G.px)*lw*s*0+(cx+(e.l)*lw*s-cx)+0;
 var yb=hy+(gy-hy)*s-(e.y||0)*lw*s-lw*s*0.3,xx=cx+e.l*lw*s;
 for(var i=0;i<n;i++)G.parts.push({x:xx,y:yb,vx:(rnd()-.5)*220,vy:-rnd()*240,l:0.5+rnd()*0.3,c:col,r:2+rnd()*2})}
function crash(e){
 e.dead=1;G.inv=0.9;G.stum=0.5;G.shake=1;G.flash=1;G.chase+=0.55;
 burst({l:G.px,z:0,y:0.5},'#e8d5a8',10);
 if(G.chase>=1)end()}
function end(){
 if(st!=='play'||G.hit)return;G.hit=1;
 setTimeout(function(){st='over';showOver()},650)}

/* ---------- flow ---------- */
function start(){reset();st='play';ui.v.classList.remove('on');last=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
function pause(){}
function showReady(){
 st='ready';var b=ld();
 ui.v.innerHTML='<h2>'+t('ttl')+'</h2><h1>'+t('st')+'</h1><p>'+t('how')+'</p>'+(b.best?'<p>'+t('best')+': '+b.best+'</p>':'')+'<button type="button" class="rb pri" data-a="go">'+t('go')+'</button>';
 ui.v.classList.add('on');ui.v.dir=lg()==='en'?'ltr':'rtl'}
function score(){return Math.floor(G.dist/60)+G.coins*5}
function showOver(){
 var s=score(),b=ld(),nb=!b.best||s>b.best;if(nb){b.best=s;sv(b)}
 ui.v.innerHTML='<h1>'+t('over')+'</h1><div class="big">'+s+'</div><p>'+Math.floor(G.dist/60)+' '+t('dist')+' · '+G.coins+' '+t('coins')+'</p>'+(nb?'<h2>'+t('newb')+'</h2>':'<p>'+t('best')+': '+b.best+'</p>')
 +'<button type="button" class="rb pri" data-a="go">'+t('again')+'</button><button type="button" class="rb" data-a="x">'+t('exit')+'</button>';
 ui.v.classList.add('on');ui.v.dir=lg()==='en'?'ltr':'rtl'}
function open(){
 if(!root){css();build()}
 root.style.display='block';resize();reset();G.obs=[];draw();showReady();
 requestAnimationFrame(function(){root.classList.add('on')})}
function close(){
 if(!root)return;st='idle';cancelAnimationFrame(raf);root.classList.remove('on');
 setTimeout(function(){if(root&&!root.classList.contains('on'))root.style.display='none'},320)}

/* ---------- drawing ---------- */
function quad(a,b,cc,dd,e,f,g,h,col){c.fillStyle=col;c.beginPath();c.moveTo(a,b);c.lineTo(cc,dd);c.lineTo(e,f);c.lineTo(g,h);c.closePath();c.fill()}
function Y(s){return hy+(gy-hy)*s}
function corridor(){
 var g0=c.createLinearGradient(0,0,0,Hu);g0.addColorStop(0,'#0b1630');g0.addColorStop(1,'#14213d');c.fillStyle=g0;c.fillRect(0,0,W,H);
 var sF=S(FARZ),yF=Y(sF);
 var gl=c.createRadialGradient(cx,yF,2,cx,yF,lw*2.2);gl.addColorStop(0,'rgba(255,214,150,.95)');gl.addColorStop(.35,'rgba(240,160,90,.55)');gl.addColorStop(1,'rgba(240,160,90,0)');
 c.fillStyle=gl;c.fillRect(0,0,W,Hu);
 var off=G.dist%(TILE*2),base=Math.floor(G.dist/TILE),Hw=(gy-hy)*1.55,n=Math.ceil(FARZ/TILE)+2;
 for(var k=n;k>=0;k--){
  var z0=k*TILE-off%TILE-(off>=TILE?0:0),z1=z0+TILE;
  z0=k*TILE-(G.dist%TILE);z1=z0+TILE;
  if(z1<-80)continue;if(z0<-80)z0=-80;
  var s0=S(z0),s1=S(z1),f=fog((z0+z1)/2),alt=((base+k)&1);
  var xe0=lw*2*s0,xe1=lw*2*s1,y0=Y(s0),y1=Y(s1);
  /* floor */
  quad(cx-xe0,y0,cx+xe0,y0,cx+xe1,y1,cx-xe1,y1,mix(alt?[214,188,134]:[201,173,118],f));
  /* ledges */
  var xi0=lw*1.5*s0,xi1=lw*1.5*s1;
  quad(cx-xe0,y0,cx-xi0,y0,cx-xi1,y1,cx-xe1,y1,mix([164,134,84],f));
  quad(cx+xi0,y0,cx+xe0,y0,cx+xe1,y1,cx+xi1,y1,mix([164,134,84],f));
  /* walls */
  var t0=y0-Hw*s0,t1=y1-Hw*s1,wc=mix(alt?[150,124,92]:[138,113,84],f),wc2=mix([88,74,70],f);
  quad(cx-xe0,y0,cx-xe0,t0,cx-xe1,t1,cx-xe1,y1,wc);
  quad(cx+xe0,y0,cx+xe0,t0,cx+xe1,t1,cx+xe1,y1,wc);
  /* wall mid band (gold trim) */
  var m0=y0-Hw*s0*0.38,m1=y1-Hw*s1*0.38,m0b=y0-Hw*s0*0.3,m1b=y1-Hw*s1*0.3;
  var gc=mix([201,162,74],f);
  quad(cx-xe0,m0,cx-xe0,m0b,cx-xe1,m1b,cx-xe1,m1,gc);
  quad(cx+xe0,m0,cx+xe0,m0b,cx+xe1,m1b,cx+xe1,m1,gc);
  /* ceiling */
  quad(cx-xe0,t0,cx+xe0,t0,cx+xe1,t1,cx-xe1,t1,mix([38,52,86],f));
  /* turquoise edge line */
  var tq=mix([47,168,160],f*1.05);
  quad(cx-xi0-s0*2,y0,cx-xi0+s0*2,y0,cx-xi1+s1*2,y1,cx-xi1-s1*2,y1,tq);
  quad(cx+xi0-s0*2,y0,cx+xi0+s0*2,y0,cx+xi1+s1*2,y1,cx+xi1-s1*2,y1,tq);
  /* torches */
  if(((base+k)%3)===0&&z0>20){var side=((base+k)/3&1)?1:-1,ts=S(z0+TILE*.5),tyy=Y(ts)-Hw*ts*0.55,txx=cx+side*lw*2*ts*0.985;torch(txx,tyy,ts,f)}
  /* lane lines */
  var lc=mix([201,162,74],f);
  for(var L=-1;L<=1;L+=2){var xl0=L*0.5*lw*s0,xl1=L*0.5*lw*s1;quad(cx+xl0-s0*1.5,y0,cx+xl0+s0*1.5,y0,cx+xl1+s1*1.5,y1,cx+xl1-s1*1.5,y1,lc)}
 }
 c.fillStyle='rgba(7,14,32,.25)';
}
function torch(x,y,s,f){
 var r=lw*0.28*s;if(r<2)return;
 var g=c.createRadialGradient(x,y,1,x,y,r*3);g.addColorStop(0,'rgba(255,200,110,'+(0.55*(1-f))+')');g.addColorStop(1,'rgba(255,200,110,0)');
 c.fillStyle=g;c.fillRect(x-r*3,y-r*3,r*6,r*6);
 c.fillStyle='rgba(60,45,40,'+(1-f)+')';c.fillRect(x-r*0.18,y,r*0.36,r*1.1);
 c.fillStyle='rgba(255,176,70,'+(1-f*0.6)+')';c.beginPath();c.ellipse(x,y-r*0.1,r*0.38,r*0.6,0,0,6.3);c.fill();
 c.fillStyle='rgba(255,236,170,'+(1-f*0.6)+')';c.beginPath();c.ellipse(x,y,r*0.2,r*0.34,0,0,6.3);c.fill()}

function bx(xc,z,w,h,d,e,cols){
 var s0=S(z),s1=S(z+d),f=fog(z);
 var xl0=cx+(xc-w/2)*lw*s0,xr0=cx+(xc+w/2)*lw*s0,xl1=cx+(xc-w/2)*lw*s1,xr1=cx+(xc+w/2)*lw*s1;
 var yb0=Y(s0)-e*lw*s0,yt0=yb0-h*lw*s0,yb1=Y(s1)-e*lw*s1,yt1=yb1-h*lw*s1;
 quad(xl0,yt0,xr0,yt0,xr1,yt1,xl1,yt1,mix(cols[1],f));
 if(xc<-0.05)quad(xr0,yt0,xr1,yt1,xr1,yb1,xr0,yb0,mix(cols[2],f));
 else if(xc>0.05)quad(xl0,yt0,xl1,yt1,xl1,yb1,xl0,yb0,mix(cols[2],f));
 quad(xl0,yb0,xr0,yb0,xr0,yt0,xl0,yt0,mix(cols[0],f));
 return {xl:xl0,xr:xr0,yt:yt0,yb:yb0,s:s0}}
function shadow(x,y,rw,s,a){c.fillStyle='rgba(5,10,24,'+a+')';c.beginPath();c.ellipse(x,y,rw,rw*0.28,0,0,6.3);c.fill()}
function coin(x,y,r,t){
 var w=Math.abs(Math.cos(t*5))*r*0.85+r*0.15;
 c.fillStyle='#b68a2c';c.beginPath();c.ellipse(x,y,w+r*0.12,r+r*0.12,0,0,6.3);c.fill();
 var g=c.createRadialGradient(x-w*0.3,y-r*0.3,1,x,y,r);g.addColorStop(0,'#fff0b0');g.addColorStop(1,'#d9a92f');
 c.fillStyle=g;c.beginPath();c.ellipse(x,y,w,r,0,0,6.3);c.fill()}
function drawObs(e){
 var s=S(e.z),f=fog(e.z);if(e.z>FARZ)return;
 var xc=e.l,x=cx+xc*lw*s,yg=Y(s);
 c.globalAlpha=f>0.6?Math.max(0,1-(f-0.6)/0.3):1;
 var k=e.k;
 if(k==='coin'){var r=lw*0.15*s,y=yg-e.y*lw*s-r*1.2;shadow(x,yg,r*0.9,s,0.25);coin(x,y,r,G.t+e.ph)}
 else if(k==='low'){shadow(x,yg,lw*0.5*s,s,0.3);bx(xc,e.z,1,0.42,50,0,[[196,152,70],[226,190,110],[150,112,56]]);}
 else if(k==='spike'){
  var b=bx(xc,e.z,e.w,0.1,e.d,0,[[70,78,102],[110,118,138],[60,66,90]]);
  var n=7,sw=(b.xr-b.xl)/n;c.fillStyle=mix([230,226,214],f);
  for(var i=0;i<n;i++){var sx=b.xl+sw*i;c.beginPath();c.moveTo(sx+sw*0.12,b.yt);c.lineTo(sx+sw*0.5,b.yt-lw*0.22*s);c.lineTo(sx+sw*0.88,b.yt);c.closePath();c.fill()}}
 else if(k==='high'){
  bx(-1.35,e.z,0.35,0.9,e.d,0,[[150,112,56],[196,152,70],[120,90,48]]);bx(1.35,e.z,0.35,0.9,e.d,0,[[150,112,56],[196,152,70],[120,90,48]]);
  shadow(cx,yg,lw*1.4*s,s,0.18);
  var b2=bx(0,e.z,e.w,e.h,e.d,e.e,[[201,162,74],[232,200,120],[150,116,56]]);
  c.fillStyle=mix([47,168,160],f);c.fillRect(b2.xl,b2.yt+(b2.yb-b2.yt)*0.4,b2.xr-b2.xl,(b2.yb-b2.yt)*0.2)}
 else if(k==='wall'){shadow(x,yg,lw*0.55*s,s,0.3);var b3=bx(xc,e.z,0.96,e.h,e.d,0,[[132,106,84],[168,140,104],[96,76,64]]);
  c.fillStyle=mix([201,162,74],f);c.fillRect(b3.xl,b3.yt+(b3.yb-b3.yt)*0.15,b3.xr-b3.xl,(b3.yb-b3.yt)*0.07)}
 else if(k==='mover'){shadow(x,yg,lw*0.5*s,s,0.3);var b4=bx(xc,e.z,0.9,e.h,e.d,0,[[40,86,110],[70,130,150],[28,60,84]]);
  c.fillStyle=mix([217,178,100],f);c.fillRect(b4.xl,b4.yt+(b4.yb-b4.yt)*0.4,b4.xr-b4.xl,(b4.yb-b4.yt)*0.16)}
 else if(k==='chest'){shadow(x,yg,lw*0.5*s,s,0.3);var b5=bx(xc,e.z,0.8,0.42,e.d,0,[[158,104,48],[196,140,70],[120,78,38]]);
  c.fillStyle=mix([230,190,90],f);c.fillRect(b5.xl,b5.yt+(b5.yb-b5.yt)*0.35,b5.xr-b5.xl,(b5.yb-b5.yt)*0.14);
  c.fillStyle=mix([47,168,160],f);c.beginPath();c.arc((b5.xl+b5.xr)/2,b5.yt+(b5.yb-b5.yt)*0.42,Math.max(1.5,lw*0.05*s),0,6.3);c.fill()}
 else if(k==='boulder'){
  var r=lw*0.52*s,y=yg-r;shadow(x,yg,r*1.0,s,0.35);
  var g=c.createRadialGradient(x-r*0.35,y-r*0.4,r*0.1,x,y,r);g.addColorStop(0,mix([226,200,150],f));g.addColorStop(0.6,mix([168,136,92],f));g.addColorStop(1,mix([92,72,56],f));
  c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,6.3);c.fill();
  c.strokeStyle=mix([80,62,48],f);c.lineWidth=Math.max(1,r*0.06);var a=G.t*(-6)+e.ph;
  c.beginPath();c.arc(x,y,r*0.72,a,a+1.6);c.stroke();c.beginPath();c.arc(x,y,r*0.4,a+2.4,a+3.8);c.stroke();c.beginPath();c.moveTo(x+Math.cos(a+1)*r*0.2,y+Math.sin(a+1)*r*0.2);c.lineTo(x+Math.cos(a+1)*r*0.9,y+Math.sin(a+1)*r*0.9);c.stroke()}
 else if(k==='pit'){
  var s1=S(e.z+e.d),xl0=cx+(xc-e.w/2)*lw*s,xr0=cx+(xc+e.w/2)*lw*s,xl1=cx+(xc-e.w/2)*lw*s1,xr1=cx+(xc+e.w/2)*lw*s1,y1=Y(s1);
  if(e.z>420){quad(xl0,yg,xr0,yg,xr1,y1,xl1,y1,mix([186,156,100],f));c.strokeStyle=mix([90,70,50],f);c.lineWidth=Math.max(1,s*2);
   c.beginPath();c.moveTo(xl0+(xr0-xl0)*0.2,yg);c.lineTo(xl1+(xr1-xl1)*0.45,y1);c.moveTo(xl0+(xr0-xl0)*0.7,yg);c.lineTo(xl1+(xr1-xl1)*0.5,y1);c.stroke()}
  else{quad(xl0-2*s,yg,xr0+2*s,yg,xr1+2*s,y1,xl1-2*s,y1,mix([201,162,74],f));quad(xl0,yg,xr0,yg,xr1,y1,xl1,y1,'#050a18')}}
 c.globalAlpha=1}

/* placeholder player art (step 2 swaps in the generated chibi pharaoh) */
function player(){
 var x=cx+G.px*lw,y=gy-G.jy*lw,u=lw*0.95,t=G.t,sl=G.sl>0?1:0,bob=G.jy>0?0:Math.abs(Math.sin(t*13))*u*0.04;
 if(G.inv>0&&((G.t*20)|0)%2===0)c.globalAlpha=0.45;
 shadow(cx+G.px*lw,gy,u*0.38*(1-Math.min(0.5,G.jy*0.5)),1,0.35);
 c.save();c.translate(x,y);
 if(G.stum>0)c.rotate(Math.sin(G.t*40)*0.08);
 if(sl){c.translate(0,-u*0.02);c.scale(1.12,0.55);c.translate(0,u*0.0)}
 var sw=G.jy>0?0:Math.sin(t*13);
 c.fillStyle='#6b4a2a';c.beginPath();c.ellipse(-u*0.11,-u*0.04+Math.max(0,sw)*-u*0.07,u*0.1,u*0.06,0,0,6.3);c.fill();c.beginPath();c.ellipse(u*0.11,-u*0.04+Math.max(0,-sw)*-u*0.07,u*0.1,u*0.06,0,0,6.3);c.fill();
 c.fillStyle='#b8793f';c.fillRect(-u*0.16,-u*0.3-bob,u*0.1,u*0.26);c.fillRect(u*0.06,-u*0.3-bob,u*0.1,u*0.26);
 var g=c.createLinearGradient(-u*0.3,0,u*0.3,0);g.addColorStop(0,'#efe3c4');g.addColorStop(0.5,'#fff6dc');g.addColorStop(1,'#d9c9a0');
 c.fillStyle=g;c.beginPath();c.moveTo(-u*0.22,-u*0.62-bob);c.lineTo(u*0.22,-u*0.62-bob);c.lineTo(u*0.3,-u*0.24-bob);c.lineTo(-u*0.3,-u*0.24-bob);c.closePath();c.fill();
 c.fillStyle='#d9a92f';c.fillRect(-u*0.24,-u*0.46-bob,u*0.48,u*0.07);
 c.fillStyle='#c68a52';c.beginPath();c.arc(-u*0.3,-u*0.5-bob+sw*u*0.05,u*0.07,0,6.3);c.fill();c.beginPath();c.arc(u*0.3,-u*0.5-bob-sw*u*0.05,u*0.07,0,6.3);c.fill();
 var hy2=-u*0.8-bob;
 c.fillStyle='#2b5aa8';c.beginPath();c.moveTo(-u*0.3,hy2+u*0.22);c.lineTo(-u*0.26,hy2-u*0.12);c.quadraticCurveTo(0,hy2-u*0.42,u*0.26,hy2-u*0.12);c.lineTo(u*0.3,hy2+u*0.22);c.closePath();c.fill();
 c.save();c.clip();c.fillStyle='#e3b84a';for(var i=0;i<5;i++)c.fillRect(-u*0.32,hy2-u*0.4+i*u*0.11,u*0.64,u*0.05);c.restore();
 var gh=c.createRadialGradient(-u*0.05,hy2-u*0.05,1,0,hy2,u*0.21);gh.addColorStop(0,'#e9a572');gh.addColorStop(1,'#b8703c');
 c.fillStyle=gh;c.beginPath();c.arc(0,hy2,u*0.2,0,6.3);c.fill();
 c.fillStyle='#fff';c.beginPath();c.arc(-u*0.07,hy2-u*0.02,u*0.045,0,6.3);c.arc(u*0.07,hy2-u*0.02,u*0.045,0,6.3);c.fill();
 c.fillStyle='#20140c';c.beginPath();c.arc(-u*0.065,hy2-u*0.015,u*0.022,0,6.3);c.arc(u*0.075,hy2-u*0.015,u*0.022,0,6.3);c.fill();
 c.strokeStyle='#7a3a1c';c.lineWidth=Math.max(1,u*0.02);c.beginPath();c.arc(0,hy2+u*0.05,u*0.06,0.2,2.9);c.stroke();
 c.fillStyle='#e3b84a';c.beginPath();c.arc(0,hy2-u*0.2,u*0.05,0,6.3);c.fill();
 c.restore();c.globalAlpha=1}

function chaser(){
 var ch=G.chase;if(ch<=0.02&&!G.hit)return;
 var r=lw*(0.9+ch*1.6),x=cx,y=Hu+r*(0.55-ch*0.5)+lw*0.1;
 var g=c.createRadialGradient(x-r*0.3,y-r*0.4,r*0.1,x,y,r);g.addColorStop(0,'#cfae7c');g.addColorStop(0.6,'#8a6a46');g.addColorStop(1,'#3d2e22');
 c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,6.3);c.fill();
 c.strokeStyle='#4a382a';c.lineWidth=r*0.05;var a=G.t*-5;
 c.beginPath();c.arc(x,y,r*0.7,a,a+1.6);c.stroke();c.beginPath();c.arc(x,y,r*0.4,a+2.3,a+3.7);c.stroke()}

function draw(){
 c.setTransform(dpr,0,0,dpr,0,0);
 if(G.shake>0)c.translate((rnd()-.5)*10*G.shake,(rnd()-.5)*8*G.shake);
 corridor();
 var o=G.obs.slice().sort(function(a,b){return b.z-a.z});
 var drawn=0;
 for(var i=0;i<o.length;i++){var e=o[i];if(!drawn&&e.z<=0){player();drawn=1}drawObs(e)}
 if(!drawn)player();
 chaser();
 for(var p=0;p<G.parts.length;p++){var q=G.parts[p];c.fillStyle=q.c;c.globalAlpha=Math.max(0,q.l*2);c.beginPath();c.arc(q.x,q.y,q.r,0,6.3);c.fill()}
 c.globalAlpha=1;
 if(G.flash>0){c.fillStyle='rgba(224,113,74,'+(G.flash*0.28)+')';c.fillRect(-20,-20,W+40,H+40)}
 var v=c.createRadialGradient(cx,Hu*0.5,Hu*0.3,cx,Hu*0.5,Hu*0.95);v.addColorStop(0,'rgba(5,10,24,0)');v.addColorStop(1,'rgba(5,10,24,.55)');c.fillStyle=v;c.fillRect(0,0,W,H);
}
function hud(){
 ui.s.textContent=score()+' · '+Math.floor(G.dist/60)+' '+t('dist');
 ui.cn.textContent='● '+G.coins;
 ui.ch.style.width=Math.min(100,G.chase*100)+'%';
 var w=G.chase>0.45&&!G.hit;ui.w.textContent=t('warn');ui.w.classList.toggle('on',w)}
function loop(ts){
 if(st!=='play')return;
 if(!last)last=ts;var dt=Math.min(0.05,(ts-last)/1000);last=ts;
 if(!G.hit)update(dt);else{G.shake=Math.max(0,G.shake-dt*3);G.flash=Math.max(0,G.flash-dt*2.5)}
 draw();hudT+=dt;if(hudT>0.1){hudT=0;hud()}
 raf=requestAnimationFrame(loop)}

var hb=document.createElement('button');hb.id='m2rb';hb.type='button';hb.style.display='none';hb.onclick=open;
function mount(){if(!document.body)return setTimeout(mount,30);document.body.appendChild(hb)}mount();
})();}catch(e){}

/* immersive games: hide the tab bar while a game is open */
try{(function(){var s=document.createElement('style');s.id='m2immcss';
s.textContent='body:has(#m2g.on) #m2nav,body:has(#m2run.on) #m2nav{visibility:hidden!important;transform:translateY(130%)!important;pointer-events:none!important}#m2run .rx{top:calc(10px + env(safe-area-inset-top,0px))!important}';
document.head.appendChild(s)})()}catch(e){}
