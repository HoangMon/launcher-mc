import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, HardDrive, Wifi } from 'lucide-react';

export const BootScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  const logMessages = [
    'Initializing WebAssembly Runtime...',
    'Loading WASM binaries: classic_v0.30.wasm',
    'Allocating Linear Memory: 512MB...',
    'Compiling JIT modules...',
    'Initializing WebGL 2.0 Context...',
    'Loading Minecraft assets...',
    'Preparing WebWorker threads...',
    'Synchronizing IndexedDB storage...',
    'WASM execution environment: READY',
    'Injecting Canvas Renderer...',
    'Ready to launch!'
  ];

  useEffect(() => {
    let currentLog = 0;
    const interval = setInterval(() => {
      if (currentLog < logMessages.length) {
        setLogs(prev => [...prev, logMessages[currentLog]]);
        setProgress((currentLog + 1) / logMessages.length * 100);
        currentLog++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 1000);
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-neutral-950 flex items-center justify-center z-50 font-mono">
      <div className="w-full max-w-2xl p-8">
        <div className="flex items-center gap-3 mb-8 text-emerald-500">
          <Terminal size={32} />
          <h1 className="text-2xl font-bold tracking-tighter uppercase italic">Minecraft JAR Runner</h1>
        </div>

        <div className="bg-black border border-neutral-800 rounded-lg p-6 h-80 overflow-y-auto mb-6 scrollbar-hide">
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-emerald-400/80 text-sm mb-1 flex gap-2"
            >
              <span className="text-neutral-600">[{new Date().toLocaleTimeString()}]</span>
              <span>{log}</span>
            </motion.div>
          ))}
          <div className="h-4" />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-xs text-neutral-500 uppercase tracking-widest">
            <span>System Status: Online</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1 bg-neutral-900 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="flex items-center gap-2 text-neutral-500">
              <Cpu size={14} />
              <span className="text-[10px] uppercase">CPU: 4 Cores</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-500">
              <HardDrive size={14} />
              <span className="text-[10px] uppercase">Disk: 256GB</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-500">
              <Wifi size={14} />
              <span className="text-[10px] uppercase">Ping: 12ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
