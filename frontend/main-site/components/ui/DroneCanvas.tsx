'use client';

import { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';

/* ─── Drone mesh ─────────────────────────────────────────── */
function DroneModel() {
  const group = useRef<THREE.Group>(null!);
  const { scene, animations } = useGLTF('/buster_drone.glb');
  const { actions } = useAnimations(animations, group);

  // GSAP refs for animated values
  const floatY   = useRef(0);
  const bankZ    = useRef(0);
  const pitchX   = useRef(0);
  const posX     = useRef(2.0);

  // Play built-in rotor animations
  useEffect(() => {
    Object.values(actions).forEach((a) => {
      if (a) { a.reset().play(); a.timeScale = 1.4; }
    });
  }, [actions]);

  // GSAP master timeline — runs once on mount
  useEffect(() => {
    const tl = gsap.timeline();

    // ── Entrance: fly in from top-right
    tl.fromTo(
      group.current.position,
      { x: 4, y: 5 },
      { x: 2.0, y: 0.6, duration: 1.6, ease: 'power3.out' }
    );

    // ── After entrance, start infinite hover loop
    tl.call(() => {
      // Vertical hover bob
      gsap.to(floatY, {
        current: 0.22,
        duration: 2.2,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });

      // Gentle side-to-side drift
      gsap.to(posX, {
        current: 2.6,
        duration: 3.8,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });

      // Banking tilt — mirrors the drift
      gsap.to(bankZ, {
        current: -0.18,
        duration: 3.8,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });

      // Slow nose-down pulse
      gsap.to(pitchX, {
        current: 0.08,
        duration: 4.5,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
    });

    return () => { tl.kill(); gsap.killTweensOf([floatY, bankZ, pitchX, posX]); };
  }, []);

  // Apply GSAP values + continuous yaw every frame
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.position.y  = 0.6 + floatY.current;
    group.current.position.x  = posX.current;
    group.current.rotation.z  = bankZ.current;
    group.current.rotation.x  = pitchX.current;
    group.current.rotation.y += delta * 0.3;   // slow continuous yaw
  });

  return (
    <primitive
      ref={group}
      object={scene}
      scale={0.9}
      position={[4, 6, 0]}   // initial — overridden by GSAP entrance
    />
  );
}

/* ─── Canvas wrapper ─────────────────────────────────────── */
export default function DroneCanvas() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 5,
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 9], fov: 40 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight     intensity={2.5} />
        <directionalLight position={[6, 10, 6]}  intensity={2.5} />
        <directionalLight position={[-5, 3, -3]} intensity={1.2} color="#fce4ec" />
        <pointLight       position={[0, -4, 4]}  intensity={0.8} color="#C8102E" />
        <pointLight       position={[0, 6, 2]}   intensity={0.6} color="#ffffff" />

        <Suspense fallback={null}>
          <DroneModel />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload('/buster_drone.glb');
