"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/**
 * Creates a crisp dynamic CanvasTexture for the terminal touchscreen
 * matching the silver/navy/white-screen aesthetic of the hero frames.
 */
function createScreenTexture(state = "SimpleTech") {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");

  // White screen background with subtle ice-blue gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 768);
  grad.addColorStop(0, "#FFFFFF");
  grad.addColorStop(1, "#F0F7FF");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 768);

  // Status bar
  ctx.fillStyle = "#94A3B8";
  ctx.font = "600 20px Inter, system-ui, sans-serif";
  ctx.fillText("SimpleTech", 36, 48);

  // Contactless icon top-right
  ctx.strokeStyle = "#1565E8";
  ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(452, 42, 8 + i * 7, -0.7, 0.7);
    ctx.stroke();
  }

  ctx.textAlign = "center";

  if (state === "SimpleTech") {
    // Brand mark circle
    ctx.fillStyle = "#1565E8";
    ctx.beginPath();
    ctx.arc(256, 310, 58, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 44px Sora, system-ui, sans-serif";
    ctx.fillText("S", 256, 326);

    ctx.fillStyle = "#0A0A0A";
    ctx.font = "700 44px Sora, system-ui, sans-serif";
    ctx.fillText("SimpleTech", 256, 430);

    ctx.fillStyle = "#4A5568";
    ctx.font = "500 22px Inter, system-ui, sans-serif";
    ctx.fillText("Payments", 256, 468);
  } else if (state === "Ready") {
    ctx.fillStyle = "#4A5568";
    ctx.font = "500 26px Inter, system-ui, sans-serif";
    ctx.fillText("Tap, Insert or Swipe", 256, 250);

    ctx.fillStyle = "#0A0A0A";
    ctx.font = "700 68px Sora, system-ui, sans-serif";
    ctx.fillText("$20.00", 256, 350);

    // Blue tap pill
    ctx.fillStyle = "#1565E8";
    ctx.beginPath();
    ctx.roundRect(126, 520, 260, 72, 36);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 26px Inter, system-ui, sans-serif";
    ctx.fillText("Ready", 256, 565);
  } else if (state === "Processing") {
    ctx.strokeStyle = "#1565E8";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(256, 330, 54, 0, Math.PI * 1.45);
    ctx.stroke();

    ctx.fillStyle = "#0A0A0A";
    ctx.font = "600 32px Sora, system-ui, sans-serif";
    ctx.fillText("Processing...", 256, 450);

    ctx.fillStyle = "#4A5568";
    ctx.font = "500 22px Inter, system-ui, sans-serif";
    ctx.fillText("Please wait", 256, 492);
  } else if (state === "Approved") {
    // Green checkmark matching final hero frame
    ctx.fillStyle = "#16A34A";
    ctx.beginPath();
    ctx.arc(256, 320, 68, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(222, 322);
    ctx.lineTo(246, 346);
    ctx.lineTo(292, 296);
    ctx.stroke();

    ctx.fillStyle = "#0A0A0A";
    ctx.font = "700 38px Sora, system-ui, sans-serif";
    ctx.fillText("Approved", 256, 445);

    ctx.fillStyle = "#16A34A";
    ctx.beginPath();
    ctx.roundRect(136, 530, 240, 64, 32);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 24px Inter, system-ui, sans-serif";
    ctx.fillText("Complete", 256, 570);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Procedural 3D payment terminal matching the silver-and-navy hero frames.
 * Supports dynamic screenState and explodedProgress (0..1) for Scene 3.6.
 */
export default function TerminalModel({
  screenState = "SimpleTech",
  explodedProgress = 0,
  showReceipt = false,
  sweepLight = false,
}) {
  const screenTex = useMemo(() => createScreenTexture(screenState), [screenState]);
  const sweepRef = useRef(null);

  useFrame(({ clock }) => {
    if (sweepLight && sweepRef.current) {
      sweepRef.current.position.y = Math.sin(clock.getElapsedTime() * 2.2) * 1.4;
    }
  });

  const ex = explodedProgress;

  return (
    <group>
      {/* Back Deep-Navy Ergonomic Housing */}
      <group position={[0, 0.05, -0.18 - ex * 0.65]}>
        <RoundedBox args={[1.18, 2.38, 0.28]} radius={0.14} smoothness={4}>
          <meshStandardMaterial
            color="#0B3D91"
            roughness={0.38}
            metalness={0.18}
          />
        </RoundedBox>
        {/* Top printer hump on back */}
        <RoundedBox
          args={[1.14, 0.72, 0.36]}
          radius={0.18}
          smoothness={4}
          position={[0, 0.88, -0.06]}
        >
          <meshStandardMaterial
            color="#0A2E6E"
            roughness={0.42}
            metalness={0.15}
          />
        </RoundedBox>
      </group>

      {/* Internal Core / Battery Layer (visible in exploded view) */}
      <group position={[0, 0, -0.02 - ex * 0.2]}>
        <RoundedBox args={[1.02, 2.05, 0.14]} radius={0.08} smoothness={4}>
          <meshStandardMaterial
            color="#1565E8"
            roughness={0.3}
            metalness={0.4}
          />
        </RoundedBox>
      </group>

      {/* Silver Metallic Mid-Frame */}
      <group position={[0, 0, 0.04 + ex * 0.15]}>
        <RoundedBox args={[1.22, 2.46, 0.24]} radius={0.14} smoothness={4}>
          <meshStandardMaterial
            color="#C9CED6"
            roughness={0.26}
            metalness={0.62}
          />
        </RoundedBox>

        {/* Bottom Chip-Card Slot */}
        <mesh position={[0, -1.16, 0.06]}>
          <boxGeometry args={[0.76, 0.06, 0.16]} />
          <meshStandardMaterial color="#111827" roughness={0.6} />
        </mesh>

        {/* Side Power/Action Button */}
        <RoundedBox
          args={[0.05, 0.26, 0.08]}
          radius={0.02}
          position={[0.62, 0.25, 0]}
        >
          <meshStandardMaterial color="#94A3B8" metalness={0.7} roughness={0.2} />
        </RoundedBox>
      </group>

      {/* Top Thermal Receipt Paper */}
      {(showReceipt || ex > 0.05) && (
        <mesh position={[0, 1.38 + ex * 0.45, -0.02 + ex * 0.1]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[0.78, 0.52, 0.015]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.85} />
        </mesh>
      )}

      {/* Front Glossy Black Glass Bezel + Touchscreen */}
      <group position={[0, -0.04, 0.17 + ex * 0.55]}>
        <RoundedBox args={[1.1, 2.08, 0.05]} radius={0.09} smoothness={4}>
          <meshPhysicalMaterial
            color="#0B0F17"
            roughness={0.08}
            metalness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </RoundedBox>

        {/* Active White Touchscreen */}
        <mesh position={[0, -0.03, 0.028]}>
          <planeGeometry args={[0.96, 1.62]} />
          <meshBasicMaterial map={screenTex} toneMapped={false} />
        </mesh>

        {/* Subtle NFC/Keypad Indicator Strip at bottom of glass */}
        <mesh position={[0, -0.92, 0.028]}>
          <planeGeometry args={[0.32, 0.025]} />
          <meshStandardMaterial color="#334155" roughness={0.3} />
        </mesh>
      </group>

      {/* Optional light sweep during intro */}
      {sweepLight && (
        <pointLight
          ref={sweepRef}
          position={[0.6, 0, 1.2]}
          intensity={2.4}
          distance={4}
          color="#BFDFFF"
        />
      )}
    </group>
  );
}
