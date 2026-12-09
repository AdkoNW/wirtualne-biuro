window.generateTeamDrafts = async function(apiKey, briefInput) {
  const prompt = `JesteĹ› zespoĹ‚em e-commerce budujÄ…cym sklep internetowy od zera dla wĹ‚aĹ›ciciela.
WĹ‚aĹ›ciciel podaĹ‚ nastÄ™pujÄ…cy pomysĹ‚ / wytyczne: "${briefInput}".

Wygeneruj dokĹ‚adnie 3 konkretne propozycje (szkice do zatwierdzenia przez wĹ‚aĹ›ciciela, bez publikacji na zewnÄ…trz) od 3 agentĂłw:
1. agentId: "rita", agentName: "Rita", category: "Research i Oferta"
2. agentId: "kamil", agentName: "Kamil", category: "Katalog i Produkty"
3. agentId: "ryszard", agentName: "Ryszard", category: "Wycena i MarĹĽa"

ZwrĂłÄ‡ WYĹÄ„CZNIE poprawny JSON (tablica 3 obiektĂłw) bez ĹĽadnych znacznikĂłw markdown, o strukturze:
[
  {
    "agentId": "rita",
    "agentName": "Rita",
    "category": "Research i Oferta",
    "title": "KrĂłtki konkretny tytuĹ‚ propozycji",
    "summary": "1-2 zdania podsumowania",
    "details": "SzczegĂłĹ‚owy plan w punktach (konkretne produkty, ceny, argumenty)"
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
          temperature: 0.7,
          responseMimeType: 'application/json',
        },
      }),
    }
  );

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData?.error?.message || `BĹ‚Ä…d API (${response.status})`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  const parsed = JSON.parse(rawText);

  const nowTime = new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
  return parsed.map((item, idx) => ({
    id: `ai-${Date.now()}-${idx}`,
    agentId: item.agentId || 'rita',
    agentName: item.agentName || 'Rita',
    agentRole: 'Agent AI',
    category: item.category || 'Propozycja AI',
    title: item.title,
    summary: item.summary,
    details: item.details,
    createdAt: `DziĹ›, ${nowTime}`,
    status: 'PENDING',
  }));
};