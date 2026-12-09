window.PROJECT_MODES = {
  ecommerce: {
    label: 'Sklep E-commerce',
    goal: 'Wybrać niszę, zatwierdzić strukturę katalogu, cennik dostaw i wygenerować pliki sklepu.',
    roles: {
      rita: { role: 'Research i Nisze', task: 'Analizuje nisze o wysokiej marży i niskich zwrotach' },
      kamil: { role: 'Katalog i SEO', task: 'Projektuje strukturę kategorii i karty produktów' },
      'wiktor-wika': { role: 'Wideo i Viral', task: 'Tworzy scenariusze pod TikTok, Reels i Shorts' },
      sonia: { role: 'Marketing i Social', task: 'Planuje komunikację i lejek pozyskiwania klientów' },
      leon: { role: 'Dostawy i Logistyka', task: 'Dobiera kurierów, paczkomaty i progi darmowej dostawy' },
      hania: { role: 'Jakość i Regulamin', task: 'Przygotowuje politykę zwrotów, RODO i regulamin' },
      oskar: { role: 'Obsługa Klienta', task: 'Tworzy szablony odpowiedzi i procedury wsparcia' },
      ryszard: { role: 'Finanse i Marża', task: 'Wylicza próg rentowności, podatki i marżę minimalną' },
      strozak: { role: 'Szef Projektu', task: 'Koordynuje uruchomienie sklepu od zera' },
      ja: { role: 'Właściciel / Decydent', task: 'Zatwierdza każdy wariant i kierunek projektu' }
    },
    initialActions: [
      {
        id: 'ec-1', agentId: 'rita', agentName: 'Rita', category: 'Krok 1 • Wybór niszy',
        title: 'Wybór kierunku sklepu – wskaż jeden wariant',
        summary: 'Wybierz dokładnie jedną niszę, na której cały zespół oprze kolejne kroki.',
        options: [
          { id: 'opt-a', label: 'Opcja A: Ergonomia biura i domu', text: 'Podstawki pod laptopy, organizery kabli, uchwyty monitorów. Marża 45–60%, niski odsetek zwrotów, łatwa wysyłka paczkomatem.' },
          { id: 'opt-b', label: 'Opcja B: Auto-detailing i pielęgnacja aut', text: 'Zestawy mikrofibr, aplikatory, kosmetyki samochodowe. Wysoka powtarzalność zakupów i sprzedaż zestawami.' },
          { id: 'opt-c', label: 'Opcja C: Organizacja garażu i warsztatu', text: 'Tablice narzędziowe, uchwyty ścienne, pojemniki modułowe. Konkretny klient decyzyjny, wysoka wartość koszyka.' }
        ],
        createdAt: 'Start', status: 'PENDING'
      },
      {
        id: 'ec-2', agentId: 'ryszard', agentName: 'Ryszard', category: 'Krok 1 • Bezpiecznik finansowy',
        title: 'Polityka marży minimalnej i limitu budżetu',
        summary: 'Zatwierdzenie twardych ram finansowych przed budową oferty.',
        details: '• Minimalna marża brutto po odliczeniu prowizji bramki i kartonu: 38%.\n• Budżet reklamowy na etapie budowy: 0 PLN (twarda blokada).\n• Limit dzienny API AI: 2.00 USD.',
        artifactName: 'polityka_marzy.txt',
        artifactContent: 'MINIMALNA_MARZA=38%\nBUDZET_REKLAMOWY_START=0_PLN\nDARMOWA_DOSTAWA_OD=199_PLN',
        createdAt: 'Start', status: 'PENDING'
      }
    ]
  },
  software: {
    label: 'Budowa Aplikacji / Software',
    goal: 'Zdefiniować architekturę aplikacji, bazę danych, interfejs oraz wygenerować gotowe moduły kodu.',
    roles: {
      rita: { role: 'Analityk Funkcji / UX', task: 'Rozpisuje przypadki użycia i przepływ użytkownika' },
      kamil: { role: 'Architekt Kodu', task: 'Projektuje strukturę plików, komponenty i logikę aplikacji' },
      'wiktor-wika': { role: 'Prototypowanie UI', task: 'Tworzy widoki, formularze i interaktywne ekrany' },
      sonia: { role: 'Dokumentacja i Onboarding', task: 'Pisze instrukcje wdrożenia i opisy funkcji' },
      leon: { role: 'Integracje i API', task: 'Łączy aplikację z zewnętrznymi usługami i webhookami' },
      hania: { role: 'Tester QA / Bezpieczeństwo', task: 'Wykrywa błędy składni, luki i brzegowe przypadki' },
      oskar: { role: 'Wsparcie Wdrożenia', task: 'Przygotowuje konfigurację hostingu i środowisk' },
      ryszard: { role: 'Optymalizacja i Koszty', task: 'Pilnuje wydajności zapytań i kosztów infrastruktury' },
      strozak: { role: 'Tech Lead / Szef', task: 'Pilnuje spójności architektury i kolejności zadań' },
      ja: { role: 'Product Owner / Decydent', task: 'Wybiera warianty architektury i zatwierdza kod' }
    },
    initialActions: [
      {
        id: 'sw-1', agentId: 'kamil', agentName: 'Kamil', category: 'Architektura • Stack',
        title: 'Wybór architektury aplikacji – wskaż jeden wariant',
        summary: 'Zdecyduj, w jakim modelu budujemy obecną aplikację.',
        options: [
          { id: 'sw-a', label: 'Wariant A: Lekka aplikacja SPA (HTML/JS + Supabase)', text: 'Zero instalacji lokalnie, hosting na GitHub Pages, trwała baza danych w chmurze Supabase przez REST API.' },
          { id: 'sw-b', label: 'Wariant B: Aplikacja lokalna Offline-First (LocalStorage + Eksport JSON)', text: 'Pełna prywatność danych wyłącznie w przeglądarce użytkownika z kopią zapasową do pliku JSON.' },
          { id: 'sw-c', label: 'Wariant C: Aplikacja 3D / Wizualna (Three.js + Moduły ES)', text: 'Interaktywna scena 3D w przeglądarce z panelem bocznym i eksportem raportów PDF/CSV.' }
        ],
        createdAt: 'Start', status: 'PENDING'
      }
    ]
  },
  custom: {
    label: 'Projekt Własny / Dowolny',
    goal: 'Realizacja Twojego indywidualnego projektu według przypisanych ról zespołu.',
    roles: {
      rita: { role: 'Research i Analiza', task: 'Zbiera dane, porównuje opcje i szuka rozwiązań' },
      kamil: { role: 'Główny Wykonawca', task: 'Tworzy strukturę, treść i główne komponenty projektu' },
      'wiktor-wika': { role: 'Koncepcja i Wizualia', task: 'Przygotowuje materiały graficzne, wideo i prezentacje' },
      sonia: { role: 'Komunikacja i Oferta', task: 'Redaguje teksty sprzedażowe, maile i komunikaty' },
      leon: { role: 'Procesy i Narzędzia', task: 'Układa przepływ pracy, automatyzacje i logistykę' },
      hania: { role: 'Kontrola Jakości', task: 'Weryfikuje poprawność, zgodność i ryzyka' },
      oskar: { role: 'Relacje i Klienci', task: 'Przygotowuje obsługę zapytań i standardy kontaktu' },
      ryszard: { role: 'Kalkulacje i Budżet', task: 'Liczy opłacalność, ceny, marże i koszty' },
      strozak: { role: 'Koordynator Zespołu', task: 'Rozdziela zadania i pilnuje celu projektu' },
      ja: { role: 'Decydent', task: 'Podejmuje ostateczne decyzje TAK/NIE' }
    },
    initialActions: []
  }
};

window.BASE_AGENTS = [
  { id: 'rita', name: 'Rita', zone: 'product', status: 'waiting', avatarColor: '#ec4899', isoX: 165, isoY: 135 },
  { id: 'kamil', name: 'Kamil', zone: 'product', status: 'waiting', avatarColor: '#a855f7', isoX: 255, isoY: 180 },
  { id: 'wiktor-wika', name: 'Wiktor & Wika', zone: 'product', status: 'working', avatarColor: '#f43f5e', isoX: 120, isoY: 205 },
  { id: 'sonia', name: 'Sonia', zone: 'product', status: 'working', avatarColor: '#d946ef', isoX: 205, isoY: 245 },
  { id: 'leon', name: 'Leon', zone: 'operations', status: 'working', avatarColor: '#3b82f6', isoX: 465, isoY: 135 },
  { id: 'hania', name: 'Hania', zone: 'operations', status: 'idle', avatarColor: '#06b6d4', isoX: 555, isoY: 180 },
  { id: 'oskar', name: 'Oskar', zone: 'operations', status: 'idle', avatarColor: '#0ea5e9', isoX: 495, isoY: 235 },
  { id: 'ryszard', name: 'Ryszard', zone: 'growth', status: 'waiting', avatarColor: '#10b981', isoX: 185, isoY: 365 },
  { id: 'strozak', name: 'Stróżak', zone: 'management', status: 'working', avatarColor: '#f59e0b', isoX: 465, isoY: 355 },
  { id: 'ja', name: 'TY (Decydent)', zone: 'management', status: 'working', avatarColor: '#eab308', isoX: 545, isoY: 405, isBoss: true }
];

window.INITIAL_SIGNALS = [
  { id: 'sig-1', department: 'Finanse', level: 'ok', message: 'Kontrola kosztów i marży aktywna' },
  { id: 'sig-2', department: 'Pamięć AI', level: 'ok', message: 'Zespół korzysta z zatwierdzonych decyzji' },
  { id: 'sig-3', department: 'Artefakty', level: 'ok', message: 'Generowanie gotowych plików do pobrania' },
  { id: 'sig-4', department: 'Bezpiecznik', level: 'ok', message: 'Tryb Draft Only – zero akcji bez Twojego TAK' }
];

window.INITIAL_MESSAGES = [
  { id: 'm1', time: 'Teraz', from: 'Stróżak', to: 'Wszyscy', text: 'System przełączony w tryb uniwersalny z pamięcią decyzji i wyborem pojedynczych opcji.' },
  { id: 'm2', time: 'Teraz', from: 'Kamil', to: 'Stróżak', text: 'Gotowy do generowania konkretnych plików, kodu i struktur do pobrania.' }
];