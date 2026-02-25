import React from 'react';
import { Globe, Play } from 'lucide-react';

export const ClassicGame = () => {
  // ClassiCube web port is typically hosted at classicube.net
  // For this demonstration, we use an iframe to their official web client
  // Note: In a real production environment, you would host the WASM and JS assets locally.
  return (
    <div className="w-full h-screen bg-black flex flex-col">
      <div className="bg-neutral-900 border-b border-white/10 px-4 py-2 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-white/60">ClassiCube WASM Instance :: Active</span>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="text-[10px] font-mono uppercase tracking-widest text-emerald-500 hover:text-emerald-400 transition-colors"
        >
          [ Terminate Session ]
        </button>
      </div>
      <div className="flex-1 relative bg-neutral-900 flex flex-col items-center justify-center">
        <iframe 
          src="https://www.classicube.net/server/play/" 
          className="w-full h-full border-none"
          title="Minecraft Classic WASM"
          allow="autoplay; fullscreen; pointer-lock"
        />
        
        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity duration-300">
          <div className="bg-neutral-900 p-10 rounded-3xl border border-white/10 text-center max-w-lg shadow-2xl pointer-events-auto">
            <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Globe className="text-emerald-400" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4 tracking-tight">External Content Blocked?</h3>
            <p className="text-sm text-white/50 mb-8 leading-relaxed">
              ClassiCube is hosted on an external server. Some browsers prevent embedding it directly for security reasons.
            </p>
            <div className="flex flex-col gap-3">
              <a 
                href="https://www.classicube.net/server/play/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
              >
                <Play size={18} fill="currentColor" />
                PLAY IN NEW TAB
              </a>
              <button 
                onClick={() => window.location.reload()}
                className="w-full py-3 bg-white/5 hover:bg-white/10 text-white/60 rounded-xl font-bold transition-all text-xs uppercase tracking-widest"
              >
                Return to Launcher
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
