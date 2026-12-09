window.IsometricOfficeMap = function({ agents, selectedAgent, setSelectedAgent, pulseTick, statusLabels }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <svg viewBox="0 0 720 500" className="w-full h-auto drop-shadow-2xl select-none">
          <defs>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1e293b" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="720" height="500" fill="url(#grid)" rx="16" />
          <polygon points="360,45 680,225 360,465 40,225" fill="#0f172a" stroke="#334155" strokeWidth="2.5" />
          <polygon points="40,225 360,465 360,482 40,242" fill="#1e293b" />
          <polygon points="680,225 360,465 360,482 680,242" fill="#0b1120" />
          <polygon points="360,55 360,235 190,335 55,225" fill="#ec4899" fillOpacity="0.07" stroke="#ec4899" strokeOpacity="0.35" strokeWidth="1.5" />
          <text x="125" y="108" fill="#f472b6" fontSize="11" fontWeight="bold">STREFA: PRODUKT I TREĹšCI</text>
          <polygon points="360,55 665,225 525,325 360,235" fill="#3b82f6" fillOpacity="0.07" stroke="#3b82f6" strokeOpacity="0.35" strokeWidth="1.5" />
          <text x="450" y="108" fill="#60a5fa" fontSize="11" fontWeight="bold">STREFA: KLIENCI I OPERACJE</text>
          <polygon points="190,335 360,235 360,455 200,342" fill="#10b981" fillOpacity="0.08" stroke="#10b981" strokeOpacity="0.35" strokeWidth="1.5" />
          <text x="90" y="415" fill="#34d399" fontSize="11" fontWeight="bold">STREFA: SPRZEDAĹ» I WZROST</text>
          <polygon points="360,235 525,325 515,342 360,455" fill="#f59e0b" fillOpacity="0.1" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1.5" />
          <text x="475" y="455" fill="#fbbf24" fontSize="11" fontWeight="bold">ZARZÄ„D I KONTROLA</text>
          {agents.filter((a) => a.status === 'waiting').map((agent) => (
            <line key={'line-' + agent.id} x1={agent.isoX} y1={agent.isoY} x2={545} y2={405} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5,5" opacity="0.75" />
          ))}
          {agents.map((agent, index) => {
            const isSelected = selectedAgent?.id === agent.id;
            const isWaiting = agent.status === 'waiting';
            const isWorking = agent.status === 'working';
            const isActiveBubble = isWorking && (pulseTick + index) % 3 === 0;
            return (
              <g key={agent.id} onClick={() => setSelectedAgent(agent)} className="cursor-pointer">
                <polygon points={`${agent.isoX},${agent.isoY - 12} ${agent.isoX + 26},${agent.isoY + 2} ${agent.isoX},${agent.isoY + 16} ${agent.isoX - 26},${agent.isoY + 2}`} fill="#1e293b" stroke={isSelected ? '#fbbf24' : '#475569'} strokeWidth={isSelected ? '2' : '1.2'} />
                <polygon points={`${agent.isoX - 26},${agent.isoY + 2} ${agent.isoX},${agent.isoY + 16} ${agent.isoX},${agent.isoY + 23} ${agent.isoX - 26},${agent.isoY + 9}`} fill="#0f172a" />
                {(isWaiting || isWorking) && (
                  <circle cx={agent.isoX} cy={agent.isoY - 14} r="18" fill="none" stroke={isWaiting ? '#f59e0b' : '#10b981'} strokeWidth="1.8" className="pulse-ring" />
                )}
                <g className={isWorking ? 'working-bob' : ''}>
                  <circle cx={agent.isoX} cy={agent.isoY - 14} r={agent.isBoss ? 15 : 12} fill={agent.avatarColor} stroke="#090d16" strokeWidth="2.5" />
                  <text x={agent.isoX} y={agent.isoY - 10} textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">{agent.name.slice(0, 2).toUpperCase()}</text>
                </g>
                <circle cx={agent.isoX + 10} cy={agent.isoY - 22} r="4.5" fill={isWaiting ? '#f59e0b' : isWorking ? '#10b981' : '#64748b'} stroke="#090d16" strokeWidth="1.5" />
                {isWaiting && (
                  <g>
                    <rect x={agent.isoX - 9} y={agent.isoY - 43} width="18" height="15" rx="4" fill="#f59e0b" />
                    <text x={agent.isoX} y={agent.isoY - 32} textAnchor="middle" fill="#090d16" fontSize="10" fontWeight="bold">!</text>
                  </g>
                )}
                {!isWaiting && isActiveBubble && !agent.isBoss && (
                  <g>
                    <rect x={agent.isoX - 14} y={agent.isoY - 42} width="28" height="14" rx="4" fill="#065f46" stroke="#10b981" strokeWidth="0.8" />
                    <text x={agent.isoX} y={agent.isoY - 32} textAnchor="middle" fill="#a7f3d0" fontSize="9" fontWeight="bold">â€˘â€˘â€˘</text>
                  </g>
                )}
                <rect x={agent.isoX - 38} y={agent.isoY + 20} width="76" height="16" rx="4" fill="#090d16" fillOpacity="0.88" stroke="#1e293b" strokeWidth="1" />
                <text x={agent.isoX} y={agent.isoY + 31} textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="600">{agent.name}</text>
              </g>
            );
          })}
        </svg>
        {selectedAgent && (
          <div className="mt-2 bg-slate-900/95 border border-slate-700 rounded-xl p-3 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">{selectedAgent.name}</span>
                <span className="text-xs text-slate-400">({selectedAgent.role})</span>
                <span className={`text-[11px] px-2 py-0.5 rounded-full border ${statusLabels[selectedAgent.status].color}`}>{statusLabels[selectedAgent.status].label}</span>
              </div>
              <p className="text-xs text-slate-300 mt-1">Aktualnie: {selectedAgent.currentTask}</p>
            </div>
            <button onClick={() => setSelectedAgent(null)} className="text-slate-400 hover:text-white text-xs px-2 py-1">Zamknij</button>
          </div>
        )}
      </div>
    </div>
  );
};