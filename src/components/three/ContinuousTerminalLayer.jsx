"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import TerminalModel from "./TerminalModel";

const POSE_MAP = {
  handoff: { pos: [0, -0.1, 0], rot: [0, 0, 0], scale: 0.92, screen: "Approved", exploded: 0, receipt: true },
  intro: { pos: [1.65, 0, 0], rot: [0.05, -0.45, 0.04], scale: 0.95, screen: "SimpleTech", exploded: 0, receipt: false },
  "how-tap": { pos: [-1.4, 0.05, 0.2], rot: [-0.1, 0.35, -0.05], scale: 0.95, screen: "Ready", exploded: 0, receipt: false },
  "how-chip": { pos: [-1.4, 0.05, 0.2], rot: [0.22, 0.2, 0.05], scale: 0.95, screen: "Processing", exploded: 0, receipt: false },
  "how-mobile": { pos: [-1.4, 0.1, 0.3], rot: [-0.15, -0.25, 0], scale: 0.98, screen: "Approved", exploded: 0, receipt: false },
  "how-pos": { pos: [-1.4, 0, 0.1], rot: [0.05, 0.15, 0], scale: 0.95, screen: "Approved", exploded: 0, receipt: true },
  products: { pos: [0, 1.35, -1.2], rot: [0.15, 0.4, 0], scale: 0.55, screen: "SimpleTech", exploded: 0, receipt: false },
  industries: { pos: [1.85, -0.8, -1.0], rot: [0.08, -0.5, 0], scale: 0.62, screen: "Ready", exploded: 0, receipt: false },
  services: { pos: [0, 0, 0.1], rot: [0.05, 0.2, 0], scale: 0.85, screen: "Processing", exploded: 0, receipt: false },
  why: { pos: [1.35, 0.05, 0.1], rot: [0.12, -0.65, 0.06], scale: 0.88, screen: "SimpleTech", exploded: 1, receipt: true },
  canada: { pos: [-1.6, -0.2, -0.5], rot: [0.05, 0.45, 0], scale: 0.72, screen: "SimpleTech", exploded: 0, receipt: false },
  cta: { pos: [0, 0.25, 0.2], rot: [0, 0, 0], scale: 0.9, screen: "Approved", exploded: 0, receipt: false },
  footer: { pos: [1.65, -0.4, -0.4], rot: [0.08, -0.35, 0], scale: 0.6, screen: "SimpleTech", exploded: 0, receipt: false },
  inner: { pos: [2.15, -0.35, -0.3], rot: [0.06, -0.42, 0.03], scale: 0.68, screen: "SimpleTech", exploded: 0, receipt: false },
};

function AnimatedTerminalRig({ sceneKey, isMobile }) {
  const groupRef = useRef(null);
  const explodedRef = useRef(0);
  const [explodedVal, setExplodedVal] = useState(0);

  const target = POSE_MAP[sceneKey] || POSE_MAP.intro;

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;
    const speed = Math.min(1, delta * 4.5);

    const mobileScaleFactor = isMobile ? 0.62 : 1;
    const isInner = sceneKey === "inner";
    const scrollProgress =
      isInner && typeof window !== "undefined"
        ? Math.min(
            1,
            window.scrollY /
              Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
          )
        : 0;

    const tx = isMobile
      ? isInner
        ? 0.95
        : target.pos[0] * 0.38
      : target.pos[0];
    const ty = isMobile
      ? isInner
        ? -0.75
        : target.pos[1] + 0.55
      : isInner
        ? THREE.MathUtils.lerp(0.45, -0.75, scrollProgress)
        : target.pos[1];
    const tz = target.pos[2];

    const ry = isInner
      ? target.rot[1] + scrollProgress * Math.PI * 1.25
      : target.rot[1];

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, tx, speed);
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      ty + Math.sin(clock.getElapsedTime() * 1.4) * 0.035,
      speed
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, tz, speed);

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, target.rot[0], speed);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, ry, speed);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, target.rot[2], speed);

    const s = THREE.MathUtils.lerp(groupRef.current.scale.x, target.scale * mobileScaleFactor, speed);
    groupRef.current.scale.setScalar(s);

    const nextExp = THREE.MathUtils.lerp(explodedRef.current, target.exploded, speed);
    if (Math.abs(nextExp - explodedRef.current) > 0.01) {
      explodedRef.current = nextExp;
      setExplodedVal(nextExp);
    }
  });

  return (
    <group ref={groupRef}>
      <TerminalModel
        screenState={target.screen}
        explodedProgress={explodedVal}
        showReceipt={target.receipt}
      />
    </group>
  );
}

export default function ContinuousTerminalLayer({ visible, sceneKey }) {
  const [isMobile, setIsMobile] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const onVis = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);

    return () => {
      window.removeEventListener("resize", checkMobile);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  if (reducedMotion || !tabVisible) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-30 transition-opacity duration-200 [&_*]:!pointer-events-none ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.5], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        frameloop={visible ? "always" : "demand"}
        className="!pointer-events-none"
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} color="#FFFFFF" />
        <directionalLight position={[-4, -2, 3]} intensity={0.65} color="#BFDFFF" />
        <Environment preset="city" />
        <AnimatedTerminalRig sceneKey={sceneKey} isMobile={isMobile} />
        <ContactShadows
          position={[0, -2.0, 0]}
          opacity={0.18}
          scale={10}
          blur={2.8}
          color="#0B3D91"
        />
      </Canvas>
    </div>
  );
}
