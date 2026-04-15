import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useRef } from "react";
import * as THREE from "three";

/* ---------------- AI CORE ---------------- */

function AICore() {
  const mesh = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    mesh.current.rotation.y += 0.003;
    mesh.current.scale.setScalar(1 + Math.sin(t * 2) * 0.05);
  });

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshStandardMaterial
        color="#00ffff"
        emissive="#00ffff"
        emissiveIntensity={2}
        metalness={0.6}
        roughness={0.1}
      />
    </mesh>
  );
}

/* ---------------- NEON FLOOR ---------------- */

function NeonFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial
        color="#050816"
        emissive="#00ffff"
        emissiveIntensity={0.2}
        wireframe
      />
    </mesh>
  );
}

/* ---------------- CERTIFICATE PANEL ---------------- */

function CertificatePanel({ position, image }) {
  const texture = useTexture(image);
  const ref = useRef();

  useFrame(() => {
    ref.current.rotation.y += 0.002;
  });

  return (
    <mesh ref={ref} position={position}>
      <planeGeometry args={[3, 2]} />
      <meshStandardMaterial
        map={texture}
        emissive="#00ffff"
        emissiveIntensity={0.5}
        metalness={0.3}
        roughness={0.5}
      />
    </mesh>
  );
}

/* ---------------- MAIN SCENE ---------------- */

export default function NeuralArchiveScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 2, 12], fov: 60 }}>

        <color attach="background" args={["#050816"]} />
        <fog attach="fog" args={["#050816", 10, 30]} />

        {/* LIGHTS */}
        <ambientLight intensity={0.5} />
        <pointLight position={[0, 0, 0]} intensity={3} color="#00ffff" />

        {/* OBJECTS */}
        <AICore />
        <NeonFloor />

        {/* SAMPLE CERTIFICATE TEXTURE */}
        <CertificatePanel
          position={[6, 0, 0]}
          image="/certificates/Techfest X Jane Street Algo Trading-IIT Bombay_page-0001.jpg"
        />

        <CertificatePanel
          position={[-6, 0, 0]}
          image="/certificates/(IIT),Madras-NeuroHack_page-0001.jpg"
        />

        {/* CAMERA CONTROL */}
        <OrbitControls
          autoRotate
          autoRotateSpeed={0.5}
          enableZoom={false}
        />

        {/* BLOOM EFFECT */}
        <EffectComposer>
          <Bloom
            intensity={1.5}
            luminanceThreshold={0}
            luminanceSmoothing={0.9}
          />
        </EffectComposer>

      </Canvas>
    </div>
  );
}


