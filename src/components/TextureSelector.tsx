import { useEffect, useState } from 'react';
import { useStore, TextureType } from '../hooks/useStore';
import { useKeyboard } from '../hooks/useKeyboard';

const images: Record<TextureType, string> = {
  dirt: 'https://raw.githubusercontent.com/fogleman/Craft/master/textures/dirt.png',
  grass: 'https://raw.githubusercontent.com/fogleman/Craft/master/textures/grass.png',
  glass: 'https://raw.githubusercontent.com/fogleman/Craft/master/textures/glass.png',
  wood: 'https://raw.githubusercontent.com/fogleman/Craft/master/textures/planks.png',
  log: 'https://raw.githubusercontent.com/fogleman/Craft/master/textures/log.png',
};

export const TextureSelector = () => {
  const [visible, setVisible] = useState(false);
  const [activeTexture, setTexture] = useStore((state) => [state.texture, state.setTexture]);
  const { dirt, grass, glass, wood, log } = useKeyboard();

  useEffect(() => {
    const textures: Record<TextureType, boolean> = {
      dirt,
      grass,
      glass,
      wood,
      log,
    };
    const pressedTexture = Object.entries(textures).find(([_, v]) => v);
    if (pressedTexture) {
      setTexture(pressedTexture[0] as TextureType);
    }
  }, [setTexture, dirt, grass, glass, wood, log]);

  useEffect(() => {
    const visibilityTimeout = setTimeout(() => {
      setVisible(false);
    }, 2000);
    setVisible(true);
    return () => {
      clearTimeout(visibilityTimeout);
    };
  }, [activeTexture]);

  return visible ? (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-2 bg-black/50 p-2 rounded-lg pointer-events-none">
      {Object.entries(images).map(([k, src]) => {
        return (
          <div
            key={k}
            className={`w-12 h-12 flex items-center justify-center rounded border-2 overflow-hidden ${
              k === activeTexture ? 'border-white bg-white/20' : 'border-transparent'
            }`}
          >
            <img 
              src={src} 
              alt={k} 
              className="w-full h-full object-cover pixelated" 
              style={{ imageRendering: 'pixelated' }}
              referrerPolicy="no-referrer" 
            />
          </div>
        );
      })}
    </div>
  ) : null;
};
