import { useBox } from '@react-three/cannon';
import { useState } from 'react';
import { useStore, TextureType } from '../hooks/useStore';
import { useTexture } from '@react-three/drei';
import { NearestFilter, RepeatWrapping } from 'three';

interface CubeProps {
  position: [number, number, number];
  texture: TextureType;
}

const textureUrls: Record<TextureType, string> = {
  dirt: 'https://raw.githubusercontent.com/fogleman/Craft/master/textures/dirt.png',
  grass: 'https://raw.githubusercontent.com/fogleman/Craft/master/textures/grass.png',
  glass: 'https://raw.githubusercontent.com/fogleman/Craft/master/textures/glass.png',
  wood: 'https://raw.githubusercontent.com/fogleman/Craft/master/textures/planks.png',
  log: 'https://raw.githubusercontent.com/fogleman/Craft/master/textures/log.png',
};

export const Cube = ({ position, texture }: CubeProps) => {
  const [hover, setHover] = useState<number | null>(null);
  const [addCube, removeCube] = useStore((state) => [state.addCube, state.removeCube]);

  const activeTexture = useTexture(textureUrls[texture]);
  activeTexture.magFilter = NearestFilter;
  activeTexture.wrapS = RepeatWrapping;
  activeTexture.wrapT = RepeatWrapping;

  const [ref] = useBox(() => ({
    type: 'Static',
    position,
  }));

  return (
    <mesh
      ref={ref as any}
      onPointerMove={(e) => {
        e.stopPropagation();
        setHover(Math.floor(e.faceIndex! / 2));
      }}
      onPointerOut={() => {
        setHover(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        const clickedFace = Math.floor(e.faceIndex! / 2);
        const { x, y, z } = ref.current!.position;
        
        if (e.altKey) {
          removeCube(x, y, z);
          return;
        }

        if (clickedFace === 0) addCube(x + 1, y, z);
        else if (clickedFace === 1) addCube(x - 1, y, z);
        else if (clickedFace === 2) addCube(x, y + 1, z);
        else if (clickedFace === 3) addCube(x, y - 1, z);
        else if (clickedFace === 4) addCube(x, y, z + 1);
        else if (clickedFace === 5) addCube(x, y, z - 1);
      }}
    >
      <boxGeometry />
      <meshStandardMaterial
        map={activeTexture}
        color={hover !== null ? '#ccc' : texture === 'glass' ? '#e1f5fe' : '#ffffff'}
        opacity={texture === 'glass' ? 0.6 : 1}
        transparent={texture === 'glass'}
      />
    </mesh>
  );
};
