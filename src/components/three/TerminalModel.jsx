"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/**
 * Creates a crisp dynamic CanvasTexture for the terminal touchscreen
 * matching the white-body Clover Flex reference (public/images/clover/IMG_3937.JPG).
 */
function createScreenTexture(state = "SimpleTech") {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 820;
  const ctx = canvas.getContext("2d");

  // Crisp white screen background
  const grad = ctx.createLinearGradient(0, 0, 0, 820);
  grad.addColorStop(0, "#FFFFFF");
  grad.addColorStop(1, "#F4F7FB");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 820);

  // Top status bar dots (matching IMG_3937.JPG)
  ctx.fillStyle = "#16A34A";
  ctx.fillRect(190, 28, 22, 6);
  ctx.fillStyle = "#0A0A0A";
  ctx.fillRect(228, 28, 18, 6);
  ctx.fillRect(262, 28, 18, 6);
  ctx.fillRect(296, 28, 18, 6);

  // Contactless icon near top-center
  ctx.strokeStyle = "#1565E8";
  ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(256, 118, 14 + i * 10, -0.75, 0.75);
    ctx.stroke();
  }

  ctx.textAlign = "center";

  if (state === "SimpleTech") {
    ctx.fillStyle = "#1565E8";
    ctx.beginPath();
    ctx.arc(256, 330, 60, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 46px Sora, system-ui, sans-serif";
    ctx.fillText("S", 256, 346);

    ctx.fillStyle = "#0A0A0A";
    ctx.font = "700 44px Sora, system-ui, sans-serif";
    ctx.fillText("SimpleTech", 256, 452);

    ctx.fillStyle = "#4A5568";
    ctx.font = "500 22px Inter, system-ui, sans-serif";
    ctx.fillText("Payments", 256, 492);
  } else if (state === "Ready") {
    ctx.fillStyle = "#4A5568";
    ctx.font = "500 26px Inter, system-ui, sans-serif";
    ctx.fillText("Sale total", 256, 235);

    ctx.fillStyle = "#0A0A0A";
    ctx.font = "700 70px Sora, system-ui, sans-serif";
    ctx.fillText("$20.00", 256, 320);

    ctx.fillStyle = "#1565E8";
    ctx.beginPath();
    ctx.roundRect(116, 540, 280, 74, 37);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 26px Inter, system-ui, sans-serif";
    ctx.fillText("Ready", 256, 586);
  } else if (state === "Processing") {
    ctx.strokeStyle = "#1565E8";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(256, 340, 56, 0, Math.PI * 1.45);
    ctx.stroke();

    ctx.fillStyle = "#0A0A0A";
    ctx.font = "600 32px Sora, system-ui, sans-serif";
    ctx.fillText("Processing...", 256, 465);

    ctx.fillStyle = "#4A5568";
    ctx.font = "500 22px Inter, system-ui, sans-serif";
    ctx.fillText("Please wait", 256, 506);
  } else if (state === "Approved") {
    ctx.fillStyle = "#16A34A";
    ctx.beginPath();
    ctx.arc(256, 330, 70, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(220, 332);
    ctx.lineTo(246, 358);
    ctx.lineTo(294, 304);
    ctx.stroke();

    ctx.fillStyle = "#0A0A0A";
    ctx.font = "700 38px Sora, system-ui, sans-serif";
    ctx.fillText("Approved", 256, 458);

    ctx.fillStyle = "#16A34A";
    ctx.beginPath();
    ctx.roundRect(136, 550, 240, 64, 32);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 24px Inter, system-ui, sans-serif";
    ctx.fillText("Complete", 256, 590);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createCloverBadgeTexture() {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 512, 128);

  // Four-leaf clover mark (slate grey matching IMG_3937.JPG)
  ctx.fillStyle = "#4B5563";
  const cx = 64;
  const cy = 64;
  const r = 16;
  const offsets = [
    [-16, -16],
    [16, -16],
    [-16, 16],
    [16, 16],
  ];
  offsets.forEach(([ox, oy]) => {
    ctx.beginPath();
    ctx.arc(cx + ox, cy + oy, r, 0, Math.PI * 2);
    ctx.fill();
  });

  // "clover" wordmark
  ctx.fillStyle = "#4B5563";
  ctx.font = "600 62px Inter, system-ui, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText("clover", 114, 66);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Procedural 3D payment terminal modeled after public/images/clover/IMG_3937.JPG:
 * crisp white chassis, sculpted dark-grey ergonomic back grip, green side power button,
 * bottom recessed chip-card slot with green indicators, clover badging, and bright white touchscreen.
 */
export default function TerminalModel({
  screenState = "SimpleTech",
  explodedProgress = 0,
  showReceipt = false,
  sweepLight = false,
}) {
  const screenTex = useMemo(() => createScreenTexture(screenState), [screenState]);
  const cloverBadgeTex = useMemo(() => createCloverBadgeTexture(), []);
  const sweepRef = useRef(null);

  useFrame(({ clock }) => {
    if (sweepLight && sweepRef.current) {
      sweepRef.current.position.y = Math.sin(clock.getElapsedTime() * 2.2) * 1.4;
    }
  });

  const ex = explodedProgress;

  return (
    <group>
      {/* Sculpted Dark-Grey Ergonomic Back Grip (IMG_3937.JPG) */}
      <group position={[0, -0.05, -0.22 - ex * 0.65]}>
        <RoundedBox args={[1.08, 2.0, 0.24]} radius={0.14} smoothness={4}>
          <meshStandardMaterial
            color="#4B5563"
            roughness={0.48}
            metalness={0.12}
          />
        </RoundedBox>
        {/* Top curved printer housing */}
        <RoundedBox
          args={[1.12, 0.72, 0.34]}
          radius={0.16}
          smoothness={4}
          position={[0, 0.85, -0.05]}
        >
          <meshStandardMaterial
            color="#F1F5F9"
            roughness={0.28}
            metalness={0.08}
          />
        </RoundedBox>
      </group>

      {/* Internal Core / Battery Layer (visible in exploded view) */}
      <group position={[0, 0, -0.02 - ex * 0.2]}>
        <RoundedBox args={[1.0, 2.05, 0.14]} radius={0.08} smoothness={4}>
          <meshStandardMaterial
            color="#1565E8"
            roughness={0.3}
            metalness={0.4}
          />
        </RoundedBox>
      </group>

      {/* Crisp White Main Chassis (IMG_3937.JPG) */}
      <group position={[0, 0, 0.04 + ex * 0.15]}>
        <RoundedBox args={[1.2, 2.48, 0.24]} radius={0.12} smoothness={4}>
          <meshStandardMaterial
            color="#F8FAFC"
            roughness={0.22}
            metalness={0.08}
          />
        </RoundedBox>

        {/* Bottom Recessed Chip-Card Slot + Green Indicators */}
        <mesh position={[0, -1.16, 0.06]}>
          <boxGeometry args={[0.84, 0.07, 0.16]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.45} />
        </mesh>
        <mesh position={[0, -1.14, 0.145]}>
          <boxGeometry args={[0.08, 0.04, 0.01]} />
          <meshStandardMaterial color="#16A34A" roughness={0.3} />
        </mesh>
        <mesh position={[-0.28, -1.14, 0.145]}>
          <boxGeometry args={[0.05, 0.03, 0.01]} />
          <meshStandardMaterial color="#16A34A" roughness={0.3} />
        </mesh>
        <mesh position={[0.28, -1.14, 0.145]}>
          <boxGeometry args={[0.05, 0.03, 0.01]} />
          <meshStandardMaterial color="#16A34A" roughness={0.3} />
        </mesh>

        {/* Side Green-Accented Power Button (IMG_3937.JPG) */}
        <RoundedBox
          args={[0.045, 0.18, 0.08]}
          radius={0.02}
          position={[0.61, 0.28, 0.02]}
        >
          <meshStandardMaterial color="#22C55E" metalness={0.15} roughness={0.3} />
        </RoundedBox>
      </group>

      {/* Top Thermal Receipt Paper */}
      {(showReceipt || ex > 0.05) && (
        <mesh position={[0, 1.4 + ex * 0.45, -0.02 + ex * 0.1]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[0.78, 0.52, 0.015]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.85} />
        </mesh>
      )}

      {/* Front Thin Black Bezel + Bright White Touchscreen */}
      <group position={[0, 0.04, 0.17 + ex * 0.55]}>
        <RoundedBox args={[1.08, 1.96, 0.04]} radius={0.06} smoothness={4}>
          <meshPhysicalMaterial
            color="#111827"
            roughness={0.08}
            metalness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </RoundedBox>

        {/* Active White Touchscreen */}
        <mesh position={[0, 0, 0.024]}>
          <planeGeometry args={[1.0, 1.84]} />
          <meshBasicMaterial map={screenTex} toneMapped={false} />
        </mesh>
      </group>

      {/* Clover Badging on White Chin Below Screen (matching IMG_3937.JPG) */}
      <mesh position={[-0.28, -1.02, 0.165 + ex * 0.15]}>
        <planeGeometry args={[0.48, 0.12]} />
        <meshBasicMaterial
          map={cloverBadgeTex}
          transparent
          toneMapped={false}
        />
      </mesh>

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
