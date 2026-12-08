/* langfill.js — يترجم نصوص الواجهة القديمة حسب اللغة الحالية */
(function () {
  if (window.__m2lf) return;
  window.__m2lf = 1;
  try {
    var __off = function () {
      if (window.innerWidth > 700) return;
      var c = document.getElementById("m2tchip");
      if (c && c.style.display !== "none") c.style.setProperty("display", "none", "important");
    };
    var __shb = function () {
      var b = document.getElementById("shb");
      if (!b || (b.textContent || "").trim()) return;
      var lg = "";
      try { lg = localStorage.getItem("lang") || "ar"; } catch (e) { lg = "ar"; }
      var t = "";
      if (lg === "ar") t = "شارك التطبيق";
      else if (typeof TR2 !== "undefined" && TR2[lg] && TR2[lg]["b.share"]) t = TR2[lg]["b.share"];
      if (t) b.textContent = "\uD83D\uDD17 " + t;
    };
    __off();
    try { __shb(); } catch (e) {}
    window.addEventListener("resize", __off);
    new MutationObserver(function () { try { __off(); __shb(); } catch (e) {} }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  } catch (e) {}
  try {
    if (!window.HOME4 && !document.getElementById("home4") && !window.__h3load) {
      window.__h3load = 1;
      var __h3 = document.createElement("script");
      __h3.src = "/home3.js?v=1";
      (document.head || document.documentElement).appendChild(__h3);
    }
  } catch (e) {}
  var MAP = {
    "تحب تعرف إيه عن مصر يا صاحبي؟": "fill.ask",
    "What do you want to know about Egypt, my friend?": "fill.ask",
    "أول ساعة بعد الهبوط": "fill.afterlanding",
    "First hour after landing": "fill.afterlanding",
    "The first hour after landing": "fill.afterlanding",
    "أسعار التذاكر الرسمية": "fill.tickets",
    "Official ticket prices": "fill.tickets",
    "اختار سؤال": "fill.pickq",
    "Choose a question": "fill.pickq",
    "أول ساعة": "ui.fh",
    "First hour": "ui.fh",
    "التاريخ": "fill.date",
    "Date": "fill.date",
    "ابدأ": "fill.start",
    "Start": "fill.start",
    "مصر زمان": "ui.oldegypt",
    "Old Egypt": "ui.oldegypt",
    "SIM & internet": "ui.sim",
    "SIM et internet": "ui.sim",
    "SIM and internet": "ui.sim",
    "Tips & scams": "ui.tips",
    "Pourboires et arnaques": "ui.tips",
    "Places & fun": "ui.fun",
    "Sorties et loisirs": "ui.fun"
  };
  var PH = {
    "Type your question here": "fill.ph",
    "اكتب سؤالك هنا": "fill.ph",
    "Ask your question": "fill.ph"
  };
  var AR = [], i;
  for (i in MAP) if (Object.prototype.hasOwnProperty.call(MAP, i)) AR.push(i);
  AR.sort(function (a, b) { return b.length - a.length; });
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, OPTION: 1 };
  var VER = "?v=5";
  var lastLoad = 0;

  window.M2F = function (k, fb) {
    var v = window.M2T ? window.M2T(k) : k;
    return (v && v !== k) ? v : fb;
  };

  function lang() { try { return localStorage.getItem("lang") || "ar"; } catch (e) { return "ar"; } }
  function dictOk() {
    try { return !!(window.M2I18N && window.M2I18N.get && window.M2I18N.get("fill.start")); } catch (e) { return false; }
  }
  function loadLang() {
    if (window.__i20) return;
    var c = lang();
    if (c === "ar" || dictOk()) return;
    var now = Date.now();
    if (now - lastLoad < 4000) return;
    lastLoad = now;
    try {
      var s = document.createElement("script");
      s.src = "langs/" + c + ".js" + VER;
      s.onload = schedule;
      s.onerror = function () {};
      document.head.appendChild(s);
    } catch (e) {}
  }
  function tr(k) {
    var v = window.M2T ? window.M2T(k) : k;
    return (v && v !== k) ? v : null;
  }
  function fix(n) {
    var raw = n.nodeValue;
    if (!raw) return;
    var core = raw.trim();
    if (!core) return;
    var plain = core.replace(/^[^\u0600-\u06FFA-Za-z]+/, "").trim();
    if (!plain) return;
    var key = MAP[plain];
    if (key) {
      var v = tr(key);
      if (v && v !== plain && raw.indexOf(plain) >= 0) n.nodeValue = raw.replace(plain, v);
      return;
    }
    if (!/[\u0600-\u06FF]/.test(plain)) return;
    for (var j = 0; j < AR.length; j++) {
      var ar = AR[j];
      if (ar.length < 6 || plain.indexOf(ar) < 0) continue;
      var v2 = tr(MAP[ar]);
      if (!v2 || v2 === ar) return;
      var next = raw.split(ar).join(v2);
      if (n.nodeValue !== next) n.nodeValue = next;
      return;
    }
  }
  function walk() {
    if (window.__i20) return;
    if (lang() === "ar" || !document.body) return;
    if (!dictOk()) { loadLang(); return; }
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || SKIP[p.tagName]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var arr = [], k;
    while (tw.nextNode()) arr.push(tw.currentNode);
    for (k = 0; k < arr.length; k++) { try { fix(arr[k]); } catch (e) {} }
    try {
      var ins = document.querySelectorAll("input[placeholder],textarea[placeholder]");
      for (k = 0; k < ins.length; k++) {
        var ph = (ins[k].getAttribute("placeholder") || "").trim();
        var pk = PH[ph];
        if (!pk) continue;
        var pv = tr(pk);
        if (pv && pv !== ph) ins[k].setAttribute("placeholder", pv);
      }
    } catch (e) {}
    try { shb(); } catch (e) {}
    try { poscss(); } catch (e) {}
  }
  function shb() {
    var b = document.getElementById("shb");
    if (!b) return;
    var v = tr("ui.shb");
    if (v && b.textContent.trim() !== v) b.textContent = v;
    if (b.getAttribute("data-m2sh") === "1") return;
    b.setAttribute("data-m2sh", "1");
    b.addEventListener("click", function (ev) {
      var url = location.href;
      var done = function () {
        var old = b.textContent;
        b.textContent = "\u2705";
        setTimeout(function () { b.textContent = old; }, 1400);
      };
      try {
        if (navigator.share) {
          if (ev && ev.preventDefault) ev.preventDefault();
          navigator.share({ title: document.title, url: url }).then(done).catch(function () {});
          return;
        }
      } catch (e) {}
      var ok = false;
      try {
        var ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (e) { ok = false; }
      if (ok) { if (ev && ev.preventDefault) ev.preventDefault(); done(); return; }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          if (ev && ev.preventDefault) ev.preventDefault();
          navigator.clipboard.writeText(url).then(done).catch(function () {});
        }
      } catch (e) {}
    });
  }
  function poscss() {
    if (document.getElementById("m2lfpos")) return;
    var s = document.createElement("style");
    s.id = "m2lfpos";
    s.textContent = "@media (min-width:1200px){" +
      "#m2prBtn{left:auto!important;right:20px!important;bottom:96px!important;max-width:320px!important;box-shadow:0 8px 22px rgba(20,33,61,.32)!important}" +
      "#m2tchip{left:auto!important;right:20px!important;bottom:152px!important}" +
      "}" + "@media (max-width:700px){#m2tchip{display:none!important}}";
    (document.head || document.documentElement).appendChild(s);
    /* chip handled at top level */
  }
  function nuke() {
    try {
      if (!("serviceWorker" in navigator)) return;
      var K = "m2clean4";
      navigator.serviceWorker.getRegistrations().then(function (rs) {
        var any = false;
        for (var i = 0; i < rs.length; i++) { any = true; try { rs[i].unregister(); } catch (e) {} }
        var done = function () {
          if (any && !sessionStorage.getItem(K)) {
            try { sessionStorage.setItem(K, "1"); location.reload(); } catch (e) {}
          }
        };
        if (window.caches && caches.keys) {
          caches.keys().then(function (ks) {
            Promise.all(ks.map(function (k) { return caches.delete(k); })).then(done).catch(done);
          }).catch(done);
        } else { done(); }
      }).catch(function () {});
    } catch (e) {}
  }
  var KEYS2 = {"g.firsthour":"First hour","t.firsthour":"The first hour after landing","t.tickets":"Official ticket prices","t.chat":"Chat history","t.map":"Map","t.plan":"Plan your day","t.places":"Places to visit","t.hotels":"Hotels and restaurants","t.food":"Egyptian food","t.drinks":"Drinks","t.traditions":"Traditions and etiquette","t.prayer":"Prayer times","t.history":"History","t.phrases":"Egyptian phrases","t.currency":"Egyptian currency","t.emergency":"Emergency","b.share":"Share the app","t.sim":"SIM & internet","t.tips":"Tips & scams","t.fun":"Places & fun","t.ancient":"Ancient Egyptian","t.ancientlang":"Ancient Egyptian language","t.transport":"Getting around in Egypt","t.airports":"Airports of Egypt","t.random":"Random fact","t.quiz":"History quiz","t.notif":"Notifications","t.itin":"Ready itineraries","t.fooddrinks":"Food and drinks","t.visa":"Egypt visa guide","t.cards":"Card album","b.newchat":"New chat","t.embassies":"Embassies in Egypt","t.govs":"Governorates","b.start":"Start","b.continue":"Continue","b.retry":"Try again","b.cancel":"Cancel","b.confirm":"Confirm","b.notnow":"Not now","b.soon":"Soon","b.close":"Close","b.search":"Search"};
  var TR2 = {"fr":{"g.firsthour":"La première heure","t.firsthour":"La première heure après l'atterrissage","t.tickets":"Prix officiels des billets","t.chat":"Historique des discussions","t.map":"Carte","t.plan":"Planifie ta journée","t.places":"Lieux à visiter","t.hotels":"Hôtels et restaurants","t.food":"Cuisine égyptienne","t.drinks":"Boissons","t.traditions":"Traditions et savoir-vivre","t.prayer":"Heures de prière","t.history":"Histoire","t.phrases":"Expressions égyptiennes","t.currency":"Monnaie égyptienne","t.emergency":"Urgences","b.share":"Partager l'appli","t.sim":"SIM et internet","t.tips":"Pourboires et arnaques","t.fun":"Lieux et loisirs","t.ancient":"Égyptien ancien","t.ancientlang":"Langue égyptienne ancienne","t.transport":"Se déplacer en Égypte","t.airports":"Aéroports d'Égypte","t.random":"Info au hasard","t.quiz":"Quiz d'histoire","t.notif":"Notifications","t.itin":"Itinéraires prêts","t.fooddrinks":"Manger et boire","t.visa":"Guide visa Égypte","t.cards":"Album de cartes","b.newchat":"Nouvelle discussion","t.embassies":"Ambassades en Égypte","t.govs":"Gouvernorats","b.start":"Commencer","b.continue":"Continuer","b.retry":"Réessayer","b.cancel":"Annuler","b.confirm":"Confirmer","b.notnow":"Pas maintenant","b.soon":"Bientôt","b.close":"Fermer","b.search":"Rechercher"},"de":{"g.firsthour":"Die erste Stunde","t.firsthour":"Die erste Stunde nach der Landung","t.tickets":"Offizielle Ticketpreise","t.chat":"Chatverlauf","t.map":"Karte","t.plan":"Plane deinen Tag","t.places":"Sehenswürdigkeiten","t.hotels":"Hotels und Restaurants","t.food":"Ägyptisches Essen","t.drinks":"Getränke","t.traditions":"Traditionen und Umgangsformen","t.prayer":"Gebetszeiten","t.history":"Geschichte","t.phrases":"Ägyptische Redewendungen","t.currency":"Ägyptische Währung","t.emergency":"Notfall","b.share":"App teilen","t.sim":"SIM und Internet","t.tips":"Trinkgeld und Abzocke","t.fun":"Orte und Freizeit","t.ancient":"Altägyptisch","t.ancientlang":"Altägyptische Sprache","t.transport":"Unterwegs in Ägypten","t.airports":"Flughäfen in Ägypten","t.random":"Zufälliger Fakt","t.quiz":"Geschichtsquiz","t.notif":"Mitteilungen","t.itin":"Fertige Routen","t.fooddrinks":"Essen und Trinken","t.visa":"Visum-Guide Ägypten","t.cards":"Kartenalbum","b.newchat":"Neuer Chat","t.embassies":"Botschaften in Ägypten","t.govs":"Gouvernorate","b.start":"Loslegen","b.continue":"Weiter","b.retry":"Nochmal versuchen","b.cancel":"Abbrechen","b.confirm":"Bestätigen","b.notnow":"Nicht jetzt","b.soon":"Bald","b.close":"Schließen","b.search":"Suchen"},"es":{"g.firsthour":"La primera hora","t.firsthour":"La primera hora tras aterrizar","t.tickets":"Precios oficiales de entradas","t.chat":"Historial de chats","t.map":"Mapa","t.plan":"Planifica tu día","t.places":"Lugares que visitar","t.hotels":"Hoteles y restaurantes","t.food":"Comida egipcia","t.drinks":"Bebidas","t.traditions":"Tradiciones y modales","t.prayer":"Horarios de oración","t.history":"Historia","t.phrases":"Frases egipcias","t.currency":"Moneda egipcia","t.emergency":"Emergencias","b.share":"Compartir la app","t.sim":"SIM e internet","t.tips":"Propinas y estafas","t.fun":"Lugares y ocio","t.ancient":"Egipcio antiguo","t.ancientlang":"Lengua egipcia antigua","t.transport":"Moverse por Egipto","t.airports":"Aeropuertos de Egipto","t.random":"Dato al azar","t.quiz":"Quiz de historia","t.notif":"Notificaciones","t.itin":"Itinerarios listos","t.fooddrinks":"Comer y beber","t.visa":"Guía de visado de Egipto","t.cards":"Álbum de cartas","b.newchat":"Chat nuevo","t.embassies":"Embajadas en Egipto","t.govs":"Gobernaciones","b.start":"Empezar","b.continue":"Continuar","b.retry":"Reintentar","b.cancel":"Cancelar","b.confirm":"Confirmar","b.notnow":"Ahora no","b.soon":"Pronto","b.close":"Cerrar","b.search":"Buscar"},"it":{"g.firsthour":"La prima ora","t.firsthour":"La prima ora dopo l'atterraggio","t.tickets":"Prezzi ufficiali dei biglietti","t.chat":"Cronologia chat","t.map":"Mappa","t.plan":"Organizza la giornata","t.places":"Luoghi da visitare","t.hotels":"Hotel e ristoranti","t.food":"Cucina egiziana","t.drinks":"Bevande","t.traditions":"Tradizioni e buone maniere","t.prayer":"Orari di preghiera","t.history":"Storia","t.phrases":"Frasi egiziane","t.currency":"Moneta egiziana","t.emergency":"Emergenze","b.share":"Condividi l'app","t.sim":"SIM e internet","t.tips":"Mance e truffe","t.fun":"Luoghi e svago","t.ancient":"Egizio antico","t.ancientlang":"Lingua egizia antica","t.transport":"Muoversi in Egitto","t.airports":"Aeroporti d'Egitto","t.random":"Curiosità","t.quiz":"Quiz di storia","t.notif":"Notifiche","t.itin":"Itinerari pronti","t.fooddrinks":"Cibo e bevande","t.visa":"Guida visto Egitto","t.cards":"Album di carte","b.newchat":"Nuova chat","t.embassies":"Ambasciate in Egitto","t.govs":"Governatorati","b.start":"Inizia","b.continue":"Continua","b.retry":"Riprova","b.cancel":"Annulla","b.confirm":"Conferma","b.notnow":"Non ora","b.soon":"Presto","b.close":"Chiudi","b.search":"Cerca"},"pt":{"g.firsthour":"A primeira hora","t.firsthour":"A primeira hora depois de aterrar","t.tickets":"Preços oficiais dos bilhetes","t.chat":"Histórico de conversas","t.map":"Mapa","t.plan":"Planeia o teu dia","t.places":"Lugares para visitar","t.hotels":"Hotéis e restaurantes","t.food":"Comida egípcia","t.drinks":"Bebidas","t.traditions":"Tradições e boas maneiras","t.prayer":"Horários de oração","t.history":"História","t.phrases":"Frases egípcias","t.currency":"Moeda egípcia","t.emergency":"Emergências","b.share":"Partilhar a app","t.sim":"SIM e internet","t.tips":"Gorjetas e burlas","t.fun":"Lugares e lazer","t.ancient":"Egípcio antigo","t.ancientlang":"Língua egípcia antiga","t.transport":"Mover-se no Egito","t.airports":"Aeroportos do Egito","t.random":"Curiosidade","t.quiz":"Quiz de história","t.notif":"Notificações","t.itin":"Roteiros prontos","t.fooddrinks":"Comer e beber","t.visa":"Guia de visto do Egito","t.cards":"Álbum de cartas","b.newchat":"Nova conversa","t.embassies":"Embaixadas no Egito","t.govs":"Governorados","b.start":"Começar","b.continue":"Continuar","b.retry":"Tentar de novo","b.cancel":"Cancelar","b.confirm":"Confirmar","b.notnow":"Agora não","b.soon":"Em breve","b.close":"Fechar","b.search":"Procurar"},"nl":{"g.firsthour":"Het eerste uur","t.firsthour":"Het eerste uur na de landing","t.tickets":"Officiële ticketprijzen","t.chat":"Chatgeschiedenis","t.map":"Kaart","t.plan":"Plan je dag","t.places":"Plekken om te bezoeken","t.hotels":"Hotels en restaurants","t.food":"Egyptisch eten","t.drinks":"Drinks","t.traditions":"Tradities en omgangsvormen","t.prayer":"Gebedstijden","t.history":"Geschiedenis","t.phrases":"Egyptische uitdrukkingen","t.currency":"Egyptische munteenheid","t.emergency":"Noodgevallen","b.share":"Deel de app","t.sim":"SIM en internet","t.tips":"Fooien en oplichting","t.fun":"Plekken en plezier","t.ancient":"Oudegyptisch","t.ancientlang":"Oudegyptische taal","t.transport":"Reizen in Egypte","t.airports":"Luchthavens van Egypte","t.random":"Willekeurig weetje","t.quiz":"Geschiedenisquiz","t.notif":"Meldingen","t.itin":"Kant-en-klare routes","t.fooddrinks":"Eten en drinken","t.visa":"Visumgids Egypte","t.cards":"Kaartalbum","b.newchat":"Nieuwe chat","t.embassies":"Ambassades in Egypte","t.govs":"Gouvernementen","b.start":"Beginnen","b.continue":"Doorgaan","b.retry":"Opnieuw proberen","b.cancel":"Annuleren","b.confirm":"Bevestigen","b.notnow":"Niet nu","b.soon":"Binnenkort","b.close":"Sluiten","b.search":"Zoeken"},"sv":{"g.firsthour":"Den första timmen","t.firsthour":"Den första timmen efter landning","t.tickets":"Officiella biljettpriser","t.chat":"Chatthistorik","t.map":"Karta","t.plan":"Planera din dag","t.places":"Platser att besöka","t.hotels":"Hotell och restauranger","t.food":"Egyptisk mat","t.drinks":"Drycker","t.traditions":"Traditioner och seder","t.prayer":"Bönetider","t.history":"Historia","t.phrases":"Egyptiska fraser","t.currency":"Egyptisk valuta","t.emergency":"Nödläge","b.share":"Dela appen","t.sim":"SIM och internet","t.tips":"Dricks och blåsningar","t.fun":"Platser och nöje","t.ancient":"Fornegyptiska","t.ancientlang":"Fornegyptiskt språk","t.transport":"Ta sig runt i Egypten","t.airports":"Egyptens flygplatser","t.random":"Slumpmässig fakta","t.quiz":"Historiequiz","t.notif":"Aviseringar","t.itin":"Färdiga resor","t.fooddrinks":"Mat och dryck","t.visa":"Visumguide Egypten","t.cards":"Kortalbum","b.newchat":"Ny chatt","t.embassies":"Ambassader i Egypten","t.govs":"Guvernement","b.start":"Börja","b.continue":"Fortsätt","b.retry":"Försök igen","b.cancel":"Avbryt","b.confirm":"Bekräfta","b.notnow":"Inte nu","b.soon":"Snart","b.close":"Stäng","b.search":"Sök"},"ru":{"g.firsthour":"Первый час","t.firsthour":"Первый час после посадки","t.tickets":"Официальные цены билетов","t.chat":"История чатов","t.map":"Карта","t.plan":"Спланируй день","t.places":"Места для посещения","t.hotels":"Отели и рестораны","t.food":"Египетская еда","t.drinks":"Напитки","t.traditions":"Традиции и этикет","t.prayer":"Время молитв","t.history":"История","t.phrases":"Египетские фразы","t.currency":"Египетская валюта","t.emergency":"Экстренные случаи","b.share":"Поделиться приложением","t.sim":"SIM и интернет","t.tips":"Чаевые и разводы","t.fun":"Места и развлечения","t.ancient":"Древний Египет","t.ancientlang":"Древнеегипетский язык","t.transport":"Как передвигаться в Египте","t.airports":"Аэропорты Египта","t.random":"Случайный факт","t.quiz":"Викторина по истории","t.notif":"Уведомления","t.itin":"Готовые маршруты","t.fooddrinks":"Еда и напитки","t.visa":"Виза в Египет","t.cards":"Альбом карточек","b.newchat":"Новый чат","t.embassies":"Посольства в Египте","t.govs":"Провинции","b.start":"Начать","b.continue":"Продолжить","b.retry":"Ещё раз","b.cancel":"Отмена","b.confirm":"Подтвердить","b.notnow":"Не сейчас","b.soon":"Скоро","b.close":"Закрыть","b.search":"Поиск"},"uk":{"g.firsthour":"Перша година","t.firsthour":"Перша година після прильоту","t.tickets":"Офіційні ціни квитків","t.chat":"Історія чатів","t.map":"Карта","t.plan":"Сплануй свій день","t.places":"Місця для відвідування","t.hotels":"Готелі та ресторани","t.food":"Єгипетська їжа","t.drinks":"Напої","t.traditions":"Традиції та етикет","t.prayer":"Час молитов","t.history":"Історія","t.phrases":"Єгипетські фрази","t.currency":"Єгипетська валюта","t.emergency":"Надзвичайні ситуації","b.share":"Поділитися застосунком","t.sim":"SIM та інтернет","t.tips":"Чайові та шахраї","t.fun":"Місця та розваги","t.ancient":"Стародавній Єгипет","t.ancientlang":"Давньоєгипетська мова","t.transport":"Як пересуватися Єгиптом","t.airports":"Аеропорти Єгипту","t.random":"Випадковий факт","t.quiz":"Вікторина з історії","t.notif":"Сповіщення","t.itin":"Готові маршрути","t.fooddrinks":"Їжа та напої","t.visa":"Віза до Єгипту","t.cards":"Альбом карток","b.newchat":"Новий чат","t.embassies":"Посольства в Єгипті","t.govs":"Провінції","b.start":"Почати","b.continue":"Продовжити","b.retry":"Спробувати ще","b.cancel":"Скасувати","b.confirm":"Підтвердити","b.notnow":"Не зараз","b.soon":"Скоро","b.close":"Закрити","b.search":"Пошук"},"pl":{"g.firsthour":"Pierwsza godzina","t.firsthour":"Pierwsza godzina po przylocie","t.tickets":"Oficjalne ceny biletów","t.chat":"Historia czatów","t.map":"Mapa","t.plan":"Zaplanuj dzień","t.places":"Miejsca do zwiedzania","t.hotels":"Hotele i restauracje","t.food":"Egipskie jedzenie","t.drinks":"Napoje","t.traditions":"Tradycje i obyczaje","t.prayer":"Godziny modlitw","t.history":"Historia","t.phrases":"Egipskie zwroty","t.currency":"Waluta Egiptu","t.emergency":"Nagłe wypadki","b.share":"Udostępnij aplikację","t.sim":"SIM i internet","t.tips":"Napiwki i oszustwa","t.fun":"Miejsca i rozrywka","t.ancient":"Starożytny Egipt","t.ancientlang":"Język staroegipski","t.transport":"Poruszanie się po Egipcie","t.airports":"Lotniska w Egipcie","t.random":"Losowa ciekawostka","t.quiz":"Quiz z historii","t.notif":"Powiadomienia","t.itin":"Gotowe trasy","t.fooddrinks":"Jedzenie i picie","t.visa":"Wiza do Egiptu","t.cards":"Album kart","b.newchat":"Nowy czat","t.embassies":"Ambasady w Egipcie","t.govs":"Gubernatorstwa","b.start":"Zacznij","b.continue":"Kontynuuj","b.retry":"Spróbuj ponownie","b.cancel":"Anuluj","b.confirm":"Potwierdź","b.notnow":"Nie teraz","b.soon":"Wkrótce","b.close":"Zamknij","b.search":"Szukaj"},"cs":{"g.firsthour":"První hodina","t.firsthour":"První hodina po přistání","t.tickets":"Oficiální ceny vstupenek","t.chat":"Historie chatů","t.map":"Mapa","t.plan":"Naplánuj si den","t.places":"Místa k návštěvě","t.hotels":"Hotely a restaurace","t.food":"Egyptské jídlo","t.drinks":"Nápoje","t.traditions":"Tradice a etiketa","t.prayer":"Časy modliteb","t.history":"Historie","t.phrases":"Egyptské fráze","t.currency":"Egyptská měna","t.emergency":"Nouzové situace","b.share":"Sdílet aplikaci","t.sim":"SIM a internet","t.tips":"Spropitné a podvody","t.fun":"Místa a zábava","t.ancient":"Starověký Egypt","t.ancientlang":"Starověká egyptština","t.transport":"Pohyb po Egyptě","t.airports":"Letiště v Egyptě","t.random":"Náhodný fakt","t.quiz":"Kvíz z historie","t.notif":"Oznámení","t.itin":"Hotové itineráře","t.fooddrinks":"Jídlo a pití","t.visa":"Vízový průvodce Egyptem","t.cards":"Album karet","b.newchat":"Nový chat","t.embassies":"Ambasády v Egyptě","t.govs":"Guvernoráty","b.start":"Začít","b.continue":"Pokračovat","b.retry":"Zkusit znovu","b.cancel":"Zrušit","b.confirm":"Potvrdit","b.notnow":"Teď ne","b.soon":"Brzy","b.close":"Zavřít","b.search":"Hledat"},"el":{"g.firsthour":"Η πρώτη ώρα","t.firsthour":"Η πρώτη ώρα μετά την προσγείωση","t.tickets":"Επίσημες τιμές εισιτηρίων","t.chat":"Ιστορικό συνομιλιών","t.map":"Χάρτης","t.plan":"Σχεδίασε τη μέρα σου","t.places":"Μέρη για επίσκεψη","t.hotels":"Ξενοδοχεία και εστιατόρια","t.food":"Αιγυπτιακό φαγητό","t.drinks":"Ποτά","t.traditions":"Παραδόσεις και τρόποι","t.prayer":"Ώρες προσευχής","t.history":"Ιστορία","t.phrases":"Αιγυπτιακές φράσεις","t.currency":"Αιγυπτιακό νόμισμα","t.emergency":"Έκτακτη ανάγκη","b.share":"Μοιράσου την εφαρμογή","t.sim":"SIM και ίντερνετ","t.tips":"Φιλοδωρήματα και απάτες","t.fun":"Μέρη και διασκέδαση","t.ancient":"Αρχαία Αίγυπτος","t.ancientlang":"Αρχαία αιγυπτιακή γλώσσα","t.transport":"Μετακινήσεις στην Αίγυπτο","t.airports":"Αεροδρόμια της Αιγύπτου","t.random":"Τυχαίο γεγονός","t.quiz":"Κουίζ ιστορίας","t.notif":"Ειδοποιήσεις","t.itin":"Έτοιμες διαδρομές","t.fooddrinks":"Φαγητό και ποτό","t.visa":"Οδηγός βίζας Αιγύπτου","t.cards":"Άλμπουμ καρτών","b.newchat":"Νέα συνομιλία","t.embassies":"Πρεσβείες στην Αίγυπτο","t.govs":"Κυβερνεία","b.start":"Ξεκίνα","b.continue":"Συνέχεια","b.retry":"Δοκίμασε ξανά","b.cancel":"Άκυρο","b.confirm":"Επιβεβαίωση","b.notnow":"Όχι τώρα","b.soon":"Σύντομα","b.close":"Κλείσιμο","b.search":"Αναζήτηση"},"tr":{"g.firsthour":"İlk saat","t.firsthour":"İndikten sonraki ilk saat","t.tickets":"Resmi bilet fiyatları","t.chat":"Sohbet geçmişi","t.map":"Harita","t.plan":"Gününü planla","t.places":"Gezilecek yerler","t.hotels":"Otel ve restoranlar","t.food":"Mısır yemekleri","t.drinks":"İçecekler","t.traditions":"Gelenekler ve görgü","t.prayer":"Namaz vakitleri","t.history":"Tarih","t.phrases":"Mısırca ifadeler","t.currency":"Mısır para birimi","t.emergency":"Acil durum","b.share":"Uygulamayı paylaş","t.sim":"SIM ve internet","t.tips":"Bahşiş ve tuzaklar","t.fun":"Yerler ve eğlence","t.ancient":"Antik Mısır","t.ancientlang":"Antik Mısır dili","t.transport":"Mısır'da ulaşım","t.airports":"Mısır havalimanları","t.random":"Rastgele bilgi","t.quiz":"Tarih testi","t.notif":"Bildirimler","t.itin":"Hazır rotalar","t.fooddrinks":"Yeme içme","t.visa":"Mısır vize rehberi","t.cards":"Kart albümü","b.newchat":"Yeni sohbet","t.embassies":"Mısır'daki büyükelçilikler","t.govs":"Valilikler","b.start":"Başla","b.continue":"Devam","b.retry":"Tekrar dene","b.cancel":"İptal","b.confirm":"Onayla","b.notnow":"Şimdi değil","b.soon":"Yakında","b.close":"Kapat","b.search":"Ara"},"zh":{"g.firsthour":"第一小时","t.firsthour":"落地后的第一小时","t.tickets":"官方门票价格","t.chat":"聊天记录","t.map":"地图","t.plan":"规划你的一天","t.places":"必去景点","t.hotels":"酒店和餐厅","t.food":"埃及美食","t.drinks":"饮品","t.traditions":"传统与礼仪","t.prayer":"礼拜时间","t.history":"历史","t.phrases":"埃及常用语","t.currency":"埃及货币","t.emergency":"紧急情况","b.share":"分享应用","t.sim":"电话卡和网络","t.tips":"小费与防骗","t.fun":"玩乐去处","t.ancient":"古埃及","t.ancientlang":"古埃及语","t.transport":"在埃及出行","t.airports":"埃及机场","t.random":"随机知识","t.quiz":"历史问答","t.notif":"通知","t.itin":"现成行程","t.fooddrinks":"吃喝","t.visa":"埃及签证指南","t.cards":"卡牌相册","b.newchat":"新对话","t.embassies":"驻埃及大使馆","t.govs":"省份","b.start":"开始","b.continue":"继续","b.retry":"重试","b.cancel":"取消","b.confirm":"确认","b.notnow":"现在不用","b.soon":"即将推出","b.close":"关闭","b.search":"搜索"},"ja":{"g.firsthour":"最初の1時間","t.firsthour":"到着後すぐの1時間","t.tickets":"公式チケット料金","t.chat":"チャット履歴","t.map":"地図","t.plan":"1日を計画","t.places":"見どころ","t.hotels":"ホテルとレストラン","t.food":"エジプト料理","t.drinks":"飲み物","t.traditions":"習慣とマナー","t.prayer":"礼拝時刻","t.history":"歴史","t.phrases":"エジプトのフレーズ","t.currency":"エジプトの通貨","t.emergency":"緊急時","b.share":"アプリを共有","t.sim":"SIMとインターネット","t.tips":"チップと詐欺","t.fun":"観光と遊び","t.ancient":"古代エジプト","t.ancientlang":"古代エジプト語","t.transport":"エジプトでの移動","t.airports":"エジプトの空港","t.random":"ランダム豆知識","t.quiz":"歴史クイズ","t.notif":"通知","t.itin":"おすすめ行程","t.fooddrinks":"食事と飲み物","t.visa":"エジプトのビザガイド","t.cards":"カードアルバム","b.newchat":"新しいチャット","t.embassies":"在エジプト大使館","t.govs":"県","b.start":"はじめる","b.continue":"続ける","b.retry":"もう一度","b.cancel":"キャンセル","b.confirm":"確認","b.notnow":"今はしない","b.soon":"近日公開","b.close":"閉じる","b.search":"検索"},"ko":{"g.firsthour":"첫 한 시간","t.firsthour":"도착 후 첫 한 시간","t.tickets":"공식 입장권 가격","t.chat":"채팅 기록","t.map":"지도","t.plan":"하루 계획","t.places":"가볼 만한 곳","t.hotels":"호텔과 식당","t.food":"이집트 음식","t.drinks":"음료","t.traditions":"전통과 예절","t.prayer":"예배 시간","t.history":"역사","t.phrases":"이집트 회화","t.currency":"이집트 화폐","t.emergency":"긴급 상황","b.share":"앱 공유","t.sim":"SIM과 인터넷","t.tips":"팁과 사기","t.fun":"놀거리","t.ancient":"고대 이집트","t.ancientlang":"고대 이집트어","t.transport":"이집트에서 이동하기","t.airports":"이집트 공항","t.random":"랜덤 상식","t.quiz":"역사 퀴즈","t.notif":"알림","t.itin":"추천 일정","t.fooddrinks":"음식과 음료","t.visa":"이집트 비자 안내","t.cards":"카드 앨범","b.newchat":"새 채팅","t.embassies":"이집트 대사관","t.govs":"주","b.start":"시작","b.continue":"계속","b.retry":"다시 시도","b.cancel":"취소","b.confirm":"확인","b.notnow":"나중에","b.soon":"곧 공개","b.close":"닫기","b.search":"검색"},"hi":{"g.firsthour":"पहला घंटा","t.firsthour":"उतरने के बाद का पहला घंटा","t.tickets":"आधिकारिक टिकट दाम","t.chat":"चैट इतिहास","t.map":"नक्शा","t.plan":"अपना दिन प्लान करें","t.places":"घूमने की जगहें","t.hotels":"होटल और रेस्टोरेंट","t.food":"मिस्री खाना","t.drinks":"पेय","t.traditions":"रीति-रिवाज","t.prayer":"नमाज़ के समय","t.history":"इतिहास","t.phrases":"मिस्री वाक्य","t.currency":"मिस्र की मुद्रा","t.emergency":"आपात स्थिति","b.share":"ऐप शेयर करें","t.sim":"सिम और इंटरनेट","t.tips":"टिप और ठगी","t.fun":"जगहें और मज़ा","t.ancient":"प्राचीन मिस्र","t.ancientlang":"प्राचीन मिस्री भाषा","t.transport":"मिस्र में घूमना","t.airports":"मिस्र के एयरपोर्ट","t.random":"कोई भी रोचक बात","t.quiz":"इतिहास क्विज़","t.notif":"सूचनाएँ","t.itin":"तैयार यात्रा योजनाएँ","t.fooddrinks":"खाना-पीना","t.visa":"मिस्र वीज़ा गाइड","t.cards":"कार्ड एल्बम","b.newchat":"नई चैट","t.embassies":"मिस्र में दूतावास","t.govs":"प्रांत","b.start":"शुरू करें","b.continue":"जारी रखें","b.retry":"फिर कोशिश करें","b.cancel":"रद्द करें","b.confirm":"पक्का करें","b.notnow":"अभी नहीं","b.soon":"जल्द","b.close":"बंद करें","b.search":"खोजें"},"id":{"g.firsthour":"Jam pertama","t.firsthour":"Jam pertama setelah mendarat","t.tickets":"Harga tiket resmi","t.chat":"Riwayat obrolan","t.map":"Peta","t.plan":"Rencanakan harimu","t.places":"Tempat wisata","t.hotels":"Hotel dan restoran","t.food":"Makanan Mesir","t.drinks":"Minuman","t.traditions":"Tradisi dan tata krama","t.prayer":"Waktu salat","t.history":"Sejarah","t.phrases":"Frasa Mesir","t.currency":"Mata uang Mesir","t.emergency":"Darurat","b.share":"Bagikan aplikasi","t.sim":"SIM dan internet","t.tips":"Tip dan penipuan","t.fun":"Tempat dan hiburan","t.ancient":"Mesir Kuno","t.ancientlang":"Bahasa Mesir Kuno","t.transport":"Transportasi di Mesir","t.airports":"Bandara Mesir","t.random":"Fakta acak","t.quiz":"Kuis sejarah","t.notif":"Notifikasi","t.itin":"Itinerary siap pakai","t.fooddrinks":"Makan dan minum","t.visa":"Panduan visa Mesir","t.cards":"Album kartu","b.newchat":"Obrolan baru","t.embassies":"Kedutaan di Mesir","t.govs":"Provinsi","b.start":"Mulai","b.continue":"Lanjut","b.retry":"Coba lagi","b.cancel":"Batal","b.confirm":"Konfirmasi","b.notnow":"Nanti saja","b.soon":"Segera","b.close":"Tutup","b.search":"Cari"}};

  var M2 = null;
  function build2() {
    if (M2) return M2;
    M2 = {};
    var lg, k, m;
    for (lg in TR2) {
      if (!TR2.hasOwnProperty(lg)) continue;
      m = {};
      for (k in TR2[lg]) if (TR2[lg].hasOwnProperty(k) && KEYS2[k]) m[KEYS2[k].toLowerCase()] = TR2[lg][k];
      M2[lg] = m;
    }
    return M2;
  }
  function split2(s) {
    s = String(s).replace(/\s+/g, " ").trim();
    var i = 0, re = /[0-9A-Za-z\u00C0-\u024F\u0370-\u03FF\u0400-\u04FF\u0590-\u05FF\u0600-\u06FF\u0900-\u097F\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/;
    while (i < s.length && !re.test(s.charAt(i))) i++;
    return { pre: s.slice(0, i), body: s.slice(i) };
  }
  var SKIPT = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, CODE: 1 };
  function ui2pass() {
    if (window.__i20) return;
    var lg = lang();
    if (lg === "ar" || lg === "en" || !document.body) return;
    var m = build2()[lg];
    if (!m) return;
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n, arr = [], i;
    while ((n = tw.nextNode())) {
      var par = n.parentNode;
      if (par && !SKIPT[par.tagName]) arr.push(n);
    }
    for (i = 0; i < arr.length; i++) {
      var t = arr[i].nodeValue;
      if (!t || !t.trim()) continue;
      var sp = split2(t), k = sp.body.toLowerCase();
      if (m[k] && sp.pre + m[k] !== t) arr[i].nodeValue = sp.pre + m[k];
    }
  }
  var t2 = null;
  function sched2() {
    if (t2) return;
    t2 = setTimeout(function () { t2 = null; try { ui2pass(); } catch (e) {} }, 250);
  }
  var pending = null;
  function schedule() {
    if (pending) return;
    pending = setTimeout(function () { pending = null; try { walk(); } catch (e) {} }, 120);
  }
  function boot() {
    try { nuke(); } catch (e) {}
    loadLang();
    schedule();
    try { new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
    setInterval(schedule, 1200);
    try { ui2pass(); } catch (e) {}
    setInterval(sched2, 2000);
    setTimeout(wxgeo, 1200);
    setInterval(wxkeep, 2500);
    try { new MutationObserver(sched2).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  var WXC = { cairo: [30.0444, 31.2357], alex: [31.2001, 29.9187], luxor: [25.6872, 32.6396], aswan: [24.0889, 32.8998], qena: [26.1551, 32.716], sinai: [28.5556, 33.9761], newvalley: [25.5173, 29.4666], siwa: [29.2032, 25.5195] };
  var WXN = { cairo: "القاهرة", alex: "الإسكندرية", luxor: "الأقصر", aswan: "أسوان", qena: "قنا", sinai: "سانت كاترين", newvalley: "الواحات", siwa: "سيوة" };
  var wxn = null, wxt = null, wxuntil = 0, wxdone = 0;

  function wxlang() {
    try { return localStorage.getItem("m2lang") || localStorage.getItem("lang") || "ar"; } catch (e) { return "ar"; }
  }
  function wxdig(v) {
    var s = String(v);
    if (wxlang() === "ar") s = s.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; });
    return s;
  }
  function wxnear(lat, lon) {
    var best = "cairo", bd = 1e9;
    for (var k in WXC) {
      var c = WXC[k];
      var dy = (lat - c[0]) * 111, dx = (lon - c[1]) * 111 * Math.cos(lat * Math.PI / 180);
      var d = Math.sqrt(dy * dy + dx * dx);
      if (d < bd) { bd = d; best = k; }
    }
    return best;
  }
  function wxrender() {
    if (!wxn || typeof wxt !== "number" || isNaN(wxt)) return;
    var ids = ["m2wxv", "m2wxTop"];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (!el) continue;
      var want = wxn + " · " + wxdig(Math.round(wxt)) + "°";
      if ((el.textContent || "").trim() === want) continue;
      el.textContent = "";
      el.appendChild(document.createTextNode(wxn + " · "));
      var sp = document.createElement("span");
      sp.setAttribute("dir", "ltr");
      sp.style.unicodeBidi = "isolate";
      sp.textContent = wxdig(Math.round(wxt)) + "°";
      el.appendChild(sp);
    }
  }
  function wxkeep() {
    if (!wxuntil) return;
    if (Date.now() > wxuntil) { wxuntil = 0; return; }
    wxrender();
  }
  function wxgeo() {
    try {
      if (wxdone || !navigator.geolocation) return;
      wxdone = 1;
      navigator.geolocation.getCurrentPosition(function (p) {
        try {
          var lat = p.coords.latitude, lon = p.coords.longitude;
          var near = wxnear(lat, lon);
          var ar = wxlang() === "ar";
          try { localStorage.setItem("m2wx_city", near); } catch (e) {}
          if (!wxn) wxn = ar ? WXN[near] : near;
          wxuntil = Date.now() + 180000;
          fetch("https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current=temperature_2m&timezone=Africa%2FCairo")
            .then(function (r) { return r.json(); })
            .then(function (j) {
              var t = j && j.current && j.current.temperature_2m;
              if (typeof t === "number") { wxt = t; wxrender(); }
            })
            .catch(function () {});
          fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" + lat + "&longitude=" + lon + "&localityLanguage=" + (ar ? "ar" : "en"))
            .then(function (r) { return r.json(); })
            .then(function (j) {
              var nm = j && (j.city || j.locality || j.principalSubdivision);
              if (nm && String(nm).trim()) { wxn = String(nm).trim(); wxrender(); }
            })
            .catch(function () {});
        } catch (e) {}
      }, function () {}, { enableHighAccuracy: false, timeout: 9000, maximumAge: 600000 });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* --- header fit: keeps the language button, the title and the weather chip inside the screen --- */
(function () {
  if (window.__m2hdr) return;
  window.__m2hdr = 1;
  var CSS = "#h4head{overflow:hidden!important}"
    + "#h4top{position:absolute!important;top:11px!important;left:112px!important;height:32px!important;display:flex!important;align-items:center!important;z-index:6!important;margin:0!important;padding:0!important;pointer-events:none!important}"
    + "#h4top>*{position:static!important;top:auto!important;right:auto!important;left:auto!important;margin:0!important;max-width:100%!important;pointer-events:auto!important}"
    + "#m2wxchip{display:none!important}"
    + "#h4t1{font-size:clamp(19px,6.6vw,24px)!important;line-height:1.18!important}";
  function lang() {
    try { return localStorage.getItem("lang") || "ar"; } catch (e) { return "ar"; }
  }
  function fixRow() {
    try {
      if (lang() !== "ar") return;
      var row = document.getElementById("m2trow");
      if (row && /audio\s*tour/i.test(row.textContent || "")) row.textContent = "جولة صوتية بالـGPS";
    } catch (e) {}
  }
  function apply() {
    var head = document.getElementById("h4head");
    if (!head) return;
    if (!document.getElementById("m2hdrfix")) {
      var st = document.createElement("style");
      st.id = "m2hdrfix";
      st.textContent = CSS;
      (document.head || document.documentElement).appendChild(st);
    }
    var top = document.getElementById("h4top");
    if (!top) { top = document.createElement("div"); top.id = "h4top"; head.appendChild(top); }
    var chip = document.getElementById("m2wxchip");
    if (chip && chip.parentNode !== top) top.appendChild(chip);
    var lb = document.getElementById("m2lang4btn");
    var bw = 110;
    if (lb) { var r = lb.getBoundingClientRect(); if (r.width > 0 && r.height > 0) bw = r.width; }
    var avail = Math.round(window.innerWidth - 112 - bw - 18);
    top.style.maxWidth = Math.max(0, avail) + "px";
    fixRow();
  }
  apply();
  window.addEventListener("resize", apply);
  new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
})();
