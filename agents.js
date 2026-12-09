window.INITIAL_AGENTS = [
  { id: 'rita', name: 'Rita', role: 'PomysĹ‚y / Research', zone: 'product', status: 'waiting', currentTask: 'PrzygotowaĹ‚a 3 nisze pod start sklepu od zera', avatarColor: '#ec4899', isoX: 165, isoY: 135 },
  { id: 'kamil', name: 'Kamil', role: 'Katalog i opisy', zone: 'product', status: 'waiting', currentTask: 'ZaprojektowaĹ‚ strukturÄ™ kategorii sklepu', avatarColor: '#a855f7', isoX: 255, isoY: 180 },
  { id: 'wiktor-wika', name: 'Wiktor & Wika', role: 'TreĹ›ci wideo / Viral', zone: 'product', status: 'working', currentTask: 'AnalizujÄ… formaty wideo pod TikToka i Reelsy', avatarColor: '#f43f5e', isoX: 120, isoY: 205 },
  { id: 'sonia', name: 'Sonia', role: 'Marketing i Social', zone: 'product', status: 'working', currentTask: 'Przygotowuje plan komunikacji na otwarcie sklepu', avatarColor: '#d946ef', isoX: 205, isoY: 245 },
  { id: 'leon', name: 'Leon', role: 'Dostawy i logistyka', zone: 'operations', status: 'working', currentTask: 'PorĂłwnuje cenniki kurierĂłw i paczkomatĂłw dla nowego sklepu', avatarColor: '#3b82f6', isoX: 465, isoY: 135 },
  { id: 'hania', name: 'Hania', role: 'JakoĹ›Ä‡ i zwroty', zone: 'operations', status: 'idle', currentTask: 'Przygotowuje wzĂłr polityki zwrotĂłw i reklamacji', avatarColor: '#06b6d4', isoX: 555, isoY: 180 },
  { id: 'oskar', name: 'Oskar', role: 'ObsĹ‚uga klienta', zone: 'operations', status: 'idle', currentTask: 'Gotowy do obsĹ‚ugi skrzynki po uruchomieniu sklepu', avatarColor: '#0ea5e9', isoX: 495, isoY: 235 },
  { id: 'ryszard', name: 'Ryszard', role: 'Brygadzista / Analityka', zone: 'growth', status: 'waiting', currentTask: 'WyliczyĹ‚ minimalnÄ… marĹĽÄ™ i prĂłg opĹ‚acalnoĹ›ci', avatarColor: '#10b981', isoX: 185, isoY: 365 },
  { id: 'strozak', name: 'StrĂłĹĽak', role: 'Szef zespoĹ‚u', zone: 'management', status: 'working', currentTask: 'Koordynuje plan uruchomienia sklepu od zera', avatarColor: '#f59e0b', isoX: 465, isoY: 355 },
  { id: 'ja', name: 'TY (Decydent)', role: 'WĹ‚aĹ›ciciel / Akceptacje', zone: 'management', status: 'working', currentTask: 'Centrum decyzyjne â€“ zatwierdzasz wszystkie ruchy zespoĹ‚u', avatarColor: '#eab308', isoX: 545, isoY: 405, isBoss: true },
];

window.INITIAL_PENDING_ACTIONS = [
  {
    id: 'act-1', agentId: 'rita', agentName: 'Rita', agentRole: 'PomysĹ‚y / Research', category: 'Faza 1 â€˘ WybĂłr niszy',
    title: 'WybĂłr kierunku sklepu: 3 propozycje z wysokÄ… marĹĽÄ…',
    summary: 'PrzeanalizowaĹ‚am nisze Ĺ‚atwe do uruchomienia na start bez wielkiego magazynu.',
    details: 'PROPOZYCJA A: Akcesoria ergonomiczne do pracy przy biurku i domu (marĹĽa 45-60%, niski odsetek zwrotĂłw).\nPROPOZYCJA B: Akcesoria premium do pielÄ™gnacji aut (kosmetyki + mikrofibry â€“ wysoka powtarzalnoĹ›Ä‡ zakupĂłw).\nPROPOZYCJA C: Organizacja warsztatu i garaĹĽu (uchwyty, tablice, pojemniki â€“ konkretny klient decyzyjny).\n\nZatwierdzenie (TAK) otworzy zespoĹ‚owi FazÄ™ 2: wybĂłr silnika sklepu i pierwsze karty produktĂłw.',
    createdAt: 'Start', status: 'PENDING',
  },
  {
    id: 'act-2', agentId: 'kamil', agentName: 'Kamil', agentRole: 'Katalog i opisy', category: 'Faza 1 â€˘ Architektura sklepu',
    title: 'Szkielet kategorii i standard kart produktowych',
    summary: 'Gotowy szablon drzewa kategorii (max 2 klikniÄ™cia do produktu) oraz wzĂłr opisu.',
    details: 'Struktura sklepu:\n1. Strona gĹ‚Ăłwna -> Bestsellery / Zestawy startowe / NowoĹ›ci\n2. Karta produktu: NagĹ‚Ăłwek problem-rozwiÄ…zanie + 4 punkty korzyĹ›ci + tabela wymiarĂłw + sekcja FAQ.\n3. Brak zgody na publikacjÄ™ bez Twojego klikniÄ™cia TAK.',
    createdAt: 'Start', status: 'PENDING',
  },
  {
    id: 'act-3', agentId: 'ryszard', agentName: 'Ryszard', agentRole: 'Brygadzista / Analityka', category: 'Faza 1 â€˘ Finanse i marĹĽa',
    title: 'Zasady polityki cenowej i bezpiecznik budĹĽetu',
    summary: 'Ustalenie minimalnej marĹĽy brutto na poziomie 38% oraz blokady wydatkĂłw reklamowych.',
    details: 'Rekomendacja:\n- Minimalna marĹĽa po odliczeniu prowizji bramki pĹ‚atniczej i pakowania: 38%.\n- BudĹĽet reklamowy na start: 0 PLN (blokada twarda do momentu uruchomienia sklepu).\n- Dzienny limit zuĹĽycia tokenĂłw AI dla caĹ‚ego biura: 2.00 USD.',
    createdAt: 'Start', status: 'PENDING',
  },
];

window.PHASE_2_ACTIONS = [
  {
    id: 'act-4', agentId: 'strozak', agentName: 'StrĂłĹĽak', agentRole: 'Szef zespoĹ‚u', category: 'Faza 2 â€˘ Silnik sklepu',
    title: 'WybĂłr platformy: Shopify vs WooCommerce (rekomendacja)',
    summary: 'Zestawienie kosztĂłw i szybkoĹ›ci uruchomienia sklepu od zera w 48h.',
    details: 'REKOMENDACJA ZESPOĹU:\n- Opcja 1: Shopify (ok. 130 zĹ‚/mies.) â€“ gotowy hosting, szybkie pĹ‚atnoĹ›ci BLIK/Przelewy24, najprostsze API dla naszych agentĂłw.\n- Opcja 2: WooCommerce (wĹ‚asny hosting ok. 30 zĹ‚/mies.) â€“ peĹ‚na wĹ‚asnoĹ›Ä‡, brak prowizji od sprzedaĹĽy, idealne pod integracjÄ™ z BaseLinkerem.\n\nKliknij TAK, abyĹ›my przygotowali checklistÄ™ konfiguracji wybranego silnika.',
    createdAt: 'Faza 2', status: 'PENDING',
  },
  {
    id: 'act-5', agentId: 'leon', agentName: 'Leon', agentRole: 'Dostawy i logistyka', category: 'Faza 2 â€˘ Logistyka',
    title: 'Cennik dostaw dla klientĂłw i darmowa wysyĹ‚ka od 199 zĹ‚',
    summary: 'Gotowa tabela metod dostawy (InPost Paczkomat, Kurier DPD, Orlen Paczka).',
    details: 'Propozycja stawek w koszyku:\n- InPost Paczkomat 24/7: 13,99 zĹ‚\n- Orlen Paczka: 11,99 zĹ‚\n- Kurier DPD: 16,99 zĹ‚\n- Darmowa dostawa powyĹĽej 199 zĹ‚ (zabezpiecza marĹĽÄ™ 38% wyliczonÄ… przez Ryszarda).',
    createdAt: 'Faza 2', status: 'PENDING',
  },
];

window.INITIAL_SIGNALS = [
  { id: 'sig-1', department: 'Finanse', level: 'ok', message: 'BudĹĽet reklamowy: 0 PLN (twarda blokada aktywna)' },
  { id: 'sig-2', department: 'Konkurencja', level: 'warning', message: 'Rita monitoruje ceny top 5 sklepĂłw w wybranej niszy' },
  { id: 'sig-3', department: 'Dostawy', level: 'ok', message: 'Leon przygotowaĹ‚ siatkÄ™ stawek InPost / DPD' },
  { id: 'sig-4', department: 'Reklamy', level: 'ok', message: 'Brak aktywnych kampanii â€“ tryb budowy sklepu' },
  { id: 'sig-5', department: 'Kalendarz', level: 'warning', message: 'KamieĹ„ milowy: WybĂłr platformy i pierwszych 20 SKU' },
  { id: 'sig-6', department: 'JakoĹ›Ä‡', level: 'ok', message: 'Hania przygotowuje regulamin i politykÄ™ zwrotĂłw' },
  { id: 'sig-7', department: 'Konwersja', level: 'ok', message: 'Ryszard pilnuje progu marĹĽy minimalnej (38%)' },
  { id: 'sig-8', department: 'Klienci', level: 'ok', message: 'Oskar przygotowuje szablony odpowiedzi na pytania' },
];

window.INITIAL_MESSAGES = [
  { id: 'm1', time: 'Teraz', from: 'StrĂłĹĽak', to: 'Wszyscy', text: 'ZespĂłĹ‚ w peĹ‚nej gotowoĹ›ci. Wpiszcie Szefowi konkretne propozycje do zatwierdzenia.' },
  { id: 'm2', time: 'Teraz', from: 'Rita', to: 'Kamil', text: 'AnalizujÄ™ produkty o najwyĹĽszej marĹĽy i najmniejszej liczbie zwrotĂłw.' },
  { id: 'm3', time: 'Teraz', from: 'Leon', to: 'Ryszard', text: 'Sprawdzam koszt pakowania kartonu, ĹĽeby nie zjadĹ‚ nam marĹĽy 38%.' },
  { id: 'm4', time: 'Teraz', from: 'Sonia', to: 'Wiktor & Wika', text: 'Szykujcie 3 krĂłtkie scenariusze wideo na dzieĹ„ otwarcia sklepu.' },
];