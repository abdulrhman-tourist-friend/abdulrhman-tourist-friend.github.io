/* i18n20.js - UI translation layer, 20 languages */

(function () {
  if (window.__i20) return;
  window.__i20 = 1;
  window.__i20v = 2;
  var L = ["ar", "en", "fr", "de", "es", "it", "pt", "ru", "tr", "zh", "ja", "ko", "hi", "id", "nl", "pl", "uk", "cs", "el", "sv"];
  var NAMES = {"ar": "العربية", "en": "English", "fr": "Français", "de": "Deutsch", "es": "Español", "it": "Italiano", "pt": "Português", "ru": "Русский", "tr": "Türkçe", "zh": "中文", "ja": "日本語", "ko": "한국어", "hi": "हिन्दी", "id": "Bahasa Indonesia", "nl": "Nederlands", "pl": "Polski", "uk": "Українська", "cs": "Čeština", "el": "Ελληνικά", "sv": "Svenska"};
  var ROWS = [
["أهلا بك يا صديقي في مصر. أنا صديقك هنا لمساعدتك", "Welcome, my friend, to Egypt! I'm here to help you, any time.", "Bienvenue en Égypte, mon ami ! Je suis là pour vous aider, à tout moment.", "Willkommen in Ägypten, mein Freund! Ich bin jederzeit für dich da.", "¡Bienvenido a Egipto, amigo mío! Estoy aquí para ayudarte en cualquier momento.", "Benvenuto in Egitto, amico mio! Sono qui per aiutarti, in qualsiasi momento.", "Bem-vindo ao Egito, meu amigo! Estou aqui para ajudar você a qualquer momento.", "Добро пожаловать в Египет, друг! Я здесь, чтобы помочь вам в любое время.", "Mısır'a hoş geldin dostum! Her an sana yardım etmek için buradayım.", "欢迎来到埃及，我的朋友！我随时为你提供帮助。", "エジプトへようこそ、友よ！いつでもお手伝いします。", "이집트에 오신 것을 환영합니다, 친구! 언제든 도와드릴게요.", "मिस्र में आपका स्वागत है, मेरे दोस्त! मैं हर समय आपकी मदद के लिए यहाँ हूँ।", "Selamat datang di Mesir, teman! Saya siap membantu kapan saja.", "Welkom in Egypte, mijn vriend! Ik help je graag, altijd.", "Witaj w Egipcie, przyjacielu! Służę pomocą o każdej porze.", "Вітаю в Єгипті, друже! Я тут, щоб допомогти будь-коли.", "Vítej v Egyptě, příteli! Jsem tu pro tebe kdykoli.", "Καλώς ήρθες στην Αίγυπτο, φίλε μου! Είμαι εδώ να σε βοηθήσω όποτε θέλεις.", "Välkommen till Egypten, min vän! Jag finns här för dig när som helst."],
["ابدأ", "Start", "Commencer", "Loslegen", "Empezar", "Inizia", "Começar", "Начать", "Başla", "开始", "はじめる", "시작", "शुरू करें", "Mulai", "Start", "Start", "Почати", "Začít", "Έναρξη", "Börja"],
["اضغط على الدبوس لمعلومات المكان", "Tap a pin for place details", "Touchez une épingle pour les détails du lieu", "Tippe auf eine Markierung für Ortsinfos", "Toca un marcador para ver el lugar", "Tocca un segnaposto per i dettagli del luogo", "Toque em um marcador para ver o local", "Нажмите на метку, чтобы узнать о месте", "Yer bilgisi için bir iğneye dokun", "点按图钉查看地点信息", "ピンをタップすると場所の詳細が見られます", "핀을 누르면 장소 정보를 볼 수 있어요", "जगह की जानकारी के लिए पिन दबाएँ", "Ketuk pin untuk info tempat", "Tik op een speld voor info over de plek", "Dotknij pinezki, aby zobaczyć szczegóły miejsca", "Торкніться позначки, щоб побачити деталі місця", "Klepni na špendlík pro detail místa", "Πάτησε μια καρφίτσα για λεπτομέρειες", "Tryck på en nål för platsinfo"],
["خريطة المدينة أوفلاين", "Offline city map", "Carte de la ville hors ligne", "Offline-Stadtplan", "Mapa de la ciudad sin conexión", "Mappa della città offline", "Mapa da cidade offline", "Офлайн-карта города", "Çevrimdışı şehir haritası", "离线城市地图", "オフライン都市マップ", "오프라인 도시 지도", "ऑफ़लाइन शहर का नक्शा", "Peta kota offline", "Offline stadskaart", "Mapa miasta offline", "Офлайн-карта міста", "Offline mapa města", "Χάρτης πόλης χωρίς internet", "Stadskarta offline"],
["نزّل المدينة وافتحها من غير نت", "Download the city and open it without internet", "Téléchargez la ville et ouvrez-la sans internet", "Lade die Stadt herunter und öffne sie ohne Internet", "Descarga la ciudad y ábrela sin internet", "Scarica la città e aprila senza internet", "Baixe a cidade e abra sem internet", "Скачайте город и открывайте без интернета", "Şehri indir, internetsiz aç", "下载城市地图，无需网络即可打开", "都市をダウンロードすればネットなしで開けます", "도시를 내려받으면 인터넷 없이 열 수 있어요", "शहर डाउनलोड करें और बिना इंटरनेट खोलें", "Unduh kotanya lalu buka tanpa internet", "Download de stad en open hem zonder internet", "Pobierz miasto i otwórz je bez internetu", "Завантажте місто й відкривайте без інтернету", "Stáhni město a otevři ho bez internetu", "Κατέβασε την πόλη και άνοιξέ την χωρίς internet", "Ladda ner staden och öppna den utan internet"],
["➕ محادثة جديدة", "➕ New chat", "➕ Nouvelle conversation", "➕ Neuer Chat", "➕ Nueva conversación", "➕ Nuova chat", "➕ Nova conversa", "➕ Новый чат", "➕ Yeni sohbet", "➕ 新对话", "➕ 新しいチャット", "➕ 새 채팅", "➕ नई चैट", "➕ Obrolan baru", "➕ Nieuwe chat", "➕ Nowy czat", "➕ Новий чат", "➕ Nový chat", "➕ Νέα συνομιλία", "➕ Ny chatt"],
["صاحبي المصري", "My Egyptian Friend", "Mon ami égyptien", "Mein ägyptischer Freund", "Mi amigo egipcio", "Il mio amico egiziano", "Meu amigo egípcio", "Мой египетский друг", "Mısırlı dostum", "我的埃及朋友", "私のエジプトの友", "나의 이집트 친구", "मेरा मिस्री दोस्त", "Teman Mesir Saya", "Mijn Egyptische Vriend", "Mój egipski przyjaciel", "Мій єгипетський друг", "Můj egyptský přítel", "Ο Αιγύπτιος φίλος μου", "Min egyptiske vän"],
["☰ الأسئلة", "☰ Questions", "☰ Questions", "☰ Fragen", "☰ Preguntas", "☰ Domande", "☰ Perguntas", "☰ Вопросы", "☰ Sorular", "☰ 问题", "☰ 質問", "☰ 질문", "☰ सवाल", "☰ Pertanyaan", "☰ Vragen", "☰ Pytania", "☰ Питання", "☰ Otázky", "☰ Ερωτήσεις", "☰ Frågor"],
["أسعار التذاكر الرسمية", "Official ticket prices", "Prix officiels des billets", "Offizielle Ticketpreise", "Precios oficiales de entradas", "Prezzi ufficiali dei biglietti", "Preços oficiais dos bilhetes", "Официальные цены на билеты", "Resmi bilet fiyatları", "官方门票价格", "公式チケット料金", "공식 입장권 가격", "सरकारी टिकट की कीमतें", "Harga tiket resmi", "Officiële ticketprijzen", "Oficjalne ceny biletów", "Офіційні ціни квитків", "Oficiální ceny vstupenek", "Επίσημες τιμές εισιτηρίων", "Officiella biljettpriser"],
["أول ساعة", "First hour", "La première heure", "Die erste Stunde", "La primera hora", "La prima ora", "A primeira hora", "Первый час", "İlk saat", "第一个小时", "最初の1時間", "첫 1시간", "पहला घंटा", "Jam pertama", "Eerste uur", "Pierwsza godzina", "Перша година", "První hodina", "Πρώτη ώρα", "Första timmen"],
["أول ساعة بعد الهبوط", "The first hour after landing", "La première heure après l'atterrissage", "Die erste Stunde nach der Landung", "La primera hora tras aterrizar", "La prima ora dopo l'atterraggio", "A primeira hora após o pouso", "Первый час после прилёта", "İndikten sonraki ilk saat", "落地后的第一个小时", "到着後の最初の1時間", "도착 후 첫 1시간", "उतरने के बाद पहला घंटा", "Jam pertama setelah mendarat", "Het eerste uur na de landing", "Pierwsza godzina po przylocie", "Перша година після прильоту", "První hodina po přistání", "Η πρώτη ώρα μετά την προσγείωση", "Första timmen efter landning"],
["خطط يومك", "Plan your day", "Planifiez votre journée", "Plane deinen Tag", "Planifica tu día", "Pianifica la giornata", "Planeje seu dia", "Спланируйте день", "Gününü planla", "规划你的一天", "一日の計画を立てる", "하루 계획 짜기", "अपना दिन प्लान करें", "Rencanakan harimu", "Plan je dag", "Zaplanuj dzień", "Сплануйте день", "Naplánuj si den", "Σχεδίασε τη μέρα σου", "Planera din dag"],
["اختار الأماكن والوقت، وننزلها على تقويمك", "Pick the places and times, then add them to your calendar", "Choisissez les lieux et les horaires, puis ajoutez-les à votre calendrier", "Wähle Orte und Zeiten und trage sie in deinen Kalender ein", "Elige los lugares y las horas, y los añadimos a tu calendario", "Scegli luoghi e orari, poi aggiungili al calendario", "Escolha os lugares e os horários, e adicionamos ao seu calendário", "Выберите места и время, и добавьте их в календарь", "Yerleri ve saatleri seç, takvimine ekleyelim", "选择地点和时间，添加到你的日历", "場所と時間を選んでカレンダーに追加", "장소와 시간을 고르고 캘린더에 추가하세요", "जगहें और समय चुनें, फिर कैलेंडर में जोड़ें", "Pilih tempat dan waktunya, lalu tambahkan ke kalender", "Kies de plekken en tijden en zet ze in je agenda", "Wybierz miejsca i godziny, a potem dodaj je do kalendarza", "Виберіть місця й час, а потім додайте їх у календар", "Vyber místa a časy a přidej je do kalendáře", "Διάλεξε μέρη και ώρες και πρόσθεσέ τα στο ημερολόγιο", "Välj platser och tider och lägg dem i kalendern"],
["سجل المحادثات", "Chat history", "Historique des conversations", "Chatverlauf", "Historial de chats", "Cronologia chat", "Histórico de conversas", "История чатов", "Sohbet geçmişi", "对话记录", "チャット履歴", "채팅 기록", "चैट इतिहास", "Riwayat obrolan", "Chatgeschiedenis", "Historia czatu", "Історія чату", "Historie chatu", "Ιστορικό συνομιλιών", "Chatthistorik"],
["الخريطة", "Map", "Carte", "Karte", "Mapa", "Mappa", "Mapa", "Карта", "Harita", "地图", "地図", "지도", "नक्शा", "Peta", "Kaart", "Mapa", "Карта", "Mapa", "Χάρτης", "Karta"],
["أماكن سياحية", "Places to visit", "Sites à visiter", "Sehenswürdigkeiten", "Lugares que visitar", "Luoghi da visitare", "Lugares para visitar", "Достопримечательности", "Gezilecek yerler", "旅游景点", "観光スポット", "가볼 만한 곳", "घूमने की जगहें", "Tempat wisata", "Bezienswaardigheden", "Miejsca do zwiedzania", "Місця для відвідування", "Místa k návštěvě", "Μέρη για επίσκεψη", "Platser att besöka"],
["فنادق ومطاعم", "Hotels and restaurants", "Hôtels et restaurants", "Hotels und Restaurants", "Hoteles y restaurantes", "Hotel e ristoranti", "Hotéis e restaurantes", "Отели и рестораны", "Oteller ve restoranlar", "酒店和餐厅", "ホテルとレストラン", "호텔과 식당", "होटल और रेस्तराँ", "Hotel dan restoran", "Hotels en restaurants", "Hotele i restauracje", "Готелі та ресторани", "Hotely a restaurace", "Ξενοδοχεία και εστιατόρια", "Hotell och restauranger"],
["الأكل المصري", "Egyptian food", "Cuisine égyptienne", "Ägyptisches Essen", "Comida egipcia", "Cucina egiziana", "Comida egípcia", "Египетская еда", "Mısır yemekleri", "埃及美食", "エジプト料理", "이집트 음식", "मिस्री खाना", "Makanan Mesir", "Egyptisch eten", "Egipskie jedzenie", "Єгипетська їжа", "Egyptské jídlo", "Αιγυπτιακό φαγητό", "Egyptisk mat"],
["المشروبات", "Drinks", "Boissons", "Getränke", "Bebidas", "Bevande", "Bebidas", "Напитки", "İçecekler", "饮品", "飲み物", "음료", "पेय", "Minuman", "Drankjes", "Napoje", "Напої", "Nápoje", "Ποτά", "Drycker"],
["التقاليد والآداب", "Traditions and etiquette", "Traditions et savoir-vivre", "Traditionen und Etikette", "Tradiciones y modales", "Tradizioni e buone maniere", "Tradições e etiqueta", "Традиции и этикет", "Gelenekler ve görgü", "传统与礼仪", "習慣とマナー", "관습과 예절", "परंपराएँ और शिष्टाचार", "Tradisi dan tata krama", "Tradities en etiquette", "Tradycje i savoir-vivre", "Традиції та етикет", "Tradice a etiketa", "Παραδόσεις και εθιμοτυπία", "Traditioner och etikett"],
["مواقيت الصلاة", "Prayer times", "Heures de prière", "Gebetszeiten", "Horarios de oración", "Orari di preghiera", "Horários de oração", "Время намаза", "Namaz vakitleri", "礼拜时间", "礼拝時間", "예배 시간", "नमाज़ के समय", "Waktu salat", "Gebedstijden", "Godziny modlitw", "Час молитви", "Časy modliteb", "Ώρες προσευχής", "Bönetider"],
["عبارات مصرية", "Egyptian phrases", "Phrases égyptiennes", "Ägyptische Sätze", "Frases egipcias", "Frasi egiziane", "Frases egípcias", "Египетские фразы", "Mısırca ifadeler", "埃及常用语", "エジプトのフレーズ", "이집트어 표현", "मिस्री वाक्य", "Frasa Mesir", "Egyptische zinnen", "Egipskie zwroty", "Єгипетські фрази", "Egyptské fráze", "Αιγυπτιακές φράσεις", "Egyptiska fraser"],
["العملات المصرية", "Egyptian currency", "Monnaie égyptienne", "Ägyptische Währung", "Moneda egipcia", "Valuta egiziana", "Moeda egípcia", "Египетская валюта", "Mısır para birimi", "埃及货币", "エジプトの通貨", "이집트 화폐", "मिस्री करेंसी", "Mata uang Mesir", "Egyptisch geld", "Egipska waluta", "Єгипетська валюта", "Egyptská měna", "Αιγυπτιακό νόμισμα", "Egyptisk valuta"],
["طوارئ", "Emergency", "Urgence", "Notfall", "Emergencia", "Emergenza", "Emergência", "Экстренная помощь", "Acil durum", "紧急情况", "緊急", "긴급", "इमरजेंसी", "Darurat", "Noodgeval", "Nagły wypadek", "Надзвичайна ситуація", "Nouzová situace", "Έκτακτη ανάγκη", "Nödsituation"],
["🔗 شارك التطبيق", "🔗 Share the app", "🔗 Partager l'app", "🔗 App teilen", "🔗 Compartir la app", "🔗 Condividi l'app", "🔗 Compartilhar o app", "🔗 Поделиться приложением", "🔗 Uygulamayı paylaş", "🔗 分享应用", "🔗 アプリを共有", "🔗 앱 공유", "🔗 ऐप शेयर करें", "🔗 Bagikan aplikasi", "🔗 Deel de app", "🔗 Udostępnij aplikację", "🔗 Поділитися застосунком", "🔗 Sdílet aplikaci", "🔗 Μοιράσου την εφαρμογή", "🔗 Dela appen"],
["اختار سؤال", "Pick a question", "Choisissez une question", "Wähle eine Frage", "Elige una pregunta", "Scegli una domanda", "Escolha uma pergunta", "Выберите вопрос", "Bir soru seç", "选择一个问题", "質問を選ぶ", "질문 고르기", "सवाल चुनें", "Pilih pertanyaan", "Kies een vraag", "Wybierz pytanie", "Виберіть питання", "Vyber otázku", "Διάλεξε ερώτηση", "Välj en fråga"],
["تذكرة الأهرامات بكام؟", "How much is the Pyramids ticket?", "Combien coûte le billet des pyramides ?", "Was kostet das Pyramiden-Ticket?", "¿Cuánto cuesta la entrada a las pirámides?", "Quanto costa il biglietto delle piramidi?", "Quanto custa o bilhete das pirâmides?", "Сколько стоит билет к пирамидам?", "Piramit bileti ne kadar?", "金字塔门票多少钱？", "ピラミッドの入場券はいくら？", "피라미드 입장권은 얼마예요?", "पिरामिड का टिकट कितने का है?", "Berapa harga tiket Piramida?", "Hoeveel kost een ticket voor de piramides?", "Ile kosztuje bilet do piramid?", "Скільки коштує квиток до пірамід?", "Kolik stojí vstupenka k pyramidám?", "Πόσο κοστίζει το εισιτήριο για τις πυραμίδες;", "Vad kostar biljetten till pyramiderna?"],
["المتحف المصري الكبير بكام؟", "How much is the Grand Egyptian Museum?", "Combien coûte le Grand Musée égyptien ?", "Was kostet das Große Ägyptische Museum?", "¿Cuánto cuesta el Gran Museo Egipcio?", "Quanto costa il Grande Museo Egizio?", "Quanto custa o Grande Museu Egípcio?", "Сколько стоит Большой Египетский музей?", "Büyük Mısır Müzesi ne kadar?", "大埃及博物馆门票多少钱？", "大エジプト博物館はいくら？", "대이집트 박물관은 얼마예요?", "ग्रैंड इजिप्शियन म्यूज़ियम का टिकट कितने का है?", "Berapa harga tiket Grand Egyptian Museum?", "Hoeveel kost het Grand Egyptian Museum?", "Ile kosztuje Grand Egyptian Museum?", "Скільки коштує Великий єгипетський музей?", "Kolik stojí Grand Egyptian Museum?", "Πόσο κοστίζει το Grand Egyptian Museum;", "Vad kostar Grand Egyptian Museum?"],
["أحسن وقت أزور فيه مصر؟", "Best time to visit Egypt?", "Quelle est la meilleure période pour visiter l'Égypte ?", "Wann ist die beste Reisezeit für Ägypten?", "¿Cuál es la mejor época para visitar Egipto?", "Qual è il periodo migliore per visitare l'Egitto?", "Qual é a melhor época para visitar o Egito?", "Когда лучше ехать в Египет?", "Mısır'ı gezmek için en iyi zaman?", "什么时候去埃及最好？", "エジプト旅行のベストシーズンは？", "이집트 여행 최적기는?", "मिस्र घूमने का सबसे अच्छा समय?", "Waktu terbaik ke Mesir?", "Beste tijd om Egypte te bezoeken?", "Kiedy najlepiej jechać do Egiptu?", "Коли найкраще їхати до Єгипту?", "Kdy je nejlepší jet do Egypta?", "Πότε είναι η καλύτερη εποχή για Αίγυπτο;", "Bästa tiden att besöka Egypten?"],
["ألبس إيه في الزيارة؟", "What should I wear?", "Que faut-il porter ?", "Was soll ich anziehen?", "¿Qué ropa llevar?", "Cosa devo indossare?", "Que roupa vestir?", "Что надеть?", "Ne giymeliyim?", "参观时穿什么？", "服装はどうすればいい？", "무엇을 입어야 하나요?", "मैं क्या पहनूँ?", "Sebaiknya pakai apa?", "Wat moet ik aantrekken?", "Co powinienem ubrać?", "Що мені вдягнути?", "Co si mám vzít na sebe?", "Τι να φορέσω;", "Vad ska jag ha på mig?"],
["أروح الأقصر وأسوان؟", "Should I visit Luxor and Aswan?", "Faut-il aller à Louxor et Assouan ?", "Soll ich nach Luxor und Assuan fahren?", "¿Vale la pena ir a Luxor y Asuán?", "Vale la pena andare a Luxor e Assuan?", "Vale a pena ir a Luxor e Assuã?", "Стоит ли ехать в Луксор и Асуан?", "Luksor ve Asuan'a gitmeli miyim?", "值得去卢克索和阿斯旺吗？", "ルクソールとアスワンは行くべき？", "룩소르와 아스완에 가야 할까요?", "क्या लक्सर और असवान जाना चाहिए?", "Perlukah ke Luxor dan Aswan?", "Moet ik Luxor en Aswan bezoeken?", "Czy warto zobaczyć Luksor i Asuan?", "Чи варто відвідати Луксор і Асуан?", "Mám navštívit Luxor a Asuán?", "Αξίζει να δω Λούξορ και Ασουάν;", "Bör jag besöka Luxor och Assuan?"],
["إيه أماكن الإسكندرية؟", "What are the places in Alexandria?", "Quels lieux voir à Alexandrie ?", "Welche Orte gibt es in Alexandria?", "¿Qué lugares ver en Alejandría?", "Quali luoghi vedere ad Alessandria?", "Que lugares ver em Alexandria?", "Какие места стоит увидеть в Александрии?", "İskenderiye'de nereleri görmeliyim?", "亚历山大有那些地方值得去？", "アレクサンドリアの見どころは？", "알렉산드리아에는 어떤 곳이 있나요?", "अलेक्ज़ेंड्रिया में क्या देखें?", "Apa saja tempat di Alexandria?", "Wat zijn de plekken in Alexandrië?", "Co warto zobaczyć w Aleksandrii?", "Що побачити в Александрії?", "Co vidět v Alexandrii?", "Τι να δω στην Αλεξάνδρεια;", "Vad finns det att se i Alexandria?"],
["تحب تعرف إيه عن مصر يا صاحبي؟", "What would you like to know about Egypt, my friend?", "Que voulez-vous savoir sur l'Égypte, mon ami ?", "Was möchtest du über Ägypten wissen, mein Freund?", "¿Qué te gustaría saber de Egipto, amigo?", "Cosa vuoi sapere dell'Egitto, amico mio?", "O que você gostaria de saber sobre o Egito, amigo?", "Что бы вы хотели узнать о Египте, друг?", "Mısır hakkında ne bilmek istersin dostum?", "朋友，你想了解埃及的什么？", "エジプトについて何を知りたいですか？", "이집트에 대해 무엇을 알고 싶으세요?", "मिस्र के बारे में क्या जानना चाहते हैं?", "Apa yang ingin kamu tahu tentang Mesir?", "Wat wil je weten over Egypte?", "Czego chcesz się dowiedzieć o Egipcie?", "Що ви хочете знати про Єгипет?", "Co chceš vědět o Egyptě?", "Τι θέλεις να μάθεις για την Αίγυπτο;", "Vad vill du veta om Egypten?"],
["صاحبي المصري - تم إنشاء هذا البرنامج باسم عبد الرحمن", "My Egyptian Friend - Created by Abdulrhman", "Mon ami égyptien - Créé par Abdulrhman", "Mein ägyptischer Freund - Erstellt von Abdulrhman", "Mi amigo egipcio - Creado por Abdulrhman", "Il mio amico egiziano - Creato da Abdulrhman", "Meu amigo egípcio - Criado por Abdulrhman", "Мой египетский друг - Создано Абдулрахманом", "Mısırlı dostum - Abdulrhman tarafından yapıldı", "我的埃及朋友 - 由 Abdulrhman 制作", "私のエジプトの友 - 作成: Abdulrhman", "나의 이집트 친구 - 제작: Abdulrhman", "मेरा मिस्री दोस्त - बनाने वाले: Abdulrhman", "Teman Mesir Saya - Dibuat oleh Abdulrhman", "Mijn Egyptische Vriend - Gemaakt door Abdulrhman", "Mój egipski przyjaciel - autor: Abdulrhman", "Мій єгипетський друг - автор: Abdulrhman", "Můj egyptský přítel - vytvořil Abdulrhman", "Ο Αιγύπτιος φίλος μου - δημιουργία: Abdulrhman", "Min egyptiske vän - skapad av Abdulrhman"],
["حدّد مكانك", "Set your location", "Indiquez votre position", "Standort festlegen", "Indica tu ubicación", "Indica la tua posizione", "Indique sua localização", "Укажите ваше местоположение", "Konumunu belirt", "定位你的位置", "現在地を設定", "위치 설정", "अपनी लोकेशन सेट करें", "Atur lokasimu", "Stel je locatie in", "Ustaw swoją lokalizację", "Вкажіть своє місце", "Nastav svou polohu", "Όρισε την τοποθεσία σου", "Ange din plats"],
["الكل", "All", "Tout", "Alle", "Todo", "Tutti", "Tudo", "Все", "Tümü", "全部", "すべて", "전체", "सब", "Semua", "Alles", "Wszystko", "Усе", "Vše", "Όλα", "Alla"],
["لحد ٢٠٠٠ جنيه", "Up to EGP 2000", "Jusqu'à 2000 EGP", "Bis 2000 EGP", "Hasta 2000 EGP", "Fino a 2000 EGP", "Até 2000 EGP", "До 2000 EGP", "2000 EGP'ye kadar", "2000 埃及镑以内", "2,000 EGPまで", "2,000 EGP까지", "2,000 EGP तक", "Sampai EGP 2.000", "Tot EGP 2.000", "Do 2000 EGP", "До 2000 EGP", "Do 2000 EGP", "Έως 2000 EGP", "Upp till 2000 EGP"],
["لحد ٣٠٠٠ جنيه", "Up to EGP 3000", "Jusqu'à 3000 EGP", "Bis 3000 EGP", "Hasta 3000 EGP", "Fino a 3000 EGP", "Até 3000 EGP", "До 3000 EGP", "3000 EGP'ye kadar", "3000 埃及镑以内", "3,000 EGPまで", "3,000 EGP까지", "3,000 EGP तक", "Sampai EGP 3.000", "Tot EGP 3.000", "Do 3000 EGP", "До 3000 EGP", "Do 3000 EGP", "Έως 3000 EGP", "Upp till 3000 EGP"],
["لحد ٥٠٠٠ جنيه", "Up to EGP 5000", "Jusqu'à 5000 EGP", "Bis 5000 EGP", "Hasta 5000 EGP", "Fino a 5000 EGP", "Até 5000 EGP", "До 5000 EGP", "5000 EGP'ye kadar", "5000 埃及镑以内", "5,000 EGPまで", "5,000 EGP까지", "5,000 EGP तक", "Sampai EGP 5.000", "Tot EGP 5.000", "Do 5000 EGP", "До 5000 EGP", "Do 5000 EGP", "Έως 5000 EGP", "Upp till 5000 EGP"],
["يوم واحد بس", "Day trips only", "Excursions d'un jour", "Nur Tagesausflüge", "Solo excursiones de un día", "Solo gite di un giorno", "Só passeios de um dia", "Только однодневные поездки", "Sadece günübirlik turlar", "仅一日游", "日帰りツアーのみ", "당일 여행만", "सिर्फ़ एक दिन की यात्रा", "Hanya perjalanan sehari", "Alleen dagtochten", "Tylko wycieczki jednodniowe", "Лише одноденні поїздки", "Jen jednodenní výlety", "Μόνο ημερήσιες εκδρομές", "Endast dagsutflykter"],
["دليلك السياحي في مصر", "Your tourist guide in Egypt", "Votre guide touristique en Égypte", "Dein Reiseführer für Ägypten", "Tu guía turística en Egipto", "La tua guida turistica in Egitto", "Seu guia turístico no Egito", "Ваш гид по Египту", "Mısır'daki turist rehberin", "你的埃及旅游指南", "エジプトの観光ガイド", "이집트 관광 가이드", "मिस्र में आपका टूरिस्ट गाइड", "Pemandu wisatamu di Mesir", "Jouw reisgids in Egypte", "Twój przewodnik po Egipcie", "Ваш туристичний гід у Єгипті", "Tvůj turistický průvodce v Egyptě", "Ο τουριστικός σου οδηγός στην Αίγυπτο", "Din turistguide i Egypten"],
["مرحباً بك في مصر، أنا صاحبك المصري..", "Welcome to Egypt, I am your Egyptian friend..", "Bienvenue en Égypte, je suis ton ami égyptien..", "Willkommen in Ägypten, ich bin dein ägyptischer Freund..", "Bienvenido a Egipto, soy tu amigo egipcio..", "Benvenuto in Egitto, sono il tuo amico egiziano..", "Bem-vindo ao Egito, sou seu amigo egípcio..", "Добро пожаловать в Египет, я твой египетский друг..", "Mısır'a hoş geldin, ben senin Mısırlı dostunum..", "欢迎来到埃及，我是你的埃及朋友..", "エジプトへようこそ、私はあなたのエジプトの友です..", "이집트에 오신 것을 환영합니다, 저는 당신의 이집트 친구입니다..", "मिस्र में आपका स्वागत है, मैं आपका मिस्री दोस्त हूँ..", "Selamat datang di Mesir, saya teman Mesirmu..", "Welkom in Egypte, ik ben je Egyptische vriend..", "Witaj w Egipcie, jestem twoim egipskim przyjacielem..", "Вітаю в Єгипті, я ваш єгипетський друг..", "Vítej v Egyptě, jsem tvůj egyptský přítel..", "Καλώς ήρθες στην Αίγυπτο, είμαι ο Αιγύπτιος φίλος σου..", "Välkommen till Egypten, jag är din egyptiske vän.."],
["كيف يمكنني مساعدتك اليوم؟", "How can I help you today?", "Comment puis-je vous aider aujourd'hui ?", "Wie kann ich dir heute helfen?", "¿Cómo puedo ayudarte hoy?", "Come posso aiutarti oggi?", "Como posso ajudar você hoje?", "Чем я могу помочь вам сегодня?", "Bugün sana nasıl yardımcı olabilirim?", "今天我能帮你什么？", "今日はどのようにお手伝いしましょうか？", "오늘 무엇을 도와드릴까요?", "आज मैं कैसे मदद करूँ?", "Ada yang bisa saya bantu hari ini?", "Hoe kan ik je vandaag helpen?", "Jak mogę ci dziś pomóc?", "Чим я можу допомогти сьогодні?", "Jak ti dnes mohu pomoci?", "Πώς μπορώ να σε βοηθήσω σήμερα;", "Hur kan jag hjälpa dig i dag?"],
["خطط وبرامج", "Plans and programs", "Projets et programmes", "Pläne und Programme", "Planes y programas", "Piani e programmi", "Planos e programas", "Планы и программы", "Planlar ve programlar", "行程与方案", "プランとプログラム", "플랜과 프로그램", "प्लान और प्रोग्राम", "Rencana dan program", "Plannen en programma's", "Plany i programy", "Плани та програми", "Plány a programy", "Πλάνα και προγράμματα", "Planer och program"],
["مصر زمان", "Old Egypt", "L'Égypte d'autrefois", "Das alte Ägypten", "El Egipto de antes", "L'Egitto di una volta", "O Egito de antigamente", "Древний Египет", "Eski Mısır", "旧时的埃及", "古代エジプト", "고대 이집트", "प्राचीन मिस्र", "Mesir kuno", "Oud Egypte", "Starożytny Egipt", "Стародавній Єгипет", "Starověký Egypt", "Αρχαία Αίγυπτος", "Forntida Egypten"],
["جولة صوتية بالـGPS", "GPS audio tour", "Visite audio GPS", "GPS-Audiotour", "Visita con audio y GPS", "Tour audio GPS", "Tour em áudio com GPS", "Аудиотур с GPS", "GPS sesli tur", "GPS 语音导览", "GPS音声ガイド", "GPS 오디오 투어", "GPS ऑडियो टूर", "Tur audio GPS", "GPS-audiotour", "Wycieczka audio z GPS", "Аудіоекскурсія з GPS", "GPS audio prohlídka", "Ηχητική ξενάγηση με GPS", "GPS-ljudguide"],
["التسلية والألعاب", "Fun and games", "Jeux et divertissements", "Spiele und Unterhaltung", "Juegos y diversión", "Giochi e divertimento", "Jogos e diversão", "Игры и развлечения", "Oyunlar ve eğlence", "娱乐与游戏", "ゲームと遊び", "게임과 놀이", "मज़ा और खेल", "Permainan dan hiburan", "Spelletjes en plezier", "Gry i zabawa", "Ігри та розваги", "Hry a zábava", "Παιχνίδια και διασκέδαση", "Spel och nöje"],
["اكتشف مصر", "Discover Egypt", "Découvrir l'Égypte", "Entdecke Ägypten", "Descubre Egipto", "Scopri l'Egitto", "Descubra o Egito", "Откройте Египет", "Mısır'ı keşfet", "探索埃及", "エジプトを発見", "이집트 발견", "मिस्र को जानें", "Jelajahi Mesir", "Ontdek Egypte", "Odkryj Egipt", "Відкрийте Єгипет", "Objev Egypt", "Ανακάλυψε την Αίγυπτο", "Upptäck Egypten"],
["معلومات مفيدة", "Useful info", "Infos utiles", "Nützliche Infos", "Información útil", "Informazioni utili", "Informações úteis", "Полезная информация", "Faydalı bilgiler", "实用信息", "役立つ情報", "유용한 정보", "काम की जानकारी", "Info berguna", "Nuttige info", "Przydatne informacje", "Корисна інформація", "Užitečné informace", "Χρήσιμες πληροφορίες", "Användbar info"],
["مسافر جوه مصر؟", "Travelling inside Egypt?", "Vous voyagez en Égypte ?", "Unterwegs in Ägypten?", "¿Viajas por Egipto?", "In viaggio in Egitto?", "Viajando pelo Egito?", "Путешествуете по Египту?", "Mısır içinde seyahat mi?", "在埃及境内旅行？", "エジプト国内を移動する？", "이집트 안에서 이동하시나요?", "मिस्र के अंदर सफ़र?", "Bepergian di dalam Mesir?", "Reizen binnen Egypte?", "Podróżujesz po Egipcie?", "Подорожуєте Єгиптом?", "Cestuješ po Egyptě?", "Ταξιδεύεις μέσα στην Αίγυπτο;", "Reser du inom Egypten?"],
["المواصلات والأسعار وحاسبة السعر العادل", "Transport, prices and the fair price calculator", "Transports, tarifs et calculateur de prix juste", "Transport, Preise und Fairpreis-Rechner", "Transporte, precios y calculadora de precio justo", "Trasporti, prezzi e calcolatore del prezzo giusto", "Transporte, preços e calculadora de preço justo", "Транспорт, цены и калькулятор честной цены", "Ulaşım, fiyatlar ve adil fiyat hesaplayıcı", "交通、价格和公道价计算器", "交通、料金、適正価格計算機", "교통, 요금, 적정가 계산기", "ट्रांसपोर्ट, कीमतें और सही दाम कैलकुलेटर", "Transportasi, harga, dan kalkulator harga wajar", "Vervoer, prijzen en de eerlijke-prijs-calculator", "Transport, ceny i kalkulator uczciwej ceny", "Транспорт, ціни та калькулятор справедливої ціни", "Doprava, ceny a kalkulačka férové ceny", "Μεταφορές, τιμές και υπολογιστής δίκαιης τιμής", "Transport, priser och rättvist pris-kalkylator"],
["طوارئ عاجلة", "Emergency", "Urgence immédiate ", "Dringender Notfall ", "Emergencia urgente ", "Emergenza urgente ", "Emergência urgente ", "Срочная помощь ", "Acil yardım ", "紧急求助 ", "緊急", "긴급", "इमरजेंसी", "Darurat", "Noodgeval", "Nagły wypadek", "Надзвичайна ситуація", "Nouzová situace", "Έκτακτη ανάγκη", "Nödsituation"],
["الإسعاف ١٢٣ - شرطة السياحة ١٢٦", "Ambulance 123 - Tourist police 126", "Ambulance 123 - Police touristique 126", "Notarzt 123 - Touristenpolizei 126", "Ambulancia 123 - Policía turística 126", "Ambulanza 123 - Polizia turistica 126", "Ambulância 123 - Polícia turística 126", "Скорая 123 - Туристическая полиция 126", "Ambulans 123 - Turizm polisi 126", "救护车 123 - 旅游警察 126", "救急 123 - 観光警察 126", "구급차 123 - 관광 경찰 126", "एम्बुलेंस 123 - टूरिस्ट पुलिस 126", "Ambulans 123 - Polisi wisata 126", "Ambulance 123 - Toeristenpolitie 126", "Pogotowie 123 - Policja turystyczna 126", "Швидка 123 - Туристична поліція 126", "Záchranka 123 - Turistická policie 126", "Ασθενοφόρο 123 - Τουριστική αστυνομία 126", "Ambulans 123 - Turistpolisen 126"],
["الإعدادات", "Settings", "Réglages", "Einstellungen", "Ajustes", "Impostazioni", "Configurações", "Настройки", "Ayarlar", "设置", "設定", "설정", "सेटिंग्स", "Pengaturan", "Instellingen", "Ustawienia", "Налаштування", "Nastavení", "Ρυθμίσεις", "Inställningar"],
["المفضلة", "Favorites", "Favoris", "Favoriten", "Favoritos", "Preferiti", "Favoritos", "Избранное", "Favoriler", "收藏", "お気に入り", "즐겨찾기", "पसंदीदा", "Favorit", "Favorieten", "Ulubione", "Обране", "Oblíbené", "Αγαπημένα", "Favoriter"],
["رحلاتي", "My trips", "Mes voyages", "Meine Reisen", "Mis viajes", "I miei viaggi", "Minhas viagens", "Мои поездки", "Seyahatlerim", "我的行程", "私の旅行", "내 여행", "मेरी यात्राएँ", "Perjalanan saya", "Mijn reizen", "Moje podróże", "Мої подорожі", "Moje cesty", "Τα ταξίδια μου", "Mina resor"],
["حسابي", "My account", "Mon compte", "Mein Konto", "Mi cuenta", "Il mio account", "Minha conta", "Мой аккаунт", "Hesabım", "我的账户", "マイアカウント", "내 계정", "मेरा अकाउंट", "Akun saya", "Mijn account", "Moje konto", "Мій акаунт", "Můj účet", "Ο λογαριασμός μου", "Mitt konto"],
["إغلاق", "Close", "Fermer", "Schließen", "Cerrar", "Chiudi", "Fechar", "Закрыть", "Kapat", "关闭", "閉じる", "닫기", "बंद करें", "Tutup", "Sluiten", "Zamknij", "Закрити", "Zavřít", "Κλείσιμο", "Stäng"],
["المترجم", "Translator", "Traducteur", "Übersetzer", "Traductor", "Traduttore", "Tradutor", "Переводчик", "Çevirmen", "翻译", "翻訳", "번역기", "अनुवादक", "Penerjemah", "Vertaler", "Tłumacz", "Перекладач", "Překladač", "Μεταφραστής", "Översättare"],
["الرئيسية", "Home", "Accueil", "Startseite", "Inicio", "Home", "Início", "Главная", "Ana sayfa", "首页", "ホーム", "홈", "होम", "Beranda", "Home", "Start", "Головна", "Domů", "Αρχική", "Hem"],
["اختار اللغة", "Choose language", "Choisir la langue", "Sprache wählen", "Elige el idioma", "Scegli la lingua", "Escolha o idioma", "Выберите язык", "Dil seç", "选择语言", "言語を選ぶ", "언어 선택", "भाषा चुनें", "Pilih bahasa", "Kies taal", "Wybierz język", "Виберіть мову", "Vyber jazyk", "Διάλεξε γλώσσα", "Välj språk"],
["التطبيق بعشرين لغة", "The app in twenty languages", "L'app en vingt langues", "Die App in zwanzig Sprachen", "La app en veinte idiomas", "L'app in venti lingue", "O app em vinte idiomas", "Приложение на двадцати языках", "Uygulama yirmi dilde", "应用支持二十种语言", "アプリは20言語対応", "앱은 20개 언어 지원", "ऐप बीस भाषाओं में", "Aplikasi dalam dua puluh bahasa", "De app in twintig talen", "Aplikacja w dwudziestu językach", "Застосунок двадцятьма мовами", "Aplikace ve dvaceti jazycích", "Η εφαρμογή σε είκοσι γλώσσες", "Appen på tjugo språk"],
["غيوم متفرقة", "Partly cloudy", "Partiellement nuageux", "Teils bewölkt", "Parcialmente nublado", "Parzialmente nuvoloso", "Parcialmente nublado", "Переменная облачность", "Parçalı bulutlu", "多云", "晴れときどき曇り", "구름 조금", "कुछ बादल", "Berawan sebagian", "Half bewolkt", "Częściowe zachmurzenie", "Мінлива хмарність", "Polojasno", "Μερικώς συννεφιασμένος", "Halvklart"],
["٧ أيام", "7 days", "7 jours", "7 Tage", "7 días", "7 giorni", "7 dias", "7 дней", "7 gün", "7 天", "7日間", "7일", "7 दिन", "7 hari", "7 dagen", "7 dni", "7 днів", "7 dní", "7 ημέρες", "7 dagar"],
["أسئلة", "Questions", "Questions", "Fragen", "Preguntas", "Domande", "Perguntas", "Вопросы", "Sorular", "问题", "質問", "질문", "सवाल", "Pertanyaan", "Vragen", "Pytania", "Питання", "Otázky", "Ερωτήσεις", "Frågor"],
["الأسئلة", "Questions", "Questions", "Fragen", "Preguntas", "Domande", "Perguntas", "Вопросы", "Sorular", "问题", "質問", "질문", "सवाल", "Pertanyaan", "Vragen", "Pytania", "Питання", "Otázky", "Ερωτήσεις", "Frågor"],
["شارك التطبيق", "Share the app", "Partager l'app", "App teilen", "Compartir la app", "Condividi l'app", "Compartilhar o app", "Поделиться приложением", "Uygulamayı paylaş", "分享应用", "アプリを共有", "앱 공유", "ऐप शेयर करें", "Bagikan aplikasi", "Deel de app", "Udostępnij aplikację", "Поділитися застосунком", "Sdílet aplikaci", "Μοιράσου την εφαρμογή", "Dela appen"],
["أماكن وفسح", "Places to go", "Lieux et sorties", "Orte und Ausflüge", "Lugares y salidas", "Luoghi e uscite", "Lugares e passeios", "Куда сходить", "Gezilecek yerler", "景点与出游", "行き先", "갈 만한 곳", "जाने की जगहें", "Tempat tujuan", "Plekken om te gaan", "Miejsca do zobaczenia", "Куди піти", "Kam jít", "Μέρη να πας", "Platser att åka till"],
["شريحة ونت", "SIM and internet", "Carte SIM et internet", "SIM und Internet", "SIM e internet", "SIM e internet", "Chip e internet", "Сим-карта и интернет", "SIM ve internet", "手机卡与网络", "SIMとインターネット", "SIM과 인터넷", "सिम और इंटरनेट", "SIM dan internet", "Sim en internet", "SIM i internet", "SIM та інтернет", "SIM a internet", "SIM και internet", "SIM och internet"],
["بقشيش ونصب", "Tips and scams", "Pourboires et arnaques", "Trinkgeld und Betrug", "Propinas y estafas", "Mance e truffe", "Gorjetas e golpes", "Чаевые и мошенничество", "Bahşiş ve dolandırıcılık", "小费与骗局", "チップと詐欺", "팁과 사기", "टिप और धोखे", "Tip dan penipuan", "Fooi en oplichting", "Napiwki i oszustwa", "Чайові та шахрайство", "Spropitné a podvody", "Φιλοδώρημα και απάτες", "Dricks och bedrägerier"],
["حاسبة السعر العادل ›", "Fair price calculator ›", "Calculateur de prix juste ›", "Fairpreis-Rechner ›", "Calculadora de precio justo ›", "Calcolatore del prezzo giusto ›", "Calculadora de preço justo ›", "Калькулятор честной цены ›", "Adil fiyat hesaplayıcı ›", "公道价计算器 ›", "適正価格計算機 ›", "적정가 계산기 ›", "सही दाम कैलकुलेटर ›", "Kalkulator harga wajar ›", "Eerlijke-prijs-calculator ›", "Kalkulator uczciwej ceny ›", "Калькулятор справедливої ціни ›", "Kalkulačka férové ceny ›", "Υπολογιστής δίκαιης τιμής ›", "Rättvist pris-kalkylator ›"],
["قريب مني", "Near me", "Près de moi", "In meiner Nähe", "Cerca de mí", "Vicino a me", "Perto de mim", "Рядом со мной", "Yakınımdakiler", "我附近的", "近く", "내 주변", "मेरे पास", "Dekat saya", "Bij mij in de buurt", "Blisko mnie", "Поруч зі мною", "Blízko mě", "Κοντά μου", "Nära mig"],
["احفظ", "Save", "Enregistrer", "Speichern", "Guardar", "Salva", "Salvar", "Сохранить", "Kaydet", "保存", "保存", "저장", "सेव करें", "Simpan", "Bewaren", "Zapisz", "Зберегти", "Uložit", "Αποθήκευση", "Spara"],
["شارك", "Share", "Partager", "Teilen", "Compartir", "Condividi", "Compartilhar", "Поделиться", "Paylaş", "分享", "共有", "공유", "शेयर करें", "Bagikan", "Delen", "Udostępnij", "Поділитися", "Sdílet", "Κοινοποίηση", "Dela"],
["اقرأ المزيد", "Read more", "Lire la suite", "Weiterlesen", "Leer más", "Leggi di più", "Leia mais", "Читать далее", "Devamını oku", "阅读更多", "続きを読む", "더 보기", "और पढ़ें", "Baca selengkapnya", "Lees meer", "Czytaj więcej", "Читати далі", "Číst dál", "Διαβάστε περισσότερα", "Läs mer"],
["اتصل فوراً", "Call now", "Appeler maintenant", "Jetzt anrufen", "Llamar ahora", "Chiama ora", "Ligar agora", "Позвонить сейчас", "Hemen ara", "立即拨打", "今すぐ電話", "지금 전화", "अभी कॉल करें", "Telepon sekarang", "Nu bellen", "Zadzwoń teraz", "Зателефонувати", "Zavolat teď", "Κάλεσε τώρα", "Ring nu"],
["خطوط رسمية تانية", "Other official lines", "Autres numéros officiels", "Weitere offizielle Nummern", "Otras líneas oficiales", "Altri numeri ufficiali", "Outras linhas oficiais", "Другие официальные линии", "Diğer resmi hatlar", "其他官方电话", "その他の公式窓口", "다른 공식 연락처", "दूसरे सरकारी नंबर", "Nomor resmi lainnya", "Andere officiële nummers", "Inne oficjalne numery", "Інші офіційні номери", "Další oficiální linky", "Άλλες επίσημες γραμμές", "Andra officiella nummer"],
["الأقرب ليا", "Nearest to me", "Les plus proches", "In meiner Nähe", "Los más cercanos", "Più vicini a me", "Os mais próximos", "Ближайшие", "Bana en yakın", "离我最近的", "最寄り", "가장 가까운 곳", "मेरे सबसे पास", "Terdekat dari saya", "Dichtst bij mij", "Najbliżej mnie", "Найближче до мене", "Nejblíž ke mně", "Πιο κοντά μου", "Närmast mig"],
["تحويل العملات", "Currency converter", "Convertisseur de devises", "Währungsrechner", "Conversor de moneda", "Convertitore di valuta", "Conversor de moedas", "Конвертер валют", "Döviz çevirici", "货币换算", "通貨換算", "환율 계산", "करेंसी कन्वर्टर", "Konversi mata uang", "Valuta-omrekenen", "Przelicznik walut", "Конвертер валют", "Převod měn", "Μετατροπέας νομισμάτων", "Valutaväxlare"],
["حاسبة البقشيش", "Tip calculator", "Calculateur de pourboire", "Trinkgeld-Rechner", "Calculadora de propinas", "Calcolatore di mancia", "Calculadora de gorjeta", "Калькулятор чаевых", "Bahşiş hesaplayıcı", "小费计算器", "チップ計算", "팁 계산", "टिप कैलकुलेटर", "Kalkulator tip", "Fooi-calculator", "Kalkulator napiwku", "Калькулятор чайових", "Kalkulačka spropitného", "Υπολογιστής φιλοδωρήματος", "Drickskalkylator"],
["مبلغ الفاتورة", "Bill amount", "Montant de l'addition", "Rechnungsbetrag", "Importe de la cuenta", "Totale conto", "Valor da conta", "Сумма счёта", "Hesap tutarı", "账单金额", "請求額", "청구 금액", "बिल की रकम", "Jumlah tagihan", "Rekeningbedrag", "Kwota rachunku", "Сума рахунку", "Částka účtu", "Ποσό λογαριασμού", "Notans belopp"],
["مبلغ البقشيش", "Tip amount", "Montant du pourboire", "Trinkgeldbetrag", "Importe de la propina", "Importo della mancia", "Valor da gorjeta", "Сумма чаевых", "Bahşiş tutarı", "小费金额", "チップ額", "팁 금액", "टिप की रकम", "Jumlah tip", "Fooibedrag", "Kwota napiwku", "Сума чайових", "Výše spropitného", "Ποσό φιλοδωρήματος", "Dricksbelopp"],
["كاش ولا كارت", "Cash or card", "Espèces ou carte", "Bargeld oder Karte", "Efectivo o tarjeta", "Contanti o carta", "Dinheiro ou cartão", "Наличные или карта", "Nakit mi kart mı", "现金还是刷卡", "現金またはカード", "현금 또는 카드", "कैश या कार्ड", "Tunai atau kartu", "Contant of kaart", "Gotówka lub karta", "Готівка або картка", "Hotově nebo kartou", "Μετρητά ή κάρτα", "Kontant eller kort"],
["جنيه مصري", "Egyptian pound", "Livre égyptienne", "Ägyptisches Pfund", "Libra egipcia", "Sterlina egiziana", "Libra egípcia", "Египетский фунт", "Mısır lirası", "埃及镑", "エジプトポンド", "이집트 파운드", "मिस्री पाउंड", "Pound Mesir", "Egyptisch pond", "Funt egipski", "Єгипетський фунт", "Egyptská libra", "Αιγυπτιακή λίρα", "Egyptiskt pund"],
["دولار أمريكي", "US dollar", "Dollar américain", "US-Dollar", "Dólar estadounidense", "Dollaro americano", "Dólar americano", "Доллар США", "ABD doları", "美元", "米ドル", "미국 달러", "अमेरिकी डॉलर", "Dolar AS", "Amerikaanse dollar", "Dolar amerykański", "Долар США", "Americký dolar", "Δολάριο ΗΠΑ", "Amerikansk dollar"],
["يورو", "Euro", "Euro", "Euro", "Euro", "Euro", "Euro", "Евро", "Euro", "欧元", "ユーロ", "유로", "यूरो", "Euro", "Euro", "Euro", "Євро", "Euro", "Ευρώ", "Euro"],
["جنيه إسترليني", "British pound", "Livre sterling", "Britisches Pfund", "Libra esterlina", "Sterlina britannica", "Libra esterlina", "Британский фунт", "İngiliz sterlini", "英镑", "英ポンド", "영국 파운드", "ब्रिटिश पाउंड", "Pound Inggris", "Brits pond", "Funt brytyjski", "Британський фунт", "Britská libra", "Βρετανική λίρα", "Brittiskt pund"],
["ريال سعودي", "Saudi riyal", "Riyal saoudien", "Saudi-Riyal", "Riyal saudí", "Riyal saudita", "Riyal saudita", "Саудовский риял", "Suudi riyali", "沙特里亚尔", "サウジリヤル", "사우디 리얄", "सऊदी रियाल", "Riyal Saudi", "Saoedische riyal", "Rial saudyjski", "Саудівський ріал", "Saúdský rijál", "Ριάλ Σαουδικής Αραβίας", "Saudisk riyal"],
["درهم إماراتي", "UAE dirham", "Dirham des Émirats", "VAE-Dirham", "Dírham de los EAU", "Dirham degli Emirati", "Dirham dos EAU", "Дирхам ОАЭ", "BAE dirhemi", "阿联酋迪拉姆", "UAEディルハム", "UAE 디르함", "यूएई दिरहम", "Dirham UEA", "VAE-dirham", "Dirham ZEA", "Дирхам ОАЕ", "Dirham SAE", "Ντιρχάμ ΗΑΕ", "Emiratisk dirham"],
["دينار كويتي", "Kuwaiti dinar", "Dinar koweïtien", "Kuwait-Dinar", "Dinar kuwaití", "Dinaro kuwaitiano", "Dinar kuwaitiano", "Кувейтский динар", "Kuveyt dinarı", "科威特第纳尔", "クウェートディナール", "쿠웨이트 디나르", "कुवैती दिनार", "Dinar Kuwait", "Koeweitse dinar", "Dinar kuwejcki", "Кувейтський динар", "Kuvajtský dinár", "Δηνάριο Κουβέιτ", "Kuwaitisk dinar"],
["ليرة تركية", "Turkish lira", "Livre turque", "Türkische Lira", "Lira turca", "Lira turca", "Lira turca", "Турецкая лира", "Türk lirası", "土耳其里拉", "トルコリラ", "터키 리라", "तुर्की लीरा", "Lira Turki", "Turkse lira", "Lira turecka", "Турецька ліра", "Turecká lira", "Τουρκική λίρα", "Turkisk lira"],
["روبول روسي", "Russian ruble", "Rouble russe", "Russischer Rubel", "Rublo ruso", "Rublo russo", "Rublo russo", "Российский рубль", "Rus rublesi", "俄罗斯卢布", "ロシアルーブル", "러시아 루블", "रूसी रूबल", "Rubel Rusia", "Russische roebel", "Rubel rosyjski", "Російський рубль", "Ruský rubl", "Ρούβλι Ρωσίας", "Rysk rubel"],
["روبلي روسي", "Russian ruble", "Rouble russe", "Russischer Rubel", "Rublo ruso", "Rublo russo", "Rublo russo", "Российский рубль", "Rus rublesi", "俄罗斯卢布", "ロシアルーブル", "러시아 루블", "रूसी रूबल", "Rubel Rusia", "Russische roebel", "Rubel rosyjski", "Російський рубль", "Ruský rubl", "Ρούβλι Ρωσίας", "Rysk rubel"],
["Type your question...", "Type your question...", "Posez votre question...", "Frage eingeben...", "Escribe tu pregunta...", "Scrivi la tua domanda...", "Escreva sua pergunta...", "Введите ваш вопрос...", "Sorunu yaz...", "输入你的问题...", "質問を入力...", "질문을 입력하세요...", "अपना सवाल लिखें...", "Tulis pertanyaanmu...", "Typ je vraag...", "Napisz pytanie...", "Введіть питання...", "Napiš otázku...", "Γράψε την ερώτησή σου...", "Skriv din fråga..."],
["Type your message here...", "Type your message here...", "Écrivez votre message...", "Nachricht eingeben...", "Escribe tu mensaje...", "Scrivi il tuo messaggio...", "Escreva sua mensagem...", "Введите сообщение...", "Mesajını yaz...", "在此输入消息...", "メッセージを入力...", "메시지를 입력하세요...", "अपना मैसेज यहाँ लिखें...", "Tulis pesanmu di sini...", "Typ je bericht hier...", "Napisz wiadomość tutaj...", "Введіть повідомлення...", "Napiš zprávu...", "Γράψε το μήνυμά σου εδώ...", "Skriv ditt meddelande här..."],
["Ask me anything about Egypt", "Ask me anything about Egypt", "Demandez-moi tout sur l'Égypte", "Frag mich alles über Ägypten", "Pregúntame lo que quieras sobre Egipto", "Chiedimi tutto sull'Egitto", "Pergunte o que quiser sobre o Egito", "Спросите меня о Египте", "Mısır hakkında her şeyi sor", "关于埃及，问我任何问题", "エジプトについて何でも聞いてください", "이집트에 대해 무엇이든 물어보세요", "मिस्र के बारे में कुछ भी पूछें", "Tanya apa saja tentang Mesir", "Vraag me alles over Egypte", "Zapytaj mnie o cokolwiek o Egipcie", "Запитайте мене про Єгипет", "Zeptej se na cokoli o Egyptě", "Ρώτησέ με ό,τι θέλεις για την Αίγυπτο", "Fråga mig vad som helst om Egypten"],
["", "Tips & scams", "", "", "", "", "", "", "", "", "チップと詐欺", "팁과 사기", "टिप और धोखे", "Tip dan penipuan", "Fooi en oplichting", "Napiwki i oszustwa", "Чайові та шахрайство", "Spropitné a podvody", "Φιλοδώρημα και απάτες", "Dricks och bedrägerier"],
["", "Places & fun", "", "", "", "", "", "", "", "", "行き先と遊び", "갈 만한 곳과 놀이", "जगहें और मज़ा", "Tempat dan hiburan", "Plekken en plezier", "Miejsca i zabawa", "Місця та розваги", "Místa a zábava", "Μέρη και διασκέδαση", "Platser och nöje"],
["", "SIM & internet", "", "", "", "", "", "", "", "", "SIMとインターネット", "SIM과 인터넷", "सिम और इंटरनेट", "SIM dan internet", "Sim en internet", "SIM i internet", "SIM та інтернет", "SIM a internet", "SIM και internet", "SIM och internet"]
["المترجم الفوري", "Instant translator", "Traducteur instantané", "Sofortübersetzer", "Traductor instantáneo", "Traduttore istantaneo", "Tradutor instantâneo", "Мгновенный переводчик", "Anında çevirmen", "即时翻译", "即時翻訳", "실시간 번역기", "तुरंत अनुवादक", "Penerjemah instan", "Directe vertaler", "Tłumacz natychmiastowy", "Миттєвий перекладач", "Okamžitý překladač", "Άμεσος μεταφραστής", "Direktöversättare"],
["الخريطة السياحية", "Tourist map", "Carte touristique", "Touristenkarte", "Mapa turístico", "Mappa turistica", "Mapa turístico", "Туристическая карта", "Turist haritası", "旅游地图", "観光マップ", "관광 지도", "पर्यटन नक्शा", "Peta wisata", "Toeristische kaart", "Mapa turystyczna", "Туристична карта", "Turistická mapa", "Τουριστικός χάρτης", "Turistkarta"],
["جولات جاهزة", "Ready-made tours", "Circuits prêts", "Fertige Touren", "Rutas preparadas", "Tour già pronti", "Roteiros prontos", "Готовые маршруты", "Hazır turlar", "现成路线", "おすすめツアー", "준비된 투어", "तैयार टूर", "Tur siap pakai", "Kant-en-klare routes", "Gotowe trasy", "Готові тури", "Hotové okruhy", "Έτοιμες διαδρομές", "Färdiga turer"],
["سر الكنز", "The treasure secret", "Le secret du trésor", "Das Schatzgeheimnis", "El secreto del tesoro", "Il segreto del tesoro", "O segredo do tesouro", "Тайна сокровища", "Hazinenin sırrı", "宝藏之谜", "宝物の秘密", "보물의 비밀", "खजाने का रहस्य", "Rahasia harta karun", "Het geheim van de schat", "Sekret skarbu", "Таємниця скарбу", "Tajemství pokladu", "Το μυστικό του θησαυρού", "Skattens hemlighet"],
["رحلات يوم واحد", "Day trips", "Excursions d'un jour", "Tagesausflüge", "Excursiones de un día", "Gite di un giorno", "Passeios de um dia", "Однодневные поездки", "Günübirlik geziler", "一日游", "日帰り旅行", "당일 여행", "एक दिन की यात्रा", "Tur sehari", "Dagtochten", "Wycieczki jednodniowe", "Одноденні поїздки", "Jednodenní výlety", "Ημερήσιες εκδρομές", "Dagsutflykter"],
["مواصلات بأسعار رسمية", "Transport at official prices", "Transports aux prix officiels", "Verkehr zu offiziellen Preisen", "Transporte a precios oficiales", "Trasporti a prezzi ufficiali", "Transporte a preços oficiais", "Транспорт по официальным ценам", "Resmi fiyatlarla ulaşım", "官方价格交通", "公定料金の交通", "공식 요금 교통", "आधिकारिक दरों पर परिवहन", "Transportasi tarif resmi", "Vervoer tegen officiële prijzen", "Transport w oficjalnych cenach", "Транспорт за офіційними цінами", "Doprava za oficiální ceny", "Μεταφορές σε επίσημες τιμές", "Transport till officiella priser"],
["أهلا بك يا صديقي في مصر", "Welcome to Egypt, my friend", "Bienvenue en Égypte, mon ami", "Willkommen in Ägypten, mein Freund", "Bienvenido a Egipto, amigo mío", "Benvenuto in Egitto, amico mio", "Bem-vindo ao Egito, meu amigo", "Добро пожаловать в Египет, друг", "Mısır'a hoş geldin dostum", "欢迎来到埃及，我的朋友", "エジプトへようこそ、友よ", "이집트에 오신 것을 환영합니다, 친구", "मिस्र में आपका स्वागत है, मेरे दोस्त", "Selamat datang di Mesir, teman", "Welkom in Egypte, mijn vriend", "Witaj w Egipcie, przyjacielu", "Вітаю в Єгипті, друже", "Vítej v Egyptě, příteli", "Καλώς ήρθες στην Αίγυπτο, φίλε μου", "Välkommen till Egypten, min vän"],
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
  var BUSY = false, QSET = [], QT = null;
  function walkRoot(root) {
    if (!MAP || !root || !root.nodeType) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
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
  function walk() { if (!MAP || !document.body) return; walkRoot(document.body); }
  function all() {
    if (BUSY) return;
    BUSY = true;
    try {
      var c0 = cur();
      if (c0 !== MAPLANG) { MAP = build(); MAPLANG = c0; ISAR = (c0 === 'ar'); }
      walk(); applyAttrs(); applyChip();
    } catch (e) {}
    BUSY = false;
  }
  function queueNode(el) {
    if (!el || !el.nodeType) return;
    if (el.nodeType !== 1) { el = el.parentNode; if (!el) return; }
    if (QSET.indexOf(el) < 0) QSET.push(el);
    if (QT) clearTimeout(QT);
    QT = setTimeout(function () {
      QT = null;
      var list = QSET; QSET = [];
      if (BUSY) return;
      BUSY = true;
      try { for (var i = 0; i < list.length; i++) { if (list[i].isConnected) walkRoot(list[i]); } } catch (e) {}
      BUSY = false;
    }, 180);
  }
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
    var mo = new MutationObserver(function (recs) {
      if (BUSY) { setTimeout(function () { queueNode(document.body); }, 300); return; }
      for (var i = 0; i < recs.length; i++) {
        var r = recs[i];
        if (r.type === 'characterData') { queueNode(r.target); continue; }
        var an = r.addedNodes;
        for (var j = 0; an && j < an.length; j++) queueNode(an[j]);
      }
    });
    try { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
    window.addEventListener('load', function () { setTimeout(all, 300); setTimeout(all, 1400); });
    document.addEventListener('click', function () { setTimeout(all, 400); setTimeout(all, 1300); }, true);
  }
  function hookText() {
    return;
    if (window.__i20hook) return;
    try {
      var d = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
      if (!d || !d.set) return;
      Object.defineProperty(Node.prototype, 'textContent', {
        configurable: true,
        get: d.get,
        set: function (v) {
          try {
            if (typeof v === 'string' && MAP && !BUSY && v.length < 120) {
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
    try { window.__i20hit = function (x) { return hit(String(x)); }; } catch (e) {}
    try { start(); } catch (e) { window.__i20err = String(e); }
    hookText();
    if (!window.__i20loop) {
      var tick = function () {
        try {
          var c2 = cur();
          if (c2 !== MAPLANG) {
            MAPLANG = c2; ISAR = (c2 === 'ar'); MAP = build();
            try { document.documentElement.lang = c2; document.documentElement.dir = (c2 === 'ar' ? 'rtl' : 'ltr'); document.body.dir = (c2 === 'ar' ? 'rtl' : 'ltr'); } catch (e) {}
            all();
          }
        } catch (e) {}
      };
      new MutationObserver(tick).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
      window.__i20loop = 1;
      tick();
    }
  }
  window.__i20apply = all;
  try { document.addEventListener('click', function () {
    var run = function () { try { all(); } catch (e) {} };
    setTimeout(run, 0); setTimeout(run, 400);
  }, true); } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 1200);
  setTimeout(boot, 3000);
})();
