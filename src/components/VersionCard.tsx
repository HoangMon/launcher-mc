import React from 'react';
import { motion } from 'motion/react';
import { Play, Info, Settings } from 'lucide-react';

interface VersionCardProps {
  title: string;
  version: string;
  type: string;
  image: string;
  onLaunch: () => void;
  active?: boolean;
}

export const VersionCard = ({ title, version, type, image, onLaunch, active }: VersionCardProps) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, translateY: -4 }}
      className={`relative group overflow-hidden rounded-2xl border transition-all duration-500 ${
        active ? 'border-emerald-500/50 bg-emerald-500/5 shadow-[0_20px_40px_rgba(16,185,129,0.1)]' : 'border-white/10 bg-white/5 hover:border-white/20 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]'
      }`}
    >
      <div className="aspect-video overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 pixelated"
          style={{ imageRendering: 'pixelated' }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      </div>
      
      <div className="p-5 relative">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">{title}</h3>
            <div className="flex gap-2 mt-1">
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white/60 uppercase font-mono">{version}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 uppercase font-mono">{type}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 transition-colors">
              <Settings size={14} />
            </button>
          </div>
        </div>

        <button 
          onClick={onLaunch}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all group-hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] active:scale-[0.98]"
        >
          <Play size={20} fill="currentColor" />
          LAUNCH INSTANCE
        </button>
      </div>
    </motion.div>
  );
};
