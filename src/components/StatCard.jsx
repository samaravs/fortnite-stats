import React from 'react';

const StatCard = ({ title, value, color }) => (
  <div className="glass group hover:bg-white/10 transition-all p-5 rounded-2xl border-l-4 text-center relative overflow-hidden" style={{ borderLeftColor: color }}>
    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest relative z-10">{title}</p>
    <p className="text-3xl font-black mt-2 text-white tabular-nums relative z-10" style={{ textShadow: `0 0 10px ${color}30` }}>{value}</p>
  </div>
);

export default StatCard;
