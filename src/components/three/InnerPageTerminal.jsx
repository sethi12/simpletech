"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import TerminalModel from "./TerminalModel";

function FloatingMiniTerminal() {
  const ref = useRef(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const scrollY = window.scrollY || 0;
    ref.current.rotation.y = -0.35 + scrollY * 0.0012;
    ref.current.position.y = Math.sin(clock.getElapsedTime() * 1.5) * 0.06;
  });

  return (
    <group ref={ref} scale={0.72}>
      <TerminalModel screenState="SimpleTech" />
    </group>
  );
}

export default function InnerPageTerminal() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || window.innerWidth < 1024) return;
    setShow(true);
  }, []);

  if (!show) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-6 right-6 z-30 hidden h-36 w-28 overflow-hidden rounded-3xl border border-[#BFDFFF] bg-white/80 shadow-[0_14px_36px_rgba(21,101,232,0.14)] backdrop-blur-md lg:block"
      aria-hidden="true"
    >
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.8], fov: 38 }} gl={{ alpha: true }}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 5, 4]} intensity={1.4} />
        <Environment preset="city" />
        <FloatingMiniTerminal />
      </Canvas>
    </div>
  );
}
