window.generateTeamDrafts = async function(apiKey, briefInput, contextData) {
  const { modeLabel, agentsList, approvedDecisions } = contextData;
  const teamRoster = agentsList
    .filter(a => !a.isBoss)
    .map(a => `- ${a.name} (id: "${a.id}"): ${a.role} – ${a.currentTask}`)
    .join('\n');

  const memoryBlock = approvedDecisions.length > 0
    ? approvedDecisions.map((d, i) => `${i + 1}. [${d.agentName}] ${d.title}: ${d.chosenText}`).join('\n')
    : 'Brak wcześniejszych zatwierdzonych decyzji – to początek projektu.';

  const prompt = `Jesteś zespołem projektowym pracującym w trybie: "${modeLabel}".
AKTUALNY SKŁAD I ROLE ZESPOŁU:
${teamRoster}

DOTYCHCZASOWE ZATWIERDZONE DECYZJE WŁAŚCICIELA (TRZYMAJ SIĘ ICH ŚCIŚLE):
${memoryBlock}

NOWE POLECENIE OD WŁAŚCICIELA:
"${briefInput}"

ZASADY GENEROWANIA ODPOWIEDZI:
1. Wygeneruj dokładnie 3 konkretne karty zadań (szkice) od najlepiej dopasowanych agentów z powyższego składu.
2. Jeśli zadanie wymaga wyboru między wariantami (np. wybór niszy, technologii, dostawcy, architektury), ZAWSZE użyj pola "options" (tablica 2 lub 3 osobnych wariantów do indywidualnego kliknięcia przez właściciela) i zostaw "details": "".
3. Jeśli zadanie jest konkretnym wykonaniem (np. kod aplikacji, struktura CSV, regulamin, kalkulacja), zostaw "options": [] i wypełnij "details" (konkretny opis) ORAZ "artifactName" (np. "kod.html", "produkty.csv", "plan.md") i "artifactContent" (gotowa, pełna treść pliku do pobrania przez właściciela).
4. Zero lania wody – same konkrety dopasowane do zatwierdzonych decyzji.

Zwróć WYŁĄCZNIE poprawny JSON (tablica 3 obiektów) o dokładnie takiej strukturze:
[
  {
    "agentId": "kamil",
    "agentName": "Kamil",
    "category": "Krótka kategoria",
    "title": "Konkretny tytuł karty",
    "summary": "1 zdanie podsumowania",
    "options": [
      { "id": "o1", "label": "Opcja A: Nazwa", "text": "Konkretny opis wariantu A" },
      { "id": "o2", "label": "Opcja B: Nazwa", "text": "Konkretny opis wariantu B" }
    ],
    "details": "",
    "artifactName": "",
    "artifactContent": ""
  }
]`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey.trim()}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.65,
          responseMimeType: 'application/json',
        },
      }),
    }
  );

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData?.error?.message || `Błąd API (${response.status})`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  const parsed = JSON.parse(rawText);

  const usage = data?.usageMetadata || {};
  const promptTokens = usage.promptTokenCount || 0;
  const outputTokens = usage.candidatesTokenCount || 0;
  const realCostUsd = (promptTokens * 0.000000075) + (outputTokens * 0.0000003);

  const nowTime = new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
  const drafts = parsed.map((item, idx) => ({
    id: `ai-${Date.now()}-${idx}`,
    agentId: item.agentId || 'kamil',
    agentName: item.agentName || 'Kamil',
    category: item.category || 'Propozycja AI',
    title: item.title,
    summary: item.summary,
    options: Array.isArray(item.options) ? item.options : [],
    details: item.details || '',
    artifactName: item.artifactName || '',
    artifactContent: item.artifactContent || '',
    createdAt: `Dziś, ${nowTime}`,
    status: 'PENDING',
  }));

  return { drafts, realCostUsd, totalTokens: promptTokens + outputTokens };
};