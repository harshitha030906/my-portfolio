import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm.js';

function ParticleNetwork(props) {
  const ref = useRef();
  
  const sphere = useMemo(() => {
    try {
      // Create interesting network effect
      const positions = new Float32Array(3000 * 3);
      random.inSphere(positions, { radius: 1.5 });
      return positions;
    } catch (e) {
      console.error(e);
      const positions = new Float32Array(3000 * 3);
      for(let i=0; i<positions.length; i++){
        // eslint-disable-next-line react-hooks/purity
        positions[i] = (Math.random() - 0.5) * 3;
      }
      return positions;
    }
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 25;
      ref.current.rotation.y -= delta / 35;
      
      const mouseX = state.pointer.x;
      const mouseY = state.pointer.y;
      
      // Parallax interaction with mouse
      ref.current.rotation.x += (mouseY * 0.1 - ref.current.rotation.x) * 0.05;
      ref.current.rotation.y += (mouseX * 0.1 - ref.current.rotation.y) * 0.05;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      {/* Soft blue/purple scattered particles */}
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#8e9afc"
          size={0.008}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
}

const HeroCanvas = () => {
  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
      {/* We make the Canvas itself subtle */}
      <Canvas camera={{ position: [0, 0, 1.8] }} style={{ pointerEvents: 'none' }}>
        <ParticleNetwork />
      </Canvas>
    </div>
  );
};

export default HeroCanvas;
