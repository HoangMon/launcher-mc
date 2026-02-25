import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Shield, Globe, Server, ChevronRight, Box, Activity } from 'lucide-react';
import { SystemMonitor } from './SystemMonitor';
import { VersionCard } from './VersionCard';

export const Launcher = ({ onLaunch }: { onLaunch: (version: string) => void }) => {
  const [selectedVersion, setSelectedVersion] = useState('classic');

  const versions = [
    {
      id: 'classic',
      title: 'Minecraft Classic',
      version: 'v0.30',
      type: 'WASM Port',
      image: 'https://picsum.photos/seed/minecraft-classic/800/450'
    },
    {
      id: 'eagler',
      title: 'Eaglercraft',
      version: 'v1.8.8',
      type: 'TeaVM Build',
      image: 'https://picsum.photos/seed/minecraft-eagler/800/450'
    },
    {
      id: 'custom',
      title: 'Custom Engine',
      version: 'v1.0.0',
      type: 'Three.js',
      image: 'https://picsum.photos/seed/minecraft-custom/800/450'
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-emerald-500/30">
      {/* Top Navigation */}
      <nav className="border-b border-white/5 px-8 py-5 flex justify-between items-center bg-black/80 backdrop-blur-2xl sticky top-0 z-50">
        <div className="flex items-center gap-5">
          <div className="w-11 h-11 bg-emerald-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            <Box size={26} className="text-black" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-widest uppercase italic text-emerald-500">M-WASM Launcher</h1>
            <div className="flex items-center gap-2 text-[10px] text-white/40 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              SYSTEMS OPERATIONAL :: WASM_CORE_V2
            </div>
          </div>
        </div>
        
        <div className="flex gap-8 text-[11px] font-bold uppercase tracking-widest text-white/40">
          <a href="#" className="hover:text-white transition-colors">Play</a>
          <a href="#" className="hover:text-white transition-colors">Installations</a>
          <a href="#" className="hover:text-white transition-colors">Skins</a>
          <a href="#" className="hover:text-white transition-colors">Patch Notes</a>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs font-bold uppercase">Guest_User</div>
            <div className="text-[10px] text-white/40 font-mono">ID: 8829-X</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 border border-white/10" />
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-12 gap-16">
        {/* Left Column: Versions */}
        <div className="col-span-12 lg:col-span-8 space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <h2 className="text-5xl font-black tracking-tighter uppercase italic mb-4 leading-none">Select Instance</h2>
              <p className="text-white/40 text-base max-w-lg leading-relaxed">Choose a high-performance Minecraft re-implementation port to launch in your browser environment.</p>
            </div>
            <div className="flex gap-3">
              <button className="px-5 py-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold uppercase tracking-widest transition-all border border-white/5">Latest Release</button>
              <button className="px-5 py-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold uppercase tracking-widest transition-all border border-white/5">Snapshots</button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {versions.map((v) => (
              <VersionCard 
                key={v.id}
                {...v}
                active={selectedVersion === v.id}
                onLaunch={() => onLaunch(v.id)}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Stats & News */}
        <div className="col-span-12 lg:col-span-4 space-y-12">
          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
              <Activity size={14} />
              Runtime Metrics
            </h3>
            <SystemMonitor />
          </section>

          <section className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
              <Globe size={14} />
              Global Activity
            </h3>
            <div className="space-y-5">
              {[
                { title: 'WASM Runtime Update', desc: 'Core binaries updated to v2.4.1 for 15% better performance on Chromium browsers.' },
                { title: 'New Texture Pack', desc: 'Default textures now support 32x32 resolution with pixel-perfect rendering.' },
                { title: 'Server Proxy Active', desc: 'WebSocket proxy for Eaglercraft servers is now operational in US-East.' }
              ].map((news, i) => (
                <div key={i} className="flex gap-5 items-start group cursor-pointer">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex-shrink-0 flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                    <Server size={16} className="text-white/20 group-hover:text-emerald-500 transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm font-bold group-hover:text-emerald-400 transition-colors">{news.title}</div>
                    <div className="text-xs text-white/40 mt-1 leading-relaxed">{news.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 border border-white/10 hover:bg-white/5 rounded text-[10px] font-bold uppercase tracking-widest transition-colors">
              View All News
            </button>
          </section>

          <section className="bg-emerald-600/10 border border-emerald-500/20 rounded-xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Shield size={80} />
            </div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">Security Note</h3>
            <p className="text-xs text-emerald-400/70 leading-relaxed">
              All instances are sandboxed within the browser's WebAssembly environment. No local file access is required.
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 px-8 py-16 mt-20 bg-black/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div className="flex gap-16">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 mb-6">Resources</div>
              <ul className="space-y-3 text-sm text-white/40">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">WASM Binaries</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Source Code</a></li>
              </ul>
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 mb-6">Community</div>
              <ul className="space-y-3 text-sm text-white/40">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Discord Server</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Wiki</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Forums</a></li>
              </ul>
            </div>
          </div>
          <div className="text-left md:text-right">
            <div className="text-3xl font-black italic tracking-tighter uppercase opacity-10">M-WASM ENGINE</div>
            <div className="text-[10px] text-white/20 mt-3 font-mono tracking-widest uppercase">BUILD: 2026.02.25-RELEASE // STABLE</div>
          </div>
        </div>
      </footer>
    </div>
  );
};
