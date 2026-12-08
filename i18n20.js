/* i18n20.js - UI translation layer, 20 languages */

(function () {
  if (window.__i20) return;
  window.__i20 = 1;
  var L = ["ar", "en", "fr", "de", "es", "it", "pt", "ru", "tr", "zh", "ja", "ko", "hi", "id", "nl", "pl", "uk", "cs", "el", "sv"];
  var NAMES = {"ar": "العربية", "en": "English", "fr": "Français", "de": "Deutsch", "es": "Español", "it": "Italiano", "pt": "Português", "ru": "Русский", "tr": "Türkçe", "zh": "中文", "ja": "日本語", "ko": "한국어", "hi": "हिन्दी", "id": "Bahasa Indonesia", "nl": "Nederlands", "pl": "Polski", "uk": "Українська", "cs": "Čeština", "el": "Ελληνικά", "sv": "Svenska"};
  var ROWS = [
["العربية","Arabic","Arabe","Arabisch","","Arabo","","Арабский","","","","","","","","","","","",""],
["أهلا بك يا صديقي في مصر. أنا صديقك هنا لمساعدتك","Welcome, my friend, to Egypt! I'm here to help you, any time.","Bienvenue en Égypte, mon ami ! Je suis là pour vous aider, à tout moment.","Willkommen in Ägypten, mein Freund! Ich bin jederzeit für dich da.","","Benvenuto in Egitto, amico mio! Sono qui per aiutarti, in qualsiasi momento.","","Добро пожаловать в Египет, друг! Я здесь, чтобы помочь вам в любое время.","","","","","","","","","","","",""],
["ابدأ","Start","Commencer","Loslegen","","Inizia","","Начать","","","","","","","","","","","",""],
["اضغط على الدبوس لمعلومات المكان","Tap a pin for place details","Touchez une épingle pour les détails du lieu","Tippe auf eine Markierung für Ortsinfos","","Tocca un segnaposto per i dettagli del luogo","","Нажмите на метку, чтобы узнать о месте","","","","","","","","","","","",""],
["خريطة المدينة أوفلاين","Offline city map","Carte de la ville hors ligne","Offline-Stadtplan","","Mappa della città offline","","Офлайн-карта города","","","","","","","","","","","",""],
["نزّل المدينة وافتحها من غير نت","Download the city and open it without internet","Téléchargez la ville et ouvrez-la sans internet","Lade die Stadt herunter und öffne sie ohne Internet","","Scarica la città e aprila senza internet","","Скачайте город и открывайте без интернета","","","","","","","","","","","",""],
["➕ محادثة جديدة","➕ New chat","➕ Nouvelle conversation","➕ Neuer Chat","","➕ Nuova chat","","➕ Новый чат","","","","","","","","","","","",""],
["صاحبي المصري","My Egyptian Friend","Mon ami égyptien","Mein ägyptischer Freund","","Il mio amico egiziano","","Мой египетский друг","","","","","","","","","","","",""],
["☰ الأسئلة","☰ Questions","☰ Questions","☰ Fragen","","☰ Domande","","☰ Вопросы","","","","","","","","","","","",""],
["أسعار التذاكر الرسمية","Official ticket prices","Prix officiels des billets","Offizielle Ticketpreise","","Prezzi ufficiali dei biglietti","","Официальные цены на билеты","","","","","","","","","","","",""],
["أول ساعة","First hour","La première heure","Die erste Stunde","","La prima ora","","Первый час","","","","","","","","","","","",""],
["أول ساعة بعد الهبوط","The first hour after landing","La première heure après l'atterrissage","Die erste Stunde nach der Landung","","La prima ora dopo l'atterraggio","","Первый час после прилёта","","","","","","","","","","","",""],
["خطط يومك","Plan your day","Planifiez votre journée","Plane deinen Tag","","Pianifica la giornata","","Спланируйте день","","","","","","","","","","","",""],
["اختار الأماكن والوقت، وننزلها على تقويمك","Pick the places and times, then add them to your calendar","Choisissez les lieux et les horaires, puis ajoutez-les à votre calendrier","Wähle Orte und Zeiten und trage sie in deinen Kalender ein","","Scegli luoghi e orari, poi aggiungili al calendario","","Выберите места и время, и добавьте их в календарь","","","","","","","","","","","",""],
["سجل المحادثات","Chat history","Historique des conversations","Chatverlauf","","Cronologia chat","","История чатов","","","","","","","","","","","",""],
["الخريطة","Map","Carte","Karte","","Mappa","","Карта","","","","","","","","","","","",""],
["أماكن سياحية","Places to visit","Sites à visiter","Sehenswürdigkeiten","","Luoghi da visitare","","Достопримечательности","","","","","","","","","","","",""],
["فنادق ومطاعم","Hotels and restaurants","Hôtels et restaurants","Hotels und Restaurants","","Hotel e ristoranti","","Отели и рестораны","","","","","","","","","","","",""],
["الأكل المصري","Egyptian food","Cuisine égyptienne","Ägyptisches Essen","","Cucina egiziana","","Египетская еда","","","","","","","","","","","",""],
["المشروبات","Drinks","Boissons","Getränke","","Bevande","","Напитки","","","","","","","","","","","",""],
["التقاليد والآداب","Traditions and etiquette","Traditions et savoir-vivre","Traditionen und Etikette","","Tradizioni e buone maniere","","Традиции и этикет","","","","","","","","","","","",""],
["مواقيت الصلاة","Prayer times","Heures de prière","Gebetszeiten","","Orari di preghiera","","Время намаза","","","","","","","","","","","",""],
["عبارات مصرية","Egyptian phrases","Phrases égyptiennes","Ägyptische Sätze","","Frasi egiziane","","Египетские фразы","","","","","","","","","","","",""],
["العملات المصرية","Egyptian currency","Monnaie égyptienne","Ägyptische Währung","","Valuta egiziana","","Египетская валюта","","","","","","","","","","","",""],
["طوارئ","Emergency","Urgence","Notfall","","Emergenza","","Экстренная помощь","","","","","","","","","","","",""],
["🔗 شارك التطبيق","🔗 Share the app","🔗 Partager l'app","🔗 App teilen","","🔗 Condividi l'app","","🔗 Поделиться приложением","","","","","","","","","","","",""],
["اختار سؤال","Pick a question","Choisissez une question","Wähle eine Frage","","Scegli una domanda","","Выберите вопрос","","","","","","","","","","","",""],
["تذكرة الأهرامات بكام؟","How much is the Pyramids ticket?","Combien coûte le billet des pyramides ?","Was kostet das Pyramiden-Ticket?","","Quanto costa il biglietto delle piramidi?","","Сколько стоит билет к пирамидам?","","","","","","","","","","","",""],
["المتحف المصري الكبير بكام؟","How much is the Grand Egyptian Museum?","Combien coûte le Grand Musée égyptien ?","Was kostet das Große Ägyptische Museum?","","Quanto costa il Grande Museo Egizio?","","Сколько стоит Большой Египетский музей?","","","","","","","","","","","",""],
["أحسن وقت أزور فيه مصر؟","Best time to visit Egypt?","Quelle est la meilleure période pour visiter l'Égypte ?","Wann ist die beste Reisezeit für Ägypten?","","Qual è il periodo migliore per visitare l'Egitto?","","Когда лучше ехать в Египет?","","","","","","","","","","","",""],
["ألبس إيه في الزيارة؟","What should I wear?","Que faut-il porter ?","Was soll ich anziehen?","","Cosa devo indossare?","","Что надеть?","","","","","","","","","","","",""],
["أروح الأقصر وأسوان؟","Should I visit Luxor and Aswan?","Faut-il aller à Louxor et Assouan ?","Soll ich nach Luxor und Assuan fahren?","","Vale la pena andare a Luxor e Assuan?","","Стоит ли ехать в Луксор и Асуан?","","","","","","","","","","","",""],
["إيه أماكن الإسكندرية؟","What are the places in Alexandria?","Quels lieux voir à Alexandrie ?","Welche Orte gibt es in Alexandria?","","Quali luoghi vedere ad Alessandria?","","Какие места стоит увидеть в Александрии?","","","","","","","","","","","",""],
["تحب تعرف إيه عن مصر يا صاحبي؟","What would you like to know about Egypt, my friend?","Que voulez-vous savoir sur l'Égypte, mon ami ?","Was möchtest du über Ägypten wissen, mein Freund?","","Cosa vuoi sapere dell'Egitto, amico mio?","","Что бы вы хотели узнать о Египте, друг?","","","","","","","","","","","",""],
["صاحبي المصري - تم إنشاء هذا البرنامج باسم عبد الرحمن","My Egyptian Friend - Created by Abdulrhman","Mon ami égyptien - Créé par Abdulrhman","Mein ägyptischer Freund - Erstellt von Abdulrhman","","Il mio amico egiziano - Creato da Abdulrhman","","Мой египетский друг - Создано Абдулрахманом","","","","","","","","","","","",""],
["حدّد مكانك","Set your location","Indiquez votre position","Standort festlegen","","Indica la tua posizione","","Укажите ваше местоположение","","","","","","","","","","","",""],
["الكل","All","Tout","Alle","","Tutti","","Все","","","","","","","","","","","",""],
["لحد ٢٠٠٠ جنيه","Up to EGP 2000","Jusqu'à 2000 EGP","Bis 2000 EGP","","Fino a 2000 EGP","","До 2000 EGP","","","","","","","","","","","",""],
["لحد ٣٠٠٠ جنيه","Up to EGP 3000","Jusqu'à 3000 EGP","Bis 3000 EGP","","Fino a 3000 EGP","","До 3000 EGP","","","","","","","","","","","",""],
["لحد ٥٠٠٠ جنيه","Up to EGP 5000","Jusqu'à 5000 EGP","Bis 5000 EGP","","Fino a 5000 EGP","","До 5000 EGP","","","","","","","","","","","",""],
["يوم واحد بس","Day trips only","Excursions d'un jour","Nur Tagesausflüge","","Solo gite di un giorno","","Только однодневные поездки","","","","","","","","","","","",""],
["دليلك السياحي في مصر","Your tourist guide in Egypt","Votre guide touristique en Égypte","Dein Reiseführer für Ägypten","","La tua guida turistica in Egitto","","Ваш гид по Египту","","","","","","","","","","","",""],
["مرحباً بك في مصر، أنا صاحبك المصري..","Welcome to Egypt, I am your Egyptian friend..","Bienvenue en Égypte, je suis ton ami égyptien..","Willkommen in Ägypten, ich bin dein ägyptischer Freund..","","Benvenuto in Egitto, sono il tuo amico egiziano..","","Добро пожаловать в Египет, я твой египетский друг..","","","","","","","","","","","",""],
["كيف يمكنني مساعدتك اليوم؟","How can I help you today?","Comment puis-je vous aider aujourd'hui ?","Wie kann ich dir heute helfen?","","Come posso aiutarti oggi?","","Чем я могу помочь вам сегодня?","","","","","","","","","","","",""],
["خطط وبرامج","Plans and programs","Projets et programmes","Pläne und Programme","","Piani e programmi","","Планы и программы","","","","","","","","","","","",""],
["مصر زمان","Old Egypt","L'Égypte d'autrefois","Das alte Ägypten","","L'Egitto di una volta","","Древний Египет","","","","","","","","","","","",""],
["جولة صوتية بالـGPS","GPS audio tour","Visite audio GPS","GPS-Audiotour","","Tour audio GPS","","Аудиотур с GPS","","","","","","","","","","","",""],
["التسلية والألعاب","Fun and games","Jeux et divertissements","Spiele und Unterhaltung","","Giochi e divertimento","","Игры и развлечения","","","","","","","","","","","",""],
["اكتشف مصر","Discover Egypt","Découvrir l'Égypte","Entdecke Ägypten","","Scopri l'Egitto","","Откройте Египет","","","","","","","","","","","",""],
["معلومات مفيدة","Useful info","Infos utiles","Nützliche Infos","","Informazioni utili","","Полезная информация","","","","","","","","","","","",""],
["مسافر جوه مصر؟","Travelling inside Egypt?","Vous voyagez en Égypte ?","Unterwegs in Ägypten?","","In viaggio in Egitto?","","Путешествуете по Египту?","","","","","","","","","","","",""],
["المواصلات والأسعار وحاسبة السعر العادل","Transport, prices and the fair price calculator","Transports, tarifs et calculateur de prix juste","Transport, Preise und Fairpreis-Rechner","","Trasporti, prezzi e calcolatore del prezzo giusto","","Транспорт, цены и калькулятор честной цены","","","","","","","","","","","",""],
["طوارئ عاجلة","Emergency","Urgence immédiate","Dringender Notfall","","Emergenza urgente","","Срочная помощь","","","","","","","","","","","",""],
["الإسعاف ١٢٣ - شرطة السياحة ١٢٦","Ambulance 123 - Tourist police 126","Ambulance 123 - Police touristique 126","Notarzt 123 - Touristenpolizei 126","","Ambulanza 123 - Polizia turistica 126","","Скорая 123 - Туристическая полиция 126","","","","","","","","","","","",""],
["الإعدادات","Settings","Réglages","Einstellungen","","Impostazioni","","Настройки","","","","","","","","","","","",""],
["المفضلة","Favorites","Favoris","Favoriten","","Preferiti","","Избранное","","","","","","","","","","","",""],
["رحلاتي","My trips","Mes voyages","Meine Reisen","","I miei viaggi","","Мои поездки","","","","","","","","","","","",""],
["حسابي","My account","Mon compte","Mein Konto","","Il mio account","","Мой аккаунт","","","","","","","","","","","",""],
["إغلاق","Close","Fermer","Schließen","","Chiudi","","Закрыть","","","","","","","","","","","",""],
["المترجم","Translator","Traducteur","Übersetzer","","Traduttore","","Переводчик","","","","","","","","","","","",""],
["الرئيسية","Home","Accueil","Startseite","","Home","","Главная","","","","","","","","","","","",""],
["اختار اللغة","Choose language","Choisir la langue","Sprache wählen","","Scegli la lingua","","Выберите язык","","","","","","","","","","","",""],
["التطبيق بعشرين لغة","The app in twenty languages","L'app en vingt langues","Die App in zwanzig Sprachen","","L'app in venti lingue","","Приложение на двадцати языках","","","","","","","","","","","",""],
["غيوم متفرقة","Partly cloudy","Partiellement nuageux","Teils bewölkt","","Parzialmente nuvoloso","","Переменная облачность","","","","","","","","","","","",""],
["٧ أيام","7 days","7 jours","7 Tage","","7 giorni","","7 дней","","","","","","","","","","","",""],
["أسئلة","Questions","Questions","Fragen","","Domande","","Вопросы","","","","","","","","","","","",""],
["الأسئلة","Questions","Questions","Fragen","","Domande","","Вопросы","","","","","","","","","","","",""],
["شارك التطبيق","Share the app","Partager l'app","App teilen","","Condividi l'app","","Поделиться приложением","","","","","","","","","","","",""],
["أماكن وفسح","Places to go","Lieux et sorties","Orte und Ausflüge","","Luoghi e uscite","","Куда сходить","","","","","","","","","","","",""],
["شريحة ونت","SIM and internet","Carte SIM et internet","SIM und Internet","","SIM e internet","","Сим-карта и интернет","","","","","","","","","","","",""],
["بقشيش ونصب","Tips and scams","Pourboires et arnaques","Trinkgeld und Betrug","","Mance e truffe","","Чаевые и мошенничество","","","","","","","","","","","",""],
["حاسبة السعر العادل ›","Fair price calculator ›","Calculateur de prix juste ›","Fairpreis-Rechner ›","","Calcolatore del prezzo giusto ›","","Калькулятор честной цены ›","","","","","","","","","","","",""],
["قريب مني","Near me","Près de moi","In meiner Nähe","","Vicino a me","","Рядом со мной","","","","","","","","","","","",""],
["احفظ","Save","Enregistrer","Speichern","","Salva","","Сохранить","","","","","","","","","","","",""],
["شارك","Share","Partager","Teilen","","Condividi","","Поделиться","","","","","","","","","","","",""],
["اقرأ المزيد","Read more","Lire la suite","Weiterlesen","","Leggi di più","","Читать далее","","","","","","","","","","","",""],
["اتصل فوراً","Call now","Appeler maintenant","Jetzt anrufen","","Chiama ora","","Позвонить сейчас","","","","","","","","","","","",""],
["خطوط رسمية تانية","Other official lines","Autres numéros officiels","Weitere offizielle Nummern","","Altri numeri ufficiali","","Другие официальные линии","","","","","","","","","","","",""],
["الأقرب ليا","Nearest to me","Les plus proches","In meiner Nähe","","Più vicini a me","","Ближайшие","","","","","","","","","","","",""],
["تحويل العملات","Currency converter","Convertisseur de devises","Währungsrechner","","Convertitore di valuta","","Конвертер валют","","","","","","","","","","","",""],
["حاسبة البقشيش","Tip calculator","Calculateur de pourboire","Trinkgeld-Rechner","","Calcolatore di mancia","","Калькулятор чаевых","","","","","","","","","","","",""],
["مبلغ الفاتورة","Bill amount","Montant de l'addition","Rechnungsbetrag","","Totale conto","","Сумма счёта","","","","","","","","","","","",""],
["مبلغ البقشيش","Tip amount","Montant du pourboire","Trinkgeldbetrag","","Importo della mancia","","Сумма чаевых","","","","","","","","","","","",""],
["كاش ولا كارت","Cash or card","Espèces ou carte","Bargeld oder Karte","","Contanti o carta","","Наличные или карта","","","","","","","","","","","",""],
["جنيه مصري","Egyptian pound","Livre égyptienne","Ägyptisches Pfund","","Sterlina egiziana","","Египетский фунт","","","","","","","","","","","",""],
["دولار أمريكي","US dollar","Dollar américain","US-Dollar","","Dollaro americano","","Доллар США","","","","","","","","","","","",""],
["يورو","Euro","Euro","Euro","","Euro","","Евро","","","","","","","","","","","",""],
["جنيه إسترليني","British pound","Livre sterling","Britisches Pfund","","Sterlina britannica","","Британский фунт","","","","","","","","","","","",""],
["ريال سعودي","Saudi riyal","Riyal saoudien","Saudi-Riyal","","Riyal saudita","","Саудовский риял","","","","","","","","","","","",""],
["درهم إماراتي","UAE dirham","Dirham des Émirats","VAE-Dirham","","Dirham degli Emirati","","Дирхам ОАЭ","","","","","","","","","","","",""],
["دينار كويتي","Kuwaiti dinar","Dinar koweïtien","Kuwait-Dinar","","Dinaro kuwaitiano","","Кувейтский динар","","","","","","","","","","","",""],
["ليرة تركية","Turkish lira","Livre turque","Türkische Lira","","Lira turca","","Турецкая лира","","","","","","","","","","","",""],
["روبول روسي","Russian ruble","Rouble russe","Russischer Rubel","","Rublo russo","","Российский рубль","","","","","","","","","","","",""],
["روبلي روسي","Russian ruble","Rouble russe","Russischer Rubel","","Rublo russo","","Российский рубль","","","","","","","","","","","",""]
];

  function cur() {
    try { return localStorage.getItem('m2lang') || 'ar'; } catch (e) { return 'ar'; }
  }
  function norm(s) {
    return String(s).replace(/^[^0-9A-Za-z\u0600-\u06FF]+/, '').replace(/\s+/g, ' ').trim();
  }
  var MAP = null, MAPLANG = '';
  function build() {
    var c = cur(), idx = L.indexOf(c);
    if (idx < 1) return null;
    var m = {};
    for (var i = 0; i < ROWS.length; i++) {
      var r = ROWS[i], t = r[idx];
      if (!t) continue;
      if (r[0]) { m[r[0]] = t; m[norm(r[0])] = t; }
      if (r[1]) { m[r[1]] = t; m[norm(r[1])] = t; }
    }
    return m;
  }
  function hit(t) {
    if (!MAP) return null;
    var v = MAP[t];
    if (v) return v;
    var n = norm(t);
    return MAP[n] || null;
  }
  function applyAttrs() {
    var els = document.querySelectorAll('[placeholder],[title],[aria-label]');
    for (var i = 0; i < els.length; i++) {
      var e = els[i], a = ['placeholder', 'title', 'aria-label'];
      for (var j = 0; j < a.length; j++) {
        var v = e.getAttribute(a[j]);
        if (!v || v.length > 90) continue;
        var h = hit(v.trim());
        if (h && h !== v) e.setAttribute(a[j], h);
      }
    }
  }
  function applyChip() {
    var c = cur();
    var nm = NAMES[c];
    if (!nm) return;
    var ids = ['m2lang4btn'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && (el.textContent || '').trim() !== nm) el.textContent = nm;
    }
  }
  function walk() {
    if (!MAP) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var el = n.parentNode;
      if (!el) continue;
      var tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') continue;
      var raw = n.nodeValue;
      if (!raw) continue;
      var t = raw.trim();
      if (!t || t.length > 90) continue;
      var h = hit(t);
      if (h && h !== t) n.nodeValue = raw.replace(t, h);
    }
  }
  function all() { walk(); applyAttrs(); applyChip(); }
  function start() {
    var c = cur();
    if (c && c !== 'ar') {
      try {
        document.documentElement.lang = c;
        document.documentElement.dir = 'ltr';
        document.body.dir = 'ltr';
      } catch (e) {}
    }
    MAP = build();
    MAPLANG = c;
    if (!MAP) return;
    all();
    var t = null;
    var mo = new MutationObserver(function () {
      if (t) clearTimeout(t);
      t = setTimeout(function () { t = null; all(); }, 120);
    });
    try { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
    setTimeout(all, 800);
    setTimeout(all, 2000);
    window.addEventListener('load', function () { setTimeout(all, 300); });
  }
  window.__i20apply = all;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  setTimeout(start, 1200);
})();
