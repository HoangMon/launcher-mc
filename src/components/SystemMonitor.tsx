import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Activity, Cpu, Database, Zap } from 'lucide-react';

export const SystemMonitor = () => {
  const [stats, setStats] = useState({
    cpu: 12,
    ram: 1024,
    fps: 60,
    wasmHeap: 256
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats({
        cpu: Math.floor(Math.random() * 8) + 2,
        ram: 512 + Math.floor(Math.random() * 50),
        fps: 59 + Math.floor(Math.random() * 2),
        wasmHeap: 128 + Math.floor(Math.random() * 10)
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4 font-mono text-[10px] uppercase tracking-wider text-emerald-500/70">
      <div className="bg-black/40 border border-emerald-500/20 p-3 rounded flex items-center gap-3">
        <Cpu size={14} />
        <div>
          <div className="text-neutral-500">CPU Usage</div>
          <div className="text-emerald-400 font-bold">{stats.cpu}%</div>
        </div>
      </div>
      <div className="bg-black/40 border border-emerald-500/20 p-3 rounded flex items-center gap-3">
        <Database size={14} />
        <div>
          <div className="text-neutral-500">WASM Heap</div>
          <div className="text-emerald-400 font-bold">{stats.wasmHeap}MB</div>
        </div>
      </div>
      <div className="bg-black/40 border border-emerald-500/20 p-3 rounded flex items-center gap-3">
        <Activity size={14} />
        <div>
          <div className="text-neutral-500">Frame Rate</div>
          <div className="text-emerald-400 font-bold">{stats.fps} FPS</div>
        </div>
      </div>
      <div className="bg-black/40 border border-emerald-500/20 p-3 rounded flex items-center gap-3">
        <Zap size={14} />
        <div>
          <div className="text-neutral-500">Latency</div>
          <div className="text-emerald-400 font-bold">14ms</div>
        </div>
      </div>
    </div>
  );
};
