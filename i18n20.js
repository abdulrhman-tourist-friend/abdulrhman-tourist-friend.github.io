/* i18n20.js - UI translation layer, 20 languages */

(function () {
  if (window.__i20) return;
  window.__i20 = 1;
  var L = ["ar", "en", "fr", "de", "es", "it", "pt", "ru", "tr", "zh", "ja", "ko", "hi", "id", "nl", "pl", "uk", "cs", "el", "sv"];
  var NAMES = {"ar": "العربية", "en": "English", "fr": "Français", "de": "Deutsch", "es": "Español", "it": "Italiano", "pt": "Português", "ru": "Русский", "tr": "Türkçe", "zh": "中文", "ja": "日本語", "ko": "한국어", "hi": "हिन्दी", "id": "Bahasa Indonesia", "nl": "Nederlands", "pl": "Polski", "uk": "Українська", "cs": "Čeština", "el": "Ελληνικά", "sv": "Svenska"};
  var ROWS = [
["أهلا بك يا صديقي في مصر. أنا صديقك هنا لمساعدتك","Welcome, my friend, to Egypt! I'm here to help you, any time.","Bienvenue en Égypte, mon ami ! Je suis là pour vous aider, à tout moment.","Willkommen in Ägypten, mein Freund! Ich bin jederzeit für dich da.","¡Bienvenido a Egipto, amigo mío! Estoy aquí para ayudarte en cualquier momento.","Benvenuto in Egitto, amico mio! Sono qui per aiutarti, in qualsiasi momento.","Bem-vindo ao Egito, meu amigo! Estou aqui para ajudar você a qualquer momento.","Добро пожаловать в Египет, друг! Я здесь, чтобы помочь вам в любое время.","Mısır'a hoş geldin dostum! Her an sana yardım etmek için buradayım.","欢迎来到埃及，我的朋友！我随时为你提供帮助。","","","","","","","","","",""],
["ابدأ","Start","Commencer","Loslegen","Empezar","Inizia","Começar","Начать","Başla","开始","","","","","","","","","",""],
["اضغط على الدبوس لمعلومات المكان","Tap a pin for place details","Touchez une épingle pour les détails du lieu","Tippe auf eine Markierung für Ortsinfos","Toca un marcador para ver el lugar","Tocca un segnaposto per i dettagli del luogo","Toque em um marcador para ver o local","Нажмите на метку, чтобы узнать о месте","Yer bilgisi için bir iğneye dokun","点按图钉查看地点信息","","","","","","","","","",""],
["خريطة المدينة أوفلاين","Offline city map","Carte de la ville hors ligne","Offline-Stadtplan","Mapa de la ciudad sin conexión","Mappa della città offline","Mapa da cidade offline","Офлайн-карта города","Çevrimdışı şehir haritası","离线城市地图","","","","","","","","","",""],
["نزّل المدينة وافتحها من غير نت","Download the city and open it without internet","Téléchargez la ville et ouvrez-la sans internet","Lade die Stadt herunter und öffne sie ohne Internet","Descarga la ciudad y ábrela sin internet","Scarica la città e aprila senza internet","Baixe a cidade e abra sem internet","Скачайте город и открывайте без интернета","Şehri indir, internetsiz aç","下载城市地图，无需网络即可打开","","","","","","","","","",""],
["➕ محادثة جديدة","➕ New chat","➕ Nouvelle conversation","➕ Neuer Chat","➕ Nueva conversación","➕ Nuova chat","➕ Nova conversa","➕ Новый чат","➕ Yeni sohbet","➕ 新对话","","","","","","","","","",""],
["صاحبي المصري","My Egyptian Friend","Mon ami égyptien","Mein ägyptischer Freund","Mi amigo egipcio","Il mio amico egiziano","Meu amigo egípcio","Мой египетский друг","Mısırlı dostum","我的埃及朋友","","","","","","","","","",""],
["☰ الأسئلة","☰ Questions","☰ Questions","☰ Fragen","☰ Preguntas","☰ Domande","☰ Perguntas","☰ Вопросы","☰ Sorular","☰ 问题","","","","","","","","","",""],
["أسعار التذاكر الرسمية","Official ticket prices","Prix officiels des billets","Offizielle Ticketpreise","Precios oficiales de entradas","Prezzi ufficiali dei biglietti","Preços oficiais dos bilhetes","Официальные цены на билеты","Resmi bilet fiyatları","官方门票价格","","","","","","","","","",""],
["أول ساعة","First hour","La première heure","Die erste Stunde","La primera hora","La prima ora","A primeira hora","Первый час","İlk saat","第一个小时","","","","","","","","","",""],
["أول ساعة بعد الهبوط","The first hour after landing","La première heure après l'atterrissage","Die erste Stunde nach der Landung","La primera hora tras aterrizar","La prima ora dopo l'atterraggio","A primeira hora após o pouso","Первый час после прилёта","İndikten sonraki ilk saat","落地后的第一个小时","","","","","","","","","",""],
["خطط يومك","Plan your day","Planifiez votre journée","Plane deinen Tag","Planifica tu día","Pianifica la giornata","Planeje seu dia","Спланируйте день","Gününü planla","规划你的一天","","","","","","","","","",""],
["اختار الأماكن والوقت، وننزلها على تقويمك","Pick the places and times, then add them to your calendar","Choisissez les lieux et les horaires, puis ajoutez-les à votre calendrier","Wähle Orte und Zeiten und trage sie in deinen Kalender ein","Elige los lugares y las horas, y los añadimos a tu calendario","Scegli luoghi e orari, poi aggiungili al calendario","Escolha os lugares e os horários, e adicionamos ao seu calendário","Выберите места и время, и добавьте их в календарь","Yerleri ve saatleri seç, takvimine ekleyelim","选择地点和时间，添加到你的日历","","","","","","","","","",""],
["سجل المحادثات","Chat history","Historique des conversations","Chatverlauf","Historial de chats","Cronologia chat","Histórico de conversas","История чатов","Sohbet geçmişi","对话记录","","","","","","","","","",""],
["الخريطة","Map","Carte","Karte","Mapa","Mappa","Mapa","Карта","Harita","地图","","","","","","","","","",""],
["أماكن سياحية","Places to visit","Sites à visiter","Sehenswürdigkeiten","Lugares que visitar","Luoghi da visitare","Lugares para visitar","Достопримечательности","Gezilecek yerler","旅游景点","","","","","","","","","",""],
["فنادق ومطاعم","Hotels and restaurants","Hôtels et restaurants","Hotels und Restaurants","Hoteles y restaurantes","Hotel e ristoranti","Hotéis e restaurantes","Отели и рестораны","Oteller ve restoranlar","酒店和餐厅","","","","","","","","","",""],
["الأكل المصري","Egyptian food","Cuisine égyptienne","Ägyptisches Essen","Comida egipcia","Cucina egiziana","Comida egípcia","Египетская еда","Mısır yemekleri","埃及美食","","","","","","","","","",""],
["المشروبات","Drinks","Boissons","Getränke","Bebidas","Bevande","Bebidas","Напитки","İçecekler","饮品","","","","","","","","","",""],
["التقاليد والآداب","Traditions and etiquette","Traditions et savoir-vivre","Traditionen und Etikette","Tradiciones y modales","Tradizioni e buone maniere","Tradições e etiqueta","Традиции и этикет","Gelenekler ve görgü","传统与礼仪","","","","","","","","","",""],
["مواقيت الصلاة","Prayer times","Heures de prière","Gebetszeiten","Horarios de oración","Orari di preghiera","Horários de oração","Время намаза","Namaz vakitleri","礼拜时间","","","","","","","","","",""],
["عبارات مصرية","Egyptian phrases","Phrases égyptiennes","Ägyptische Sätze","Frases egipcias","Frasi egiziane","Frases egípcias","Египетские фразы","Mısırca ifadeler","埃及常用语","","","","","","","","","",""],
["العملات المصرية","Egyptian currency","Monnaie égyptienne","Ägyptische Währung","Moneda egipcia","Valuta egiziana","Moeda egípcia","Египетская валюта","Mısır para birimi","埃及货币","","","","","","","","","",""],
["طوارئ","Emergency","Urgence","Notfall","Emergencia","Emergenza","Emergência","Экстренная помощь","Acil durum","紧急情况","","","","","","","","","",""],
["🔗 شارك التطبيق","🔗 Share the app","🔗 Partager l'app","🔗 App teilen","🔗 Compartir la app","🔗 Condividi l'app","🔗 Compartilhar o app","🔗 Поделиться приложением","🔗 Uygulamayı paylaş","🔗 分享应用","","","","","","","","","",""],
["اختار سؤال","Pick a question","Choisissez une question","Wähle eine Frage","Elige una pregunta","Scegli una domanda","Escolha uma pergunta","Выберите вопрос","Bir soru seç","选择一个问题","","","","","","","","","",""],
["تذكرة الأهرامات بكام؟","How much is the Pyramids ticket?","Combien coûte le billet des pyramides ?","Was kostet das Pyramiden-Ticket?","¿Cuánto cuesta la entrada a las pirámides?","Quanto costa il biglietto delle piramidi?","Quanto custa o bilhete das pirâmides?","Сколько стоит билет к пирамидам?","Piramit bileti ne kadar?","金字塔门票多少钱？","","","","","","","","","",""],
["المتحف المصري الكبير بكام؟","How much is the Grand Egyptian Museum?","Combien coûte le Grand Musée égyptien ?","Was kostet das Große Ägyptische Museum?","¿Cuánto cuesta el Gran Museo Egipcio?","Quanto costa il Grande Museo Egizio?","Quanto custa o Grande Museu Egípcio?","Сколько стоит Большой Египетский музей?","Büyük Mısır Müzesi ne kadar?","大埃及博物馆门票多少钱？","","","","","","","","","",""],
["أحسن وقت أزور فيه مصر؟","Best time to visit Egypt?","Quelle est la meilleure période pour visiter l'Égypte ?","Wann ist die beste Reisezeit für Ägypten?","¿Cuál es la mejor época para visitar Egipto?","Qual è il periodo migliore per visitare l'Egitto?","Qual é a melhor época para visitar o Egito?","Когда лучше ехать в Египет?","Mısır'ı gezmek için en iyi zaman?","什么时候去埃及最好？","","","","","","","","","",""],
["ألبس إيه في الزيارة؟","What should I wear?","Que faut-il porter ?","Was soll ich anziehen?","¿Qué ropa llevar?","Cosa devo indossare?","Que roupa vestir?","Что надеть?","Ne giymeliyim?","参观时穿什么？","","","","","","","","","",""],
["أروح الأقصر وأسوان؟","Should I visit Luxor and Aswan?","Faut-il aller à Louxor et Assouan ?","Soll ich nach Luxor und Assuan fahren?","¿Vale la pena ir a Luxor y Asuán?","Vale la pena andare a Luxor e Assuan?","Vale a pena ir a Luxor e Assuã?","Стоит ли ехать в Луксор и Асуан?","Luksor ve Asuan'a gitmeli miyim?","值得去卢克索和阿斯旺吗？","","","","","","","","","",""],
["إيه أماكن الإسكندرية؟","What are the places in Alexandria?","Quels lieux voir à Alexandrie ?","Welche Orte gibt es in Alexandria?","¿Qué lugares ver en Alejandría?","Quali luoghi vedere ad Alessandria?","Que lugares ver em Alexandria?","Какие места стоит увидеть в Александрии?","İskenderiye'de nereleri görmeliyim?","亚历山大有那些地方值得去？","","","","","","","","","",""],
["تحب تعرف إيه عن مصر يا صاحبي؟","What would you like to know about Egypt, my friend?","Que voulez-vous savoir sur l'Égypte, mon ami ?","Was möchtest du über Ägypten wissen, mein Freund?","¿Qué te gustaría saber de Egipto, amigo?","Cosa vuoi sapere dell'Egitto, amico mio?","O que você gostaria de saber sobre o Egito, amigo?","Что бы вы хотели узнать о Египте, друг?","Mısır hakkında ne bilmek istersin dostum?","朋友，你想了解埃及的什么？","","","","","","","","","",""],
["صاحبي المصري - تم إنشاء هذا البرنامج باسم عبد الرحمن","My Egyptian Friend - Created by Abdulrhman","Mon ami égyptien - Créé par Abdulrhman","Mein ägyptischer Freund - Erstellt von Abdulrhman","Mi amigo egipcio - Creado por Abdulrhman","Il mio amico egiziano - Creato da Abdulrhman","Meu amigo egípcio - Criado por Abdulrhman","Мой египетский друг - Создано Абдулрахманом","Mısırlı dostum - Abdulrhman tarafından yapıldı","我的埃及朋友 - 由 Abdulrhman 制作","","","","","","","","","",""],
["حدّد مكانك","Set your location","Indiquez votre position","Standort festlegen","Indica tu ubicación","Indica la tua posizione","Indique sua localização","Укажите ваше местоположение","Konumunu belirt","定位你的位置","","","","","","","","","",""],
["الكل","All","Tout","Alle","Todo","Tutti","Tudo","Все","Tümü","全部","","","","","","","","","",""],
["لحد ٢٠٠٠ جنيه","Up to EGP 2000","Jusqu'à 2000 EGP","Bis 2000 EGP","Hasta 2000 EGP","Fino a 2000 EGP","Até 2000 EGP","До 2000 EGP","2000 EGP'ye kadar","2000 埃及镑以内","","","","","","","","","",""],
["لحد ٣٠٠٠ جنيه","Up to EGP 3000","Jusqu'à 3000 EGP","Bis 3000 EGP","Hasta 3000 EGP","Fino a 3000 EGP","Até 3000 EGP","До 3000 EGP","3000 EGP'ye kadar","3000 埃及镑以内","","","","","","","","","",""],
["لحد ٥٠٠٠ جنيه","Up to EGP 5000","Jusqu'à 5000 EGP","Bis 5000 EGP","Hasta 5000 EGP","Fino a 5000 EGP","Até 5000 EGP","До 5000 EGP","5000 EGP'ye kadar","5000 埃及镑以内","","","","","","","","","",""],
["يوم واحد بس","Day trips only","Excursions d'un jour","Nur Tagesausflüge","Solo excursiones de un día","Solo gite di un giorno","Só passeios de um dia","Только однодневные поездки","Sadece günübirlik turlar","仅一日游","","","","","","","","","",""],
["دليلك السياحي في مصر","Your tourist guide in Egypt","Votre guide touristique en Égypte","Dein Reiseführer für Ägypten","Tu guía turística en Egipto","La tua guida turistica in Egitto","Seu guia turístico no Egito","Ваш гид по Египту","Mısır'daki turist rehberin","你的埃及旅游指南","","","","","","","","","",""],
["مرحباً بك في مصر، أنا صاحبك المصري..","Welcome to Egypt, I am your Egyptian friend..","Bienvenue en Égypte, je suis ton ami égyptien..","Willkommen in Ägypten, ich bin dein ägyptischer Freund..","Bienvenido a Egipto, soy tu amigo egipcio..","Benvenuto in Egitto, sono il tuo amico egiziano..","Bem-vindo ao Egito, sou seu amigo egípcio..","Добро пожаловать в Египет, я твой египетский друг..","Mısır'a hoş geldin, ben senin Mısırlı dostunum..","欢迎来到埃及，我是你的埃及朋友..","","","","","","","","","",""],
["كيف يمكنني مساعدتك اليوم؟","How can I help you today?","Comment puis-je vous aider aujourd'hui ?","Wie kann ich dir heute helfen?","¿Cómo puedo ayudarte hoy?","Come posso aiutarti oggi?","Como posso ajudar você hoje?","Чем я могу помочь вам сегодня?","Bugün sana nasıl yardımcı olabilirim?","今天我能帮你什么？","","","","","","","","","",""],
["خطط وبرامج","Plans and programs","Projets et programmes","Pläne und Programme","Planes y programas","Piani e programmi","Planos e programas","Планы и программы","Planlar ve programlar","行程与方案","","","","","","","","","",""],
["مصر زمان","Old Egypt","L'Égypte d'autrefois","Das alte Ägypten","El Egipto de antes","L'Egitto di una volta","O Egito de antigamente","Древний Египет","Eski Mısır","旧时的埃及","","","","","","","","","",""],
["جولة صوتية بالـGPS","GPS audio tour","Visite audio GPS","GPS-Audiotour","Visita con audio y GPS","Tour audio GPS","Tour em áudio com GPS","Аудиотур с GPS","GPS sesli tur","GPS 语音导览","","","","","","","","","",""],
["التسلية والألعاب","Fun and games","Jeux et divertissements","Spiele und Unterhaltung","Juegos y diversión","Giochi e divertimento","Jogos e diversão","Игры и развлечения","Oyunlar ve eğlence","娱乐与游戏","","","","","","","","","",""],
["اكتشف مصر","Discover Egypt","Découvrir l'Égypte","Entdecke Ägypten","Descubre Egipto","Scopri l'Egitto","Descubra o Egito","Откройте Египет","Mısır'ı keşfet","探索埃及","","","","","","","","","",""],
["معلومات مفيدة","Useful info","Infos utiles","Nützliche Infos","Información útil","Informazioni utili","Informações úteis","Полезная информация","Faydalı bilgiler","实用信息","","","","","","","","","",""],
["مسافر جوه مصر؟","Travelling inside Egypt?","Vous voyagez en Égypte ?","Unterwegs in Ägypten?","¿Viajas por Egipto?","In viaggio in Egitto?","Viajando pelo Egito?","Путешествуете по Египту?","Mısır içinde seyahat mi?","在埃及境内旅行？","","","","","","","","","",""],
["المواصلات والأسعار وحاسبة السعر العادل","Transport, prices and the fair price calculator","Transports, tarifs et calculateur de prix juste","Transport, Preise und Fairpreis-Rechner","Transporte, precios y calculadora de precio justo","Trasporti, prezzi e calcolatore del prezzo giusto","Transporte, preços e calculadora de preço justo","Транспорт, цены и калькулятор честной цены","Ulaşım, fiyatlar ve adil fiyat hesaplayıcı","交通、价格和公道价计算器","","","","","","","","","",""],
["طوارئ عاجلة","Emergency","Urgence immédiate ","Dringender Notfall ","Emergencia urgente ","Emergenza urgente ","Emergência urgente ","Срочная помощь ","Acil yardım ","紧急求助 ","","","","","","","","","",""],
["الإسعاف ١٢٣ - شرطة السياحة ١٢٦","Ambulance 123 - Tourist police 126","Ambulance 123 - Police touristique 126","Notarzt 123 - Touristenpolizei 126","Ambulancia 123 - Policía turística 126","Ambulanza 123 - Polizia turistica 126","Ambulância 123 - Polícia turística 126","Скорая 123 - Туристическая полиция 126","Ambulans 123 - Turizm polisi 126","救护车 123 - 旅游警察 126","","","","","","","","","",""],
["الإعدادات","Settings","Réglages","Einstellungen","Ajustes","Impostazioni","Configurações","Настройки","Ayarlar","设置","","","","","","","","","",""],
["المفضلة","Favorites","Favoris","Favoriten","Favoritos","Preferiti","Favoritos","Избранное","Favoriler","收藏","","","","","","","","","",""],
["رحلاتي","My trips","Mes voyages","Meine Reisen","Mis viajes","I miei viaggi","Minhas viagens","Мои поездки","Seyahatlerim","我的行程","","","","","","","","","",""],
["حسابي","My account","Mon compte","Mein Konto","Mi cuenta","Il mio account","Minha conta","Мой аккаунт","Hesabım","我的账户","","","","","","","","","",""],
["إغلاق","Close","Fermer","Schließen","Cerrar","Chiudi","Fechar","Закрыть","Kapat","关闭","","","","","","","","","",""],
["المترجم","Translator","Traducteur","Übersetzer","Traductor","Traduttore","Tradutor","Переводчик","Çevirmen","翻译","","","","","","","","","",""],
["الرئيسية","Home","Accueil","Startseite","Inicio","Home","Início","Главная","Ana sayfa","首页","","","","","","","","","",""],
["اختار اللغة","Choose language","Choisir la langue","Sprache wählen","Elige el idioma","Scegli la lingua","Escolha o idioma","Выберите язык","Dil seç","选择语言","","","","","","","","","",""],
["التطبيق بعشرين لغة","The app in twenty languages","L'app en vingt langues","Die App in zwanzig Sprachen","La app en veinte idiomas","L'app in venti lingue","O app em vinte idiomas","Приложение на двадцати языках","Uygulama yirmi dilde","应用支持二十种语言","","","","","","","","","",""],
["غيوم متفرقة","Partly cloudy","Partiellement nuageux","Teils bewölkt","Parcialmente nublado","Parzialmente nuvoloso","Parcialmente nublado","Переменная облачность","Parçalı bulutlu","多云","","","","","","","","","",""],
["٧ أيام","7 days","7 jours","7 Tage","7 días","7 giorni","7 dias","7 дней","7 gün","7 天","","","","","","","","","",""],
["أسئلة","Questions","Questions","Fragen","Preguntas","Domande","Perguntas","Вопросы","Sorular","问题","","","","","","","","","",""],
["الأسئلة","Questions","Questions","Fragen","Preguntas","Domande","Perguntas","Вопросы","Sorular","问题","","","","","","","","","",""],
["شارك التطبيق","Share the app","Partager l'app","App teilen","Compartir la app","Condividi l'app","Compartilhar o app","Поделиться приложением","Uygulamayı paylaş","分享应用","","","","","","","","","",""],
["أماكن وفسح","Places to go","Lieux et sorties","Orte und Ausflüge","Lugares y salidas","Luoghi e uscite","Lugares e passeios","Куда сходить","Gezilecek yerler","景点与出游","","","","","","","","","",""],
["شريحة ونت","SIM and internet","Carte SIM et internet","SIM und Internet","SIM e internet","SIM e internet","Chip e internet","Сим-карта и интернет","SIM ve internet","手机卡与网络","","","","","","","","","",""],
["بقشيش ونصب","Tips and scams","Pourboires et arnaques","Trinkgeld und Betrug","Propinas y estafas","Mance e truffe","Gorjetas e golpes","Чаевые и мошенничество","Bahşiş ve dolandırıcılık","小费与骗局","","","","","","","","","",""],
["حاسبة السعر العادل ›","Fair price calculator ›","Calculateur de prix juste ›","Fairpreis-Rechner ›","Calculadora de precio justo ›","Calcolatore del prezzo giusto ›","Calculadora de preço justo ›","Калькулятор честной цены ›","Adil fiyat hesaplayıcı ›","公道价计算器 ›","","","","","","","","","",""],
["قريب مني","Near me","Près de moi","In meiner Nähe","Cerca de mí","Vicino a me","Perto de mim","Рядом со мной","Yakınımdakiler","我附近的","","","","","","","","","",""],
["احفظ","Save","Enregistrer","Speichern","Guardar","Salva","Salvar","Сохранить","Kaydet","保存","","","","","","","","","",""],
["شارك","Share","Partager","Teilen","Compartir","Condividi","Compartilhar","Поделиться","Paylaş","分享","","","","","","","","","",""],
["اقرأ المزيد","Read more","Lire la suite","Weiterlesen","Leer más","Leggi di più","Leia mais","Читать далее","Devamını oku","阅读更多","","","","","","","","","",""],
["اتصل فوراً","Call now","Appeler maintenant","Jetzt anrufen","Llamar ahora","Chiama ora","Ligar agora","Позвонить сейчас","Hemen ara","立即拨打","","","","","","","","","",""],
["خطوط رسمية تانية","Other official lines","Autres numéros officiels","Weitere offizielle Nummern","Otras líneas oficiales","Altri numeri ufficiali","Outras linhas oficiais","Другие официальные линии","Diğer resmi hatlar","其他官方电话","","","","","","","","","",""],
["الأقرب ليا","Nearest to me","Les plus proches","In meiner Nähe","Los más cercanos","Più vicini a me","Os mais próximos","Ближайшие","Bana en yakın","离我最近的","","","","","","","","","",""],
["تحويل العملات","Currency converter","Convertisseur de devises","Währungsrechner","Conversor de moneda","Convertitore di valuta","Conversor de moedas","Конвертер валют","Döviz çevirici","货币换算","","","","","","","","","",""],
["حاسبة البقشيش","Tip calculator","Calculateur de pourboire","Trinkgeld-Rechner","Calculadora de propinas","Calcolatore di mancia","Calculadora de gorjeta","Калькулятор чаевых","Bahşiş hesaplayıcı","小费计算器","","","","","","","","","",""],
["مبلغ الفاتورة","Bill amount","Montant de l'addition","Rechnungsbetrag","Importe de la cuenta","Totale conto","Valor da conta","Сумма счёта","Hesap tutarı","账单金额","","","","","","","","","",""],
["مبلغ البقشيش","Tip amount","Montant du pourboire","Trinkgeldbetrag","Importe de la propina","Importo della mancia","Valor da gorjeta","Сумма чаевых","Bahşiş tutarı","小费金额","","","","","","","","","",""],
["كاش ولا كارت","Cash or card","Espèces ou carte","Bargeld oder Karte","Efectivo o tarjeta","Contanti o carta","Dinheiro ou cartão","Наличные или карта","Nakit mi kart mı","现金还是刷卡","","","","","","","","","",""],
["جنيه مصري","Egyptian pound","Livre égyptienne","Ägyptisches Pfund","Libra egipcia","Sterlina egiziana","Libra egípcia","Египетский фунт","Mısır lirası","埃及镑","","","","","","","","","",""],
["دولار أمريكي","US dollar","Dollar américain","US-Dollar","Dólar estadounidense","Dollaro americano","Dólar americano","Доллар США","ABD doları","美元","","","","","","","","","",""],
["يورو","Euro","Euro","Euro","Euro","Euro","Euro","Евро","Euro","欧元","","","","","","","","","",""],
["جنيه إسترليني","British pound","Livre sterling","Britisches Pfund","Libra esterlina","Sterlina britannica","Libra esterlina","Британский фунт","İngiliz sterlini","英镑","","","","","","","","","",""],
["ريال سعودي","Saudi riyal","Riyal saoudien","Saudi-Riyal","Riyal saudí","Riyal saudita","Riyal saudita","Саудовский риял","Suudi riyali","沙特里亚尔","","","","","","","","","",""],
["درهم إماراتي","UAE dirham","Dirham des Émirats","VAE-Dirham","Dírham de los EAU","Dirham degli Emirati","Dirham dos EAU","Дирхам ОАЭ","BAE dirhemi","阿联酋迪拉姆","","","","","","","","","",""],
["دينار كويتي","Kuwaiti dinar","Dinar koweïtien","Kuwait-Dinar","Dinar kuwaití","Dinaro kuwaitiano","Dinar kuwaitiano","Кувейтский динар","Kuveyt dinarı","科威特第纳尔","","","","","","","","","",""],
["ليرة تركية","Turkish lira","Livre turque","Türkische Lira","Lira turca","Lira turca","Lira turca","Турецкая лира","Türk lirası","土耳其里拉","","","","","","","","","",""],
["روبول روسي","Russian ruble","Rouble russe","Russischer Rubel","Rublo ruso","Rublo russo","Rublo russo","Российский рубль","Rus rublesi","俄罗斯卢布","","","","","","","","","",""],
["روبلي روسي","Russian ruble","Rouble russe","Russischer Rubel","Rublo ruso","Rublo russo","Rublo russo","Российский рубль","Rus rublesi","俄罗斯卢布","","","","","","","","","",""],
["Type your question...","Type your question...","Posez votre question...","Frage eingeben...","Escribe tu pregunta...","Scrivi la tua domanda...","Escreva sua pergunta...","Введите ваш вопрос...","Sorunu yaz...","输入你的问题...","","","","","","","","","",""],
["Type your message here...","Type your message here...","Écrivez votre message...","Nachricht eingeben...","Escribe tu mensaje...","Scrivi il tuo messaggio...","Escreva sua mensagem...","Введите сообщение...","Mesajını yaz...","在此输入消息...","","","","","","","","","",""],
["Ask me anything about Egypt","Ask me anything about Egypt","Demandez-moi tout sur l'Égypte","Frag mich alles über Ägypten","Pregúntame lo que quieras sobre Egipto","Chiedimi tutto sull'Egitto","Pergunte o que quiser sobre o Egito","Спросите меня о Египте","Mısır hakkında her şeyi sor","关于埃及，问我任何问题","","","","","","","","","",""]
];

  function cur() {
    try { return localStorage.getItem('m2lang') || 'ar'; } catch (e) { return 'ar'; }
  }
  function norm(s) {
    return String(s).replace(/^[^0-9A-Za-z\u0600-\u06FF]+/, '').replace(/[^0-9A-Za-z\u0600-\u06FF]+$/, '').replace(/\s+/g, ' ').trim();
  }
  var ISAR = true;
  function dig(s) {
    return String(s)
      .replace(/[\u0660-\u0669]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x0660 + 48); })
      .replace(/[\u06F0-\u06F9]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x06F0 + 48); });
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
    if (!MAP || !document.body) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var el = n.parentNode;
      if (!el) continue;
      var tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') continue;
      if (el.closest && el.closest('#pick,.m2el')) continue;
      var raw = n.nodeValue;
      if (!raw) continue;
      var t = raw.trim();
      if (!t || t.length > 90) continue;
      var h = hit(t);
      if (h && h !== t) n.nodeValue = raw.replace(t, h);
      if (ISAR === false) {
        var cur2 = n.nodeValue, d = dig(cur2);
        if (d !== cur2) n.nodeValue = d;
      }
    }
  }
  function all() { try { walk(); applyAttrs(); applyChip(); } catch (e) {} }
  function start() {
    var c = cur();
    if (c && c !== 'ar') {
      try {
        document.documentElement.lang = c;
        document.documentElement.dir = 'ltr';
        document.body.dir = 'ltr';
      } catch (e) {}
    }
    ISAR = (c === 'ar');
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
    document.addEventListener('click', function () { setTimeout(all, 80); setTimeout(all, 500); }, true);
  }
  function hookText() {
    if (window.__i20hook) return;
    try {
      var d = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
      if (!d || !d.set) return;
      Object.defineProperty(Node.prototype, 'textContent', {
        configurable: true,
        get: d.get,
        set: function (v) {
          try {
            if (typeof v === 'string' && MAP && v.length < 120) {
              var t = v.trim(), h = hit(t);
              if (h && h !== t) v = v.replace(t, h);
              if (!ISAR) { var g = dig(v); if (g !== v) v = g; }
            }
          } catch (e) {}
          d.set.call(this, v);
        }
      });
      window.__i20hook = 1;
    } catch (e) {}
  }
  function boot() {
    try { start(); } catch (e) { window.__i20err = String(e); }
    hookText();
    if (!window.__i20loop) {
      var n20 = 0;
      var tick = function () {
        try {
          n20++;
          var c2 = cur();
          if (c2 !== MAPLANG) { MAPLANG = c2; ISAR = (c2 === 'ar'); MAP = build(); }
          if (!MAP) { MAPLANG = c2; ISAR = (c2 === 'ar'); MAP = build(); }
          if (MAP) all();
        } catch (e) {}
        window.__i20loop = setTimeout(tick, n20 < 40 ? 600 : 2500);
      };
      window.__i20loop = setTimeout(tick, 500);
    }
  }
  window.__i20apply = all;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 1200);
  setTimeout(boot, 3000);
})();
