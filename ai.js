window.fetchAvailableGeminiModels = async function(apiKey) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey.trim()}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Nie udało się pobrać listy modeli (${res.status})`);
  }
  const json = await res.json();
  const models = json.models || [];

  // Filtrujemy tylko modele tekstowe Gemini obsługujące generateContent (bez embeddingów, obrazów, audio, wideo)
  const validTextModels = models
    .filter(m =>
      Array.isArray(m.supportedGenerationMethods) &&
      m.supportedGenerationMethods.includes('generateContent') &&
      m.name.includes('gemini') &&
      !m.name.includes('embedding') &&
      !m.name.includes('imagen') &&
      !m.name.includes('veo') &&
      !m.name.includes('tts') &&
      !m.name.includes('robotics') &&
      !m.name.includes('computer-use')
    )
    .map(m => m.name.replace('models/', ''));

  // Sortujemy malejąco po numerze wersji (np. 4.x > 3.5 > 3.0 > 2.5), preferując warianty flash/pro
  validTextModels.sort((a, b) => {
    const verA = parseFloat((a.match(/gemini-(\d+(\.\d+)?)/) || [0, 0])[1]);
    const verB = parseFloat((b.match(/gemini-(\d+(\.\d+)?)/) || [0, 0])[1]);
    if (verB !== verA) return verB - verA;
    const isFlashA = a.includes('flash') ? 1 : 0;
    const isFlashB = b.includes('flash') ? 1 : 0;
    return isFlashB - isFlashA;
  });

  return validTextModels.length > 0 ? validTextModels : ['gemini-3.5-flash-lite'];
};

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
3. Jeśli zadanie jest konkretnym wykonaniem (np. lista produktów, kod aplikacji, struktura CSV, regulamin, kalkulacja), zostaw "options": [] i wypełnij "details" (konkretny opis) ORAZ "artifactName" (np. "produkty.csv", "kod.html", "plan.md") i "artifactContent" (gotowa, pełna treść pliku do pobrania przez właściciela).
4. Zero lania wody – same konkrety dopasowane do zatwierdzonych decyzji.

Zwróć WYŁĄCZNIE poprawny JSON (tablica 3 obiektów) o dokładnie takiej strukturze:
[
  {
    "agentId": "kamil",
    "agentName": "Kamil",
    "category": "Krótka kategoria",
    "title": "Konkretny tytuł karty",
    "summary": "1 zdanie podsumowania",
    "options": [],
    "details": "Szczegółowa lista lub opis",
    "artifactName": "plik.csv",
    "artifactContent": "tresc pliku"
  }
]`;

  const modelsToTry = await window.fetchAvailableGeminiModels(apiKey);
  let data = null;
  let usedModel = '';
  let lastError = '';

  for (const modelName of modelsToTry.slice(0, 12)) {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey.trim()}`,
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

    if (response.ok) {
      data = await response.json();
      usedModel = modelName;
      break;
    } else {
      const errData = await response.json().catch(() => ({}));
      lastError = errData?.error?.message || `Błąd API (${response.status})`;
      if ([400, 404, 429, 500, 503].includes(response.status)) {
        continue;
      } else {
        throw new Error(lastError);
      }
    }
  }

  if (!data) {
    throw new Error(lastError || 'Żaden z dostępnych modeli nie odpowiedział. Spróbuj za chwilę.');
  }

  console.log('[Wirtualne Biuro] Użyty model Gemini:', usedModel, '| Dostępne:', modelsToTry);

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
    category: `${item.category || 'Propozycja AI'} • ${usedModel}`,
    title: item.title,
    summary: item.summary,
    options: Array.isArray(item.options) ? item.options : [],
    details: item.details || '',
    artifactName: item.artifactName || '',
    artifactContent: item.artifactContent || '',
    createdAt: `Dziś, ${nowTime}`,
    status: 'PENDING',
  }));

  return { drafts, realCostUsd, totalTokens: promptTokens + outputTokens, usedModel };
};