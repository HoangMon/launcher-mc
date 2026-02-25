import { useStore } from '../hooks/useStore';
import { Save, RotateCcw, HelpCircle } from 'lucide-react';

export const Menu = () => {
  const [saveWorld, resetWorld] = useStore((state) => [state.saveWorld, state.resetWorld]);

  return (
    <div className="absolute top-4 left-4 flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        <button
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-lg shadow-lg transition-all flex items-center gap-2 font-bold text-sm"
          onClick={() => saveWorld()}
        >
          <Save size={16} />
          SAVE WORLD
        </button>
        <button
          className="bg-red-600 hover:bg-red-500 text-white px-4 py-2.5 rounded-lg shadow-lg transition-all flex items-center gap-2 font-bold text-sm"
          onClick={() => {
            if (confirm('Are you sure you want to reset the world?')) {
              resetWorld();
            }
          }}
        >
          <RotateCcw size={16} />
          RESET WORLD
        </button>
      </div>

      <div className="bg-black/60 p-4 rounded-xl text-white/80 text-xs backdrop-blur-md border border-white/5 shadow-2xl">
        <div className="flex items-center gap-2 font-bold text-emerald-400 mb-3 uppercase tracking-widest border-b border-white/10 pb-2">
          <HelpCircle size={14} />
          Controls
        </div>
        <div className="space-y-2 font-mono">
          <div className="flex justify-between gap-4">
            <span className="text-white/40">MOVE</span>
            <span className="text-white">WASD</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-white/40">JUMP</span>
            <span className="text-white">SPACE</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-white/40">PLACE</span>
            <span className="text-white">CLICK</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-white/40">REMOVE</span>
            <span className="text-white">ALT+CLICK</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-white/40">BLOCKS</span>
            <span className="text-white">1-5</span>
          </div>
          <div className="flex justify-between gap-4 border-t border-white/5 pt-2 mt-2">
            <span className="text-white/40">UNLOCK</span>
            <span className="text-white">ESC</span>
          </div>
        </div>
      </div>
    </div>
  );
};
