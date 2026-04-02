import React, { useState, useEffect } from 'react';

export default function Shop() {
  const [shop, setShop] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const fetchShop = async () => {
      try {
        const response = await fetch('https://fortnite-api.com/v2/shop');
        if (!response.ok) throw new Error("Erro ao carregar loja");
        const data = await response.json();
        setShop(data.data.entries || []);
      } catch (error) {
        console.error("Erro ao buscar a loja:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchShop();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const nextReset = new Date();
      nextReset.setUTCHours(24, 0, 0, 0); 
      const diff = nextReset - now;

      if (diff > 0) {
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        const format = (num) => String(num).padStart(2, '0');
        setTimeLeft(`${format(hours)}h ${format(minutes)}m ${format(seconds)}s`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-6xl mt-10 animate-in fade-in duration-700 flex flex-col items-center pb-20 px-4">
      
      <div className="text-center mb-6">
        <h2 className="text-4xl md:text-6xl font-black text-fortnite-yellow uppercase italic tracking-tighter text-glow-yellow mb-2">
          LOJA DE HOJE
        </h2>
        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Os itens mudam diariamente</p>
      </div>

      <div className="mb-10 flex items-center gap-4 glass px-6 py-3 rounded-full border-fortnite-yellow/20 shadow-xl">
        <div className="flex flex-col items-start leading-none">
          <span className="text-gray-500 text-[8px] font-black uppercase tracking-[0.2em]">Reset em</span>
          <span className="text-fortnite-yellow font-mono font-black text-xl tabular-nums">
            {timeLeft || "00h 00m 00s"}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center gap-4 py-20 opacity-50 italic">
          <div className="w-12 h-12 border-4 border-fortnite-yellow border-t-transparent rounded-full animate-spin"></div>
          <p className="font-black uppercase tracking-widest text-[10px]">Sincronizando itens...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 w-full">
          {shop.slice(0, 40).map((entry, index) => {
            const bundle = entry.bundle || {};
            const item = entry.items?.[0] || entry.brItems?.[0] || entry.bundle || entry.tracks?.[0] || entry.instruments?.[0] || entry.cars?.[0] || {};
            
            let rawName = item.name || item.title || bundle.name || entry.devName || "Item Especial";
            const cleanName = rawName.replace(/\[VIRTUAL\]\s*\d+\s*x\s*/gi, "").replace(/_/g, " ");

            const itemImage = 
              bundle.image || 
              entry.newDisplayAsset?.materialInstances?.[0]?.images?.OfferImage ||
              entry.newDisplayAsset?.materialInstances?.[0]?.images?.Background ||
              entry.displayAssets?.[0]?.render || 
              entry.displayAssets?.[0]?.background || 
              entry.displayAssets?.[0]?.url ||
              item.albumArt ||           
              item.images?.featured || 
              item.images?.icon ||      
              item.images?.smallIcon;

            return (
              <div key={index} className="glass group hover:bg-white/10 rounded-2xl overflow-hidden border border-white/10 hover:border-fortnite-yellow transition-all duration-300 hover:translate-y-[-4px] flex flex-col h-full active:scale-95 shadow-lg">
                <div className="h-56 overflow-hidden bg-gradient-to-b from-transparent to-black/30 flex items-center justify-center relative p-4">
                  {itemImage ? (
                    <img 
                      src={itemImage} 
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl" 
                      alt={cleanName} 
                      loading="lazy" 
                      onError={(e) => { e.target.src = "https://via.placeholder.com/200/1f2937/FFFFFF?text=Item"; }} 
                    />
                  ) : <div className="text-gray-500 text-[10px] uppercase font-bold italic">Sem Foto</div>}
                  
                  <div className="absolute top-3 right-3 glass px-2 py-1 rounded-lg flex items-center gap-1 shadow-lg border-fortnite-yellow/20">
                    <span className="text-fortnite-yellow font-black text-xs tabular-nums">{entry.finalPrice}</span>
                    <span className="text-white font-black text-[8px] uppercase">VB</span>
                  </div>
                </div>
                <div className="p-4 bg-white/5 border-t border-white/10 flex-1 flex flex-col justify-center">
                  <p className="text-[10px] font-black truncate uppercase text-white tracking-[0.1em] text-center">{cleanName}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}