window.INITIAL_AGENTS = [
  { id: 'rita', name: 'Rita', role: 'Pomysły / Research', zone: 'product', status: 'waiting', currentTask: 'Przygotowała 3 nisze pod start sklepu od zera', avatarColor: '#ec4899', isoX: 165, isoY: 135 },
  { id: 'kamil', name: 'Kamil', role: 'Katalog i opisy', zone: 'product', status: 'waiting', currentTask: 'Zaprojektował strukturę kategorii sklepu', avatarColor: '#a855f7', isoX: 255, isoY: 180 },
  { id: 'wiktor-wika', name: 'Wiktor & Wika', role: 'Treści wideo / Viral', zone: 'product', status: 'working', currentTask: 'Analizują formaty wideo pod TikToka i Reelsy', avatarColor: '#f43f5e', isoX: 120, isoY: 205 },
  { id: 'sonia', name: 'Sonia', role: 'Marketing i Social', zone: 'product', status: 'working', currentTask: 'Przygotowuje plan komunikacji na otwarcie sklepu', avatarColor: '#d946ef', isoX: 205, isoY: 245 },
  { id: 'leon', name: 'Leon', role: 'Dostawy i logistyka', zone: 'operations', status: 'working', currentTask: 'Porównuje cenniki kurierów i paczkomatów dla nowego sklepu', avatarColor: '#3b82f6', isoX: 465, isoY: 135 },
  { id: 'hania', name: 'Hania', role: 'Jakość i zwroty', zone: 'operations', status: 'idle', currentTask: 'Przygotowuje wzór polityki zwrotów i reklamacji', avatarColor: '#06b6d4', isoX: 555, isoY: 180 },
  { id: 'oskar', name: 'Oskar', role: 'Obsługa klienta', zone: 'operations', status: 'idle', currentTask: 'Gotowy do obsługi skrzynki po uruchomieniu sklepu', avatarColor: '#0ea5e9', isoX: 495, isoY: 235 },
  { id: 'ryszard', name: 'Ryszard', role: 'Brygadzista / Analityka', zone: 'growth', status: 'waiting', currentTask: 'Wyliczył minimalną marżę i próg opłacalności', avatarColor: '#10b981', isoX: 185, isoY: 365 },
  { id: 'strozak', name: 'Stróżak', role: 'Szef zespołu', zone: 'management', status: 'working', currentTask: 'Koordynuje plan uruchomienia sklepu od zera', avatarColor: '#f59e0b', isoX: 465, isoY: 355 },
  { id: 'ja', name: 'TY (Decydent)', role: 'Właściciel / Akceptacje', zone: 'management', status: 'working', currentTask: 'Centrum decyzyjne - zatwierdzasz wszystkie ruchy zespołu', avatarColor: '#eab308', isoX: 545, isoY: 405, isBoss: true },
];
window.INITIAL_PENDING_ACTIONS = [
  { id: 'act-1', agentId: 'rita', agentName: 'Rita', agentRole: 'Pomysły / Research', category: 'Faza 1 - Wybór niszy', title: 'Wybór kierunku sklepu: 3 propozycje z wysoką marżą', summary: 'Przeanalizowałam nisze łatwe do uruchomienia na start bez wielkiego magazynu.', details: 'PROPOZYCJA A: Akcesoria ergonomiczne do pracy przy biurku i domu (marża 45-60%, niski odsetek zwrotów).\nPROPOZYCJA B: Akcesoria premium do pielęgnacji aut (kosmetyki + mikrofibry).\nPROPOZYCJA C: Organizacja warsztatu i garażu (uchwyty, tablice, pojemniki).\n\nZatwierdzenie (TAK) otworzy zespołowi Fazę 2: wybór silnika sklepu i pierwsze karty produktów.', createdAt: 'Start', status: 'PENDING' },
  { id: 'act-2', agentId: 'kamil', agentName: 'Kamil', agentRole: 'Katalog i opisy', category: 'Faza 1 - Architektura sklepu', title: 'Szkielet kategorii i standard kart produktowych', summary: 'Gotowy szablon drzewa kategorii (max 2 kliknięcia do produktu) oraz wzór opisu.', details: 'Struktura sklepu:\n1. Strona główna -> Bestsellery / Zestawy startowe / Nowości\n2. Karta produktu: Nagłówek problem-rozwiązanie + 4 punkty korzyści + tabela wymiarów + sekcja FAQ.\n3. Brak zgody na publikację bez Twojego kliknięcia TAK.', createdAt: 'Start', status: 'PENDING' },
  { id: 'act-3', agentId: 'ryszard', agentName: 'Ryszard', agentRole: 'Brygadzista / Analityka', category: 'Faza 1 - Finanse i marża', title: 'Zasady polityki cenowej i bezpiecznik budżetu', summary: 'Ustalenie minimalnej marży brutto na poziomie 38% oraz blokady wydatków reklamowych.', details: 'Rekomendacja:\n- Minimalna marża po odliczeniu prowizji bramki płatniczej i pakowania: 38%.\n- Budżet reklamowy na start: 0 PLN (blokada twarda do momentu uruchomienia sklepu).\n- Dzienny limit zużycia tokenów AI dla całego biura: 2.00 USD.', createdAt: 'Start', status: 'PENDING' },
];
window.PHASE_2_ACTIONS = [
  { id: 'act-4', agentId: 'strozak', agentName: 'Stróżak', agentRole: 'Szef zespołu', category: 'Faza 2 - Silnik sklepu', title: 'Wybór platformy: Shopify vs WooCommerce (rekomendacja)', summary: 'Zestawienie kosztów i szybkości uruchomienia sklepu od zera w 48h.', details: 'REKOMENDACJA ZESPOŁU:\n- Opcja 1: Shopify (ok. 130 zł/mies.) - gotowy hosting, szybkie płatności BLIK/Przelewy24, najprostsze API dla naszych agentów.\n- Opcja 2: WooCommerce (własny hosting ok. 30 zł/mies.) - pełna własność, brak prowizji od sprzedaży, idealne pod integrację z BaseLinkerem.', createdAt: 'Faza 2', status: 'PENDING' },
  { id: 'act-5', agentId: 'leon', agentName: 'Leon', agentRole: 'Dostawy i logistyka', category: 'Faza 2 - Logistyka', title: 'Cennik dostaw dla klientów i darmowa wysyłka od 199 zł', summary: 'Gotowa tabela metod dostawy (InPost Paczkomat, Kurier DPD, Orlen Paczka).', details: 'Propozycja stawek w koszyku:\n- InPost Paczkomat 24/7: 13,99 zł\n- Orlen Paczka: 11,99 zł\n- Kurier DPD: 16,99 zł\n- Darmowa dostawa powyżej 199 zł (zabezpiecza marżę 38%).', createdAt: 'Faza 2', status: 'PENDING' },
];
window.INITIAL_SIGNALS = [
  { id: 'sig-1', department: 'Finanse', level: 'ok', message: 'Budżet reklamowy: 0 PLN (twarda blokada aktywna)' },
  { id: 'sig-2', department: 'Konkurencja', level: 'warning', message: 'Rita monitoruje ceny top 5 sklepów w wybranej niszy' },
  { id: 'sig-3', department: 'Dostawy', level: 'ok', message: 'Leon przygotował siatkę stawek InPost / DPD' },
  { id: 'sig-4', department: 'Reklamy', level: 'ok', message: 'Brak aktywnych kampanii - tryb budowy sklepu' },
  { id: 'sig-5', department: 'Kalendarz', level: 'warning', message: 'Kamień milowy: Wybór platformy i pierwszych 20 SKU' },
  { id: 'sig-6', department: 'Jakość', level: 'ok', message: 'Hania przygotowuje regulamin i politykę zwrotów' },
  { id: 'sig-7', department: 'Konwersja', level: 'ok', message: 'Ryszard pilnuje progu marży minimalnej (38%)' },
  { id: 'sig-8', department: 'Klienci', level: 'ok', message: 'Oskar przygotowuje szablony odpowiedzi na pytania' },
];
window.INITIAL_MESSAGES = [
  { id: 'm1', time: 'Teraz', from: 'Stróżak', to: 'Wszyscy', text: 'Zespół w pełnej gotowości. Wpiszcie Szefowi konkretne propozycje do zatwierdzenia.' },
  { id: 'm2', time: 'Teraz', from: 'Rita', to: 'Kamil', text: 'Analizuję produkty o najwyższej marży i najmniejszej liczbie zwrotów.' },
  { id: 'm3', time: 'Teraz', from: 'Leon', to: 'Ryszard', text: 'Sprawdzam koszt pakowania kartonu, żeby nie zjadł nam marży 38%.' },
  { id: 'm4', time: 'Teraz', from: 'Sonia', to: 'Wiktor & Wika', text: 'Szykujcie 3 krótkie scenariusze wideo na dzień otwarcia sklepu.' },
];