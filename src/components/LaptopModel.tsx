import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export default function LaptopModel({ scale = 0.5, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  // Create a simple laptop model using Three.js primitives
  useFrame((state) => {
    if (groupRef.current) {
      // Continuous rotation
      groupRef.current.rotation.y += 0.005;
      
      // Hover effect - move laptop slightly towards viewer
      if (hovered) {
        groupRef.current.position.z = THREE.MathUtils.lerp(
          groupRef.current.position.z,
          position[2] + 0.5,
          0.1
        );
      } else {
        groupRef.current.position.z = THREE.MathUtils.lerp(
          groupRef.current.position.z,
          position[2],
          0.1
        );
      }
    }
  });

  return (
    <group 
      ref={groupRef} 
      position={position} 
      rotation={rotation}
      scale={scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Laptop Base */}
      <mesh position={[0, -0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[2, 0.1, 1.5]} />
        <meshStandardMaterial 
          color={hovered ? "#5D3FD3" : "#1E1E1E"} 
          metalness={0.8} 
          roughness={0.2} 
        />
      </mesh>
      
      {/* Keyboard */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[1.8, 0.02, 1.3]} />
        <meshStandardMaterial 
          color="#111111" 
          metalness={0.5} 
          roughness={0.8} 
        />
      </mesh>
      
      {/* Trackpad */}
      <mesh position={[0, 0.015, 0.4]} receiveShadow>
        <boxGeometry args={[0.8, 0.01, 0.5]} />
        <meshStandardMaterial 
          color="#222222" 
          metalness={0.3} 
          roughness={0.4} 
        />
      </mesh>
      
      {/* Screen Frame */}
      <group position={[0, 0, -0.75]} rotation={[Math.PI / 4, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2, 0.1, 1.5]} />
          <meshStandardMaterial 
            color={hovered ? "#5D3FD3" : "#1E1E1E"} 
            metalness={0.8} 
            roughness={0.2} 
          />
        </mesh>
        
        {/* Screen */}
        <mesh position={[0, 0.06, 0]} receiveShadow>
          <boxGeometry args={[1.8, 0.02, 1.3]} />
          <meshStandardMaterial 
            color={hovered ? "#A7D8FD" : "#111827"} 
            emissive={hovered ? "#4B89DC" : "#1E293B"} 
            emissiveIntensity={hovered ? 0.5 : 0.2} 
            metalness={0.2} 
            roughness={0.3} 
          />
        </mesh>
      </group>
      
      {/* Logo on lid */}
      <mesh position={[0, 0.06, -0.75]} rotation={[Math.PI / 4, 0, 0]}>
        <circleGeometry args={[0.15, 32]} />
        <meshStandardMaterial 
          color={hovered ? "#60A5FA" : "#6366F1"} 
          emissive={hovered ? "#60A5FA" : "#6366F1"} 
          emissiveIntensity={hovered ? 0.8 : 0.4} 
          metalness={1} 
          roughness={0.3} 
        />
      </mesh>
    </group>
  );
}
