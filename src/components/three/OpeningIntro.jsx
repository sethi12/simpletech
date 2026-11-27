"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import TerminalModel from "./TerminalModel";

function IntroRig({ onRingPulse, onComplete }) {
  const groupRef = useRef(null);
  const startTimeRef = useRef(null);
  const completedRef = useRef(false);
  const ringTriggeredRef = useRef(false);

  useFrame(({ clock }) => {
    if (!groupRef.current || completedRef.current) return;
    if (startTimeRef.current === null) {
      startTimeRef.current = clock.getElapsedTime();
    }

    const elapsed = clock.getElapsedTime() - startTimeRef.current;

    // 0.0 - 1.3s: Curved fly-in from distance
    if (elapsed < 1.3) {
      const t = elapsed / 1.3;
      const ease = 1 - Math.pow(1 - t, 3);
      groupRef.current.position.set(
        Math.sin((1 - ease) * Math.PI) * -2.2,
        (1 - ease) * 0.85,
        -8.5 * (1 - ease)
      );
      groupRef.current.rotation.set(
        (1 - ease) * 0.25,
        (1 - ease) * -0.7,
        (1 - ease) * 0.32
      );
      groupRef.current.scale.setScalar(0.35 + 0.65 * ease);
    }
    // 1.3 - 2.6s: Settles at centre and rotates 360 degrees
    else if (elapsed < 2.6) {
      const t = (elapsed - 1.3) / 1.3;
      const easeInOut =
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      groupRef.current.position.set(0, Math.sin(t * Math.PI) * 0.08, 0);
      groupRef.current.rotation.set(0, easeInOut * Math.PI * 2, 0);
      groupRef.current.scale.setScalar(1);
    }
    // 2.6 - 3.3s: Screen lights up, moves toward hero frame 1 pose, cross-fades
    else {
      if (!ringTriggeredRef.current) {
        ringTriggeredRef.current = true;
        onRingPulse(true);
      }

      const t = Math.min(1, (elapsed - 2.6) / 0.7);
      const ease = 1 - Math.pow(1 - t, 3);

      groupRef.current.position.set(
        0,
        THREE.MathUtils.lerp(0, -1.65, ease),
        THREE.MathUtils.lerp(0, -0.4, ease)
      );
      groupRef.current.rotation.set(
        THREE.MathUtils.lerp(0, -0.35, ease),
        THREE.MathUtils.lerp(0, -0.25, ease),
        0
      );
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(1, 0.85, ease));

      if (t >= 1) {
        completedRef.current = true;
        onComplete();
      }
    }
  });

  return (
    <group ref={groupRef}>
      <TerminalModel screenState="SimpleTech" sweepLight />
    </group>
  );
}

export default function OpeningIntro() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [ringActive, setRingActive] = useState(false);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let webglOk = false;
    try {
      const c = document.createElement("canvas");
      webglOk = Boolean(
        window.WebGLRenderingContext &&
          (c.getContext("webgl") || c.getContext("experimental-webgl"))
      );
    } catch {
      webglOk = false;
    }

    if (prefersReduced || !webglOk) {
      setVisible(false);
      return;
    }

    setFadingOut(false);
    setRingActive(false);
    setRunKey((k) => k + 1);
    setVisible(true);
    document.body.style.overflow = "hidden";
    const header = document.getElementById("site-header");
    if (header) header.style.opacity = "0";

    // Safety fallback so intro never hangs beyond 4.5s
    const safetyTimer = setTimeout(() => {
      handleDone();
    }, 4500);

    return () => {
      clearTimeout(safetyTimer);
      document.body.style.overflow = "";
      if (header) header.style.opacity = "1";
    };
  }, [pathname]);

  const handleDone = () => {
    setFadingOut(true);
    const header = document.getElementById("site-header");
    if (header) header.style.opacity = "1";
    document.body.style.overflow = "";

    setTimeout(() => {
      setVisible(false);
    }, 450);
  };

  if (!visible) return null;

  return (
    <div
      key={runKey}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#FFFFFF] via-[#F0F7FF] to-[#BFDFFF]/40 transition-opacity duration-500 ${
        fadingOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-label="SimpleTech Payments 3D Intro"
    >
      {ringActive && (
        <div
          className="pointer-events-none absolute h-72 w-72 animate-ping rounded-full border-2 border-[#1565E8]/40"
          aria-hidden="true"
        />
      )}

      <div className="h-full w-full">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.2, 5.2], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={1.1} />
          <directionalLight position={[4, 6, 5]} intensity={1.6} color="#FFFFFF" />
          <directionalLight position={[-4, -2, 3]} intensity={0.7} color="#BFDFFF" />
          <Environment preset="city" />

          <Sparkles
            count={28}
            scale={6}
            size={2.2}
            speed={0.4}
            color="#1565E8"
            opacity={0.45}
          />

          <IntroRig onRingPulse={setRingActive} onComplete={handleDone} />

          <ContactShadows
            position={[0, -1.9, 0]}
            opacity={0.28}
            scale={8}
            blur={2.4}
            color="#0B3D91"
          />
        </Canvas>
      </div>

      <button
        type="button"
        onClick={handleDone}
        className="fixed bottom-8 right-6 z-10 min-h-[44px] rounded-full border border-[#BFDFFF] bg-white/90 px-5 py-2 text-sm font-semibold text-[#0A0A0A] shadow-[0_8px_24px_rgba(21,101,232,0.12)] backdrop-blur-md transition-colors hover:bg-[#F0F7FF] hover:text-[#1565E8]"
      >
        Skip
      </button>
    </div>
  );
}
