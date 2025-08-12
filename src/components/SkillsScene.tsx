import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import { framerMotionConfig } from '../compatibility/framerMotionConfig';
import * as THREE from 'three';

interface SkillNodeProps {
  position: [number, number, number];
  name: string;
  hovered: boolean;
  setHovered: (value: boolean) => void;
}

function SkillNode({ position, name, hovered, setHovered }: SkillNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003;
      meshRef.current.rotation.y += 0.003;
    }
  });
  
  return (
    <Float speed={4} rotationIntensity={0.2} floatIntensity={2}>
      <group position={position}>
        <motion.mesh
          ref={meshRef}
          whileHover={{ scale: 1.2 }}
          transition={framerMotionConfig}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[0.5, 32, 32]} />
          <MeshDistortMaterial
            color={hovered ? "#08D7F5" : "#8E2DE2"}
            distort={hovered ? 0.6 : 0.4}
            speed={hovered ? 3 : 2}
          />
        </motion.mesh>
        <Text
          position={[0, -0.8, 0]}
          fontSize={0.2}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          {name}
        </Text>
      </group>
    </Float>
  );
}

export default function SkillsScene() {
  const [hovered, setHovered] = useState(false);
  
  const skills = [
    { name: "React", position: [-2, 1, 0] },
    { name: "Node.js", position: [2, 1, 0] },
    { name: "TypeScript", position: [0, 2, 0] },
    { name: "MongoDB", position: [-1.5, -1, 0] },
    { name: "GraphQL", position: [1.5, -1, 0] },
    { name: "Next.js", position: [-1, 0, 2] },
    { name: "AWS", position: [1, 0, -1] },
    { name: "Docker", position: [-1, 0, -2] },
  ];

  return (
    <div className="w-full h-[500px]">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#8E2DE2" />
        
        {skills.map((skill, index) => (
          <SkillNode
            key={index}
            position={skill.position as [number, number, number]}
            name={skill.name}
            hovered={hovered}
            setHovered={setHovered}
          />
        ))}
      </Canvas>
    </div>
  );
}
