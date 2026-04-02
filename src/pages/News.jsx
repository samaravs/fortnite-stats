import React, { useState, useEffect } from 'react';

export default function News() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch('https://fortnite-api.com/v2/news?language=pt-BR');
        if (!response.ok) throw new Error("Erro ao carregar notícias");
        const data = await response.json();
        
        let battleRoyaleNews = data.data.br?.motds || [];
        battleRoyaleNews.sort((a, b) => (b.sortingPriority || 0) - (a.sortingPriority || 0));
        setNews(battleRoyaleNews);
      } catch (error) {
        console.error("Erro ao buscar notícias:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "Aviso do Jogo";
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <div className="w-full max-w-6xl mt-10 animate-in fade-in duration-700 flex flex-col items-center pb-20 px-4">
      
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-6xl font-black text-fortnite-blue uppercase italic tracking-tighter text-glow-blue mb-2">
          NOTÍCIAS DO LOBBY
        </h2>
        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Acompanhe as atualizações oficiais</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center gap-4 py-20 opacity-50 italic">
          <div className="w-12 h-12 border-4 border-fortnite-blue border-t-transparent rounded-full animate-spin"></div>
          <p className="font-black uppercase tracking-widest text-[10px]">Buscando novidades...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {news.map((item, index) => (
            <div key={index} className="glass group hover:bg-white/10 rounded-2xl overflow-hidden border border-white/10 hover:border-fortnite-blue transition-all duration-300 hover:translate-y-[-4px] flex flex-col h-full shadow-lg">
              
              <div className="h-52 overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                {index === 0 && (
                  <span className="absolute top-4 right-4 bg-fortnite-yellow text-black text-[10px] font-black px-3 py-1 rounded-full uppercase italic animate-pulse shadow-lg z-10 border border-black/10">
                    EM ALTA
                  </span>
                )}
              </div>

              <div className="p-6 flex flex-col flex-1 relative">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1 h-3 bg-fortnite-blue rounded-full" />
                  <p className="text-fortnite-blue text-[10px] font-bold uppercase tracking-widest">
                    {item.tabTitle || formatDate(item.date)}
                  </p>
                </div>

                <h3 className="text-xl font-black uppercase italic text-white mb-3 leading-tight group-hover:text-fortnite-blue transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-6 line-clamp-3 overflow-hidden">
                  {item.body}
                </p>
                
                <div className="pt-4 border-t border-white/5 flex justify-end mt-auto">
                    <a 
                      href="https://www.fortnite.com/news" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-white/50 text-[10px] font-bold uppercase tracking-widest hover:text-fortnite-blue transition-all group/link"
                    >
                      LER ARTIGO COMPLETO 
                      <span className="text-xl leading-none group-hover/link:translate-x-1 transition-transform">&rarr;</span>
                    </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && news.length === 0 && (
        <div className="glass p-10 rounded-2xl text-center">
          <p className="text-gray-500 italic uppercase font-black tracking-widest">Nenhuma notícia encontrada no momento.</p>
        </div>
      )}
    </div>
  );
}