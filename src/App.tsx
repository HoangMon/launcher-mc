import { useState } from 'react';
import { Launcher } from './components/Launcher';
import { ClassicGame } from './components/ClassicGame';
import { EaglerGame } from './components/EaglerGame';
import { BootScreen } from './components/BootScreen';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import { Physics } from '@react-three/cannon';
import { Ground } from './components/Ground';
import { Player } from './components/Player';
import { FPV } from './components/FPV';
import { Cubes } from './components/Cubes';
import { TextureSelector } from './components/TextureSelector';
import { Menu } from './components/Menu';

export default function App() {
  const [isBooted, setIsBooted] = useState(false);
  const [gameMode, setGameMode] = useState<'launcher' | 'classic' | 'eagler' | 'custom'>('launcher');

  const handleLaunch = (version: string) => {
    if (version === 'classic') {
      setGameMode('classic');
    } else if (version === 'eagler') {
      setGameMode('eagler');
    } else if (version === 'custom') {
      setGameMode('custom');
    }
  };

  return (
    <div className={`w-full h-screen bg-black select-none ${gameMode === 'launcher' ? 'overflow-y-auto' : 'overflow-hidden'}`}>
      <AnimatePresence mode="wait">
        {!isBooted && (
          <BootScreen key="boot" onComplete={() => setIsBooted(true)} />
        )}

        {isBooted && gameMode === 'launcher' && (
          <motion.div 
            key="launcher"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full"
          >
            <Launcher onLaunch={handleLaunch} />
          </motion.div>
        )}

        {isBooted && gameMode === 'classic' && (
          <motion.div 
            key="classic"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full h-full"
          >
            <ClassicGame />
          </motion.div>
        )}

        {isBooted && gameMode === 'eagler' && (
          <motion.div 
            key="eagler"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full h-full"
          >
            <EaglerGame />
          </motion.div>
        )}

        {isBooted && gameMode === 'custom' && (
          <motion.div 
            key="custom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full h-full"
          >
            <Canvas shadows camera={{ fov: 45 }}>
              <Sky sunPosition={[100, 100, 20]} />
              <ambientLight intensity={1.5} />
              <pointLight position={[10, 10, 10]} castShadow intensity={2} />
              
              <Physics>
                <Player />
                <Cubes />
                <Ground />
              </Physics>
              
              <FPV />
            </Canvas>

            {/* Crosshair */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-4 h-4 border-2 border-white/50 rounded-full flex items-center justify-center">
                <div className="w-1 h-1 bg-white rounded-full" />
              </div>
            </div>

            <TextureSelector />
            <Menu />
            <button 
              onClick={() => setGameMode('launcher')}
              className="absolute top-4 right-4 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg shadow-emerald-600/20 font-bold uppercase tracking-widest transition-all flex items-center gap-2 z-50"
            >
              <ChevronRight size={18} className="rotate-180" />
              BACK TO LAUNCHER
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
