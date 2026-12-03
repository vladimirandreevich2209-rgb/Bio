/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface ThreeModelProps {
  activeSignal: boolean;
  mimicryType: 'acoustic' | 'warmth' | 'carbon';
  radius: number;
  frequency: number;
}

export default function ThreeModel({ activeSignal, mimicryType, radius, frequency }: ThreeModelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    // --- 1. Scene, Camera, & WebGL Renderer ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.08);

    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 1.8, 6);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);

    // --- 2. Lights ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.15);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.5);
    mainLight.position.set(5, 10, 7);
    scene.add(mainLight);

    // Dynamic Neon Light matching the shield type
    const neonPointLight = new THREE.PointLight(0xdeff9a, 3.0, 10);
    neonPointLight.position.set(0, 1.2, 0);
    scene.add(neonPointLight);

    // --- 3. Construct Procedural Bio-Guard Device ---
    const deviceGroup = new THREE.Group();
    scene.add(deviceGroup);

    // A. Base ring
    const baseGeom = new THREE.CylinderGeometry(1.0, 1.2, 0.2, 32);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x1c1917,
      metalness: 0.9,
      roughness: 0.2
    });
    const baseMesh = new THREE.Mesh(baseGeom, baseMat);
    baseMesh.position.y = 0.1;
    deviceGroup.add(baseMesh);

    // B. Inner Active Core (Pulse plasma cylinder)
    const coreGeom = new THREE.CylinderGeometry(0.25, 0.25, 2.0, 16);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xdeff9a,
      transparent: true,
      opacity: 0.95
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    coreMesh.position.y = 1.2;
    deviceGroup.add(coreMesh);

    // C. Internal Turbine spiral blades (Spinning inside core)
    const turbineGroup = new THREE.Group();
    turbineGroup.position.y = 1.2;
    deviceGroup.add(turbineGroup);

    const bladeCount = 8;
    for (let i = 0; i < bladeCount; i++) {
      const bladeGeom = new THREE.BoxGeometry(0.02, 1.6, 0.15);
      const bladeMat = new THREE.MeshStandardMaterial({
        color: 0x09090b,
        metalness: 0.95,
        roughness: 0.1
      });
      const blade = new THREE.Mesh(bladeGeom, bladeMat);
      blade.rotation.y = (i / bladeCount) * Math.PI * 2;
      blade.rotation.x = 0.25; // Twist for fan blade effect
      turbineGroup.add(blade);
    }

    // D. Transparent protective high-tech outer glass shell
    const glassGeom = new THREE.CylinderGeometry(0.7, 0.7, 2.0, 32, 1, true);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.9,
      thickness: 0.5,
      side: THREE.DoubleSide
    });
    const glassMesh = new THREE.Mesh(glassGeom, glassMat);
    glassMesh.position.y = 1.2;
    deviceGroup.add(glassMesh);

    // E. 4 Outer Metallic Support Struts
    const strutMat = new THREE.MeshStandardMaterial({
      color: 0x292524,
      metalness: 0.9,
      roughness: 0.35
    });
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2;
      const strutGeom = new THREE.BoxGeometry(0.08, 2.2, 0.12);
      const strut = new THREE.Mesh(strutGeom, strutMat);
      strut.position.set(Math.cos(angle) * 0.8, 1.2, Math.sin(angle) * 0.8);
      strut.rotation.y = -angle;
      deviceGroup.add(strut);
    }

    // F. Top dome piece
    const topCapGeom = new THREE.SphereGeometry(0.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const topCapMat = new THREE.MeshStandardMaterial({
      color: 0x0c0a09,
      metalness: 0.85,
      roughness: 0.2
    });
    const topCapMesh = new THREE.Mesh(topCapGeom, topCapMat);
    topCapMesh.position.y = 2.2;
    deviceGroup.add(topCapMesh);

    // G. Top laser indicator / tracking sensor head
    const sensorGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.25, 16);
    const sensorMat = new THREE.MeshStandardMaterial({
      color: 0x292524,
      metalness: 0.9
    });
    const sensorMesh = new THREE.Mesh(sensorGeom, sensorMat);
    sensorMesh.position.y = 2.45;
    sensorMesh.rotation.x = Math.PI / 2;
    deviceGroup.add(sensorMesh);

    // --- 4. Glowing Particle Forcefield (The Protective Shield) ---
    const particleCount = 280;
    const shieldPositions = new Float32Array(particleCount * 3);
    const originalRadius = new Float32Array(particleCount);
    const anglesTheta = new Float32Array(particleCount);
    const anglesPhi = new Float32Array(particleCount);
    const particleSpeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random()) * 0.5; // Hemisphere (0 to PI/2)
      const baseR = 1.8 + Math.random() * 1.5;

      originalRadius[i] = baseR;
      anglesTheta[i] = theta;
      anglesPhi[i] = phi;
      particleSpeeds[i] = 0.5 + Math.random() * 1.5;

      shieldPositions[i * 3] = baseR * Math.sin(phi) * Math.cos(theta);
      shieldPositions[i * 3 + 1] = baseR * Math.cos(phi) + 0.1;
      shieldPositions[i * 3 + 2] = baseR * Math.sin(phi) * Math.sin(theta);
    }

    const shieldGeom = new THREE.BufferGeometry();
    shieldGeom.setAttribute('position', new THREE.BufferAttribute(shieldPositions, 3));
    
    const shieldMat = new THREE.PointsMaterial({
      size: 0.08,
      color: 0xdeff9a,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    const shieldPoints = new THREE.Points(shieldGeom, shieldMat);
    scene.add(shieldPoints);

    // --- 5. Determine active color settings ---
    const updateColors = () => {
      let activeColor = 0xdeff9a; // Default Acoustic / Neon green
      if (mimicryType === 'warmth') activeColor = 0xef4444; // Heat orange-red
      if (mimicryType === 'carbon') activeColor = 0xa855f7; // Purple

      coreMat.color.setHex(activeColor);
      neonPointLight.color.setHex(activeColor);
      shieldMat.color.setHex(activeColor);

      if (!activeSignal) {
        coreMat.color.setHex(0x3f3f46); // Off gray
        neonPointLight.intensity = 0;
        shieldMat.opacity = 0.1;
      } else {
        neonPointLight.intensity = 3.0 * (frequency / 5);
        shieldMat.opacity = 0.7;
      }
    };

    updateColors();

    // --- 6. Interactivity & Tracking ---
    const handleMouseMove = (event: MouseEvent) => {
      // Normalize mouse positions
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      
      mouse.current.targetX = x * 0.7;
      mouse.current.targetY = y * 0.4;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // --- 7. Animation loop ---
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const delta = clock.getDelta();

      // Smooth cursor follow rotation lerping
      mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08;
      mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08;

      // Rotate entire device smoothly
      deviceGroup.rotation.y = mouse.current.x;
      deviceGroup.rotation.x = -mouse.current.y;

      // Independent tracking tilt for the laser sensor head on top
      sensorMesh.rotation.y = mouse.current.x * 1.5;
      sensorMesh.rotation.x = Math.PI / 2 + mouse.current.y * 1.5;

      if (activeSignal) {
        // Spin core turbine blades relative to frequency input
        turbineGroup.rotation.y += 0.05 * frequency;

        // Animate glowing core emission intensity
        const pulse = 0.85 + Math.sin(elapsedTime * frequency * 2) * 0.15;
        coreMat.opacity = pulse;

        // Wave motion for protective forcefield points
        const positions = shieldGeom.attributes.position.array as Float32Array;
        const waveFactor = 0.05 * (frequency / 3);

        for (let i = 0; i < particleCount; i++) {
          const theta = anglesTheta[i];
          const phi = anglesPhi[i];
          const speed = particleSpeeds[i];

          // Dynamic radial fluctuation representing the dome shield
          const scaleRadius = radius / 60; // scale with the pre-order / control radius
          const dynamicR = originalRadius[i] * scaleRadius + Math.sin(elapsedTime * speed + i) * waveFactor;

          positions[i * 3] = dynamicR * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = dynamicR * Math.cos(phi) + 0.1;
          positions[i * 3 + 2] = dynamicR * Math.sin(phi) * Math.sin(theta);
        }
        shieldGeom.attributes.position.needsUpdate = true;
        shieldPoints.rotation.y += 0.003;
      } else {
        // Core shuts down, slow inertia rotation
        turbineGroup.rotation.y += 0.005;
      }

      renderer.render(scene, camera);
    };

    animate();

    // --- 8. Handle Container Resize ---
    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    resizeObserver.observe(container);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      
      // Dispose materials & geometries
      baseGeom.dispose();
      baseMat.dispose();
      coreGeom.dispose();
      coreMat.dispose();
      glassGeom.dispose();
      glassMat.dispose();
      topCapGeom.dispose();
      topCapMat.dispose();
      sensorGeom.dispose();
      sensorMat.dispose();
      strutMat.dispose();
      shieldGeom.dispose();
      shieldMat.dispose();
      
      scene.clear();
      renderer.dispose();
    };
  }, [activeSignal, mimicryType, radius, frequency]);

  return (
    <div ref={containerRef} className="w-full h-full relative" id="three-canvas-container">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" id="three-model-canvas" />
    </div>
  );
}
