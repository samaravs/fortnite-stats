import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import StatCard from '../components/StatCard';

export default function Stats() {
  const [username, setUsername] = useState('');
  const [rivalName, setRivalName] = useState('');
  const [stats, setStats] = useState(null);
  const [rivalStats, setRivalStats] = useState(null);
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [platform, setPlatform] = useState('epic'); 
  const [timeWindow, setTimeWindow] = useState('lifetime');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!username) return;
    if (isCompareMode && !rivalName) { alert("Digite o nome do rival!"); return; }

    setLoading(true);
    const apiKey = import.meta.env.VITE_FORTNITE_API_KEY;

    try {
      const url1 = `https://fortnite-api.com/v2/stats/br/v2?name=${encodeURIComponent(username)}&accountType=${platform}&timeWindow=${timeWindow}`;
      const response1 = await fetch(url1, { headers: { Authorization: apiKey } });
      const data1 = await response1.json();
      
      if (!response1.ok) {
        throw new Error(data1.error || "Jogador 1 não encontrado!");
      }

      setStats(data1.data);

      if (isCompareMode) {
        const url2 = `https://fortnite-api.com/v2/stats/br/v2?name=${encodeURIComponent(rivalName)}&accountType=${platform}&timeWindow=${timeWindow}`;
        const response2 = await fetch(url2, { headers: { Authorization: apiKey } });
        const data2 = await response2.json();
        
        if (!response2.ok) {
          throw new Error(data2.error || "Jogador 2 não encontrado!");
        }

        setRivalStats(data2.data);
      } else {
        setRivalStats(null);
      }
    } catch (error) {
      alert(error.message || "Erro ao buscar jogador. Verifique o nome e a plataforma!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-6xl flex flex-col items-center py-10 relative">
      
      <div className="absolute top-[-100px] left-[-100px] w-64 h-64 bg-fortnite-blue/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-50px] w-80 h-80 bg-fortnite-purple/20 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="text-center mb-12 animate-float">
        <h2 className="text-3xl md:text-5xl font-black text-white uppercase italic tracking-tighter mb-4">
          CONSULTE SEU <span className="text-fortnite-blue text-glow-blue">DESEMPENHO</span>
        </h2>
        <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-xs">Acompanhe estatísticas em tempo real</p>
      </div>

      <div className="w-full max-w-4xl space-y-4 mb-12">
        <div className="glass-card p-4 md:p-6">
          <div className="flex flex-col gap-6">
            
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-white/5 pb-6">
              <div className="flex bg-black/40 rounded-xl p-1 w-full md:w-auto">
                <button onClick={() => setIsCompareMode(false)} className={`flex-1 md:w-24 px-4 py-2 rounded-lg font-black uppercase italic text-[10px] transition-all ${!isCompareMode ? 'bg-fortnite-blue text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}>Solo</button>
                <button onClick={() => setIsCompareMode(true)} className={`flex-1 md:w-24 px-4 py-2 rounded-lg font-black uppercase italic text-[10px] transition-all ${isCompareMode ? 'bg-fortnite-yellow text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}>Versus</button>
              </div>

              <div className="flex gap-2">
                {['epic', 'psn', 'xbl'].map((p) => (
                  <button 
                    key={p}
                    onClick={() => setPlatform(p)}
                    className={`px-4 py-2 rounded-xl font-black uppercase text-[10px] border transition-all ${platform === p ? 'bg-white/10 border-white/20 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
                  >
                    {p === 'xbl' ? 'Xbox' : p.toUpperCase()}
                  </button>
                ))}
              </div>

              <div className="flex bg-white/5 rounded-xl p-1">
                <button onClick={() => setTimeWindow('lifetime')} className={`px-4 py-2 rounded-lg font-black uppercase text-[10px] transition-all ${timeWindow === 'lifetime' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-white'}`}>Geral</button>
                <button onClick={() => setTimeWindow('season')} className={`px-4 py-2 rounded-lg font-black uppercase text-[10px] transition-all ${timeWindow === 'season' ? 'bg-fortnite-purple text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}>Temporada</button>
              </div>
            </div>

            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative group">
                <input 
                  type="text" 
                  placeholder="DIGITE O NICK DO PLAYER 1..." 
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl font-bold uppercase outline-none focus:border-fortnite-blue/50 focus:bg-white/10 transition-all placeholder:text-gray-600 text-sm" 
                  value={username} 
                  onChange={(e) => setUsername(e.target.value)} 
                />
              </div>
              
              {isCompareMode && (
                <div className="flex-1 relative group">
                  <input 
                    type="text" 
                    placeholder="NICK DO PLAYER 2..." 
                    className="w-full bg-white/5 border border-white/10 p-4 rounded-xl font-bold uppercase outline-none focus:border-fortnite-yellow/50 focus:bg-white/10 transition-all placeholder:text-gray-600 text-sm" 
                    value={rivalName} 
                    onChange={(e) => setRivalName(e.target.value)} 
                  />
                </div>
              )}
              
              <button className="bg-fortnite-purple px-10 py-4 rounded-xl font-black hover:scale-105 active:scale-95 transition-all uppercase italic shadow-lg shadow-fortnite-purple/20 text-sm">
                {loading ? 'CARREGANDO...' : 'BUSCAR'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {stats && (
        <div className="w-full space-y-12 mb-20 animate-in fade-in duration-700">
          <div className="flex justify-center">
             <div className="glass px-6 py-2 rounded-full border-white/5 text-[10px] font-black uppercase tracking-widest text-gray-400">
                Mostrando: <span className="text-white">{timeWindow === 'lifetime' ? 'Histórico Total' : 'Temporada Atual'}</span> | Plataforma: <span className="text-white">{platform.toUpperCase()}</span>
             </div>
          </div>

          <div className={`grid ${isCompareMode ? 'grid-cols-1 md:grid-cols-2 gap-8' : 'grid-cols-1'}`}>
            <div className="glass-card p-6 border-t-2 border-fortnite-blue/50">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter drop-shadow-md">
                  {stats.account.name}
                </h2>
                <span className="bg-fortnite-blue/20 text-fortnite-blue px-4 py-1 rounded-full text-[10px] font-black uppercase border border-fortnite-blue/30">PLAYER Principal</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <StatCard title="Vitórias" value={stats.stats.all.overall.wins} color="#31a6ff" />
                <StatCard title="K/D Ratio" value={stats.stats.all.overall.kd.toFixed(2)} color="#31a6ff" />
                <StatCard title="Eliminações" value={stats.stats.all.overall.kills} color="#31a6ff" />
                <StatCard title="Total Partidas" value={stats.stats.all.overall.matches} color="#31a6ff" />
              </div>
            </div>

            {isCompareMode && rivalStats && (
              <div className="glass-card p-6 border-t-2 border-fortnite-yellow/50">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter drop-shadow-md">
                    {rivalStats.account.name}
                  </h2>
                  <span className="bg-fortnite-yellow/20 text-fortnite-yellow px-4 py-1 rounded-full text-[10px] font-black uppercase border border-fortnite-yellow/30">Oponente</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <StatCard title="Vitórias" value={rivalStats.stats.all.overall.wins} color="#f4f01a" />
                  <StatCard title="K/D Ratio" value={rivalStats.stats.all.overall.kd.toFixed(2)} color="#f4f01a" />
                  <StatCard title="Eliminações" value={rivalStats.stats.all.overall.kills} color="#f4f01a" />
                  <StatCard title="Total Partidas" value={rivalStats.stats.all.overall.matches} color="#f4f01a" />
                </div>
              </div>
            )}
          </div>
          
          {!isCompareMode && (
            <div className="glass-card p-8 h-[450px]">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-2 h-8 bg-fortnite-purple rounded-full" />
                <h3 className="text-xl font-black uppercase italic tracking-wider">Performance por Modo de Jogo</h3>
              </div>
              <ResponsiveContainer width="100%" height="80%">
                <BarChart data={[{ name: 'SOLO', kd: stats.stats.all.solo?.kd || 0 }, { name: 'DUO', kd: stats.stats.all.duo?.kd || 0 }, { name: 'SQUAD', kd: stats.stats.all.squad?.kd || 0 }]}>
                  <defs>
                    <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#31a6ff" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#31a6ff" stopOpacity={0.2}/>
                    </linearGradient>
                    <linearGradient id="colorPurple" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8a2be2" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#8a2be2" stopOpacity={0.2}/>
                    </linearGradient>
                    <linearGradient id="colorYellow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f4f01a" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#f4f01a" stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#9ca3af" tickLine={false} axisLine={false} tick={{fontSize: 12, fontWeight: 'bold'}} dy={10} />
                  <YAxis stroke="#9ca3af" tickLine={false} axisLine={false} tick={{fontSize: 12}} />
                  <Tooltip cursor={{ fill: '#ffffff05' }} contentStyle={{ backgroundColor: '#121214', border: '1px solid #ffffff10', borderRadius: '12px', padding: '12px' }} />
                  <Bar dataKey="kd" radius={[6, 6, 0, 0]} barSize={60}>
                    <Cell fill="url(#colorBlue)" />
                    <Cell fill="url(#colorPurple)" />
                    <Cell fill="url(#colorYellow)" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
    </div>
  );
}