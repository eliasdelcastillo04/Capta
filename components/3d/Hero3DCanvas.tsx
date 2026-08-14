'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Verificar soporte de WebGL
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) return;
    } catch {
      return;
    }

    // Comprobar preferencia de reducción de movimiento
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Configuración de la escena Three.js
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090a0f, 0.025);

    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 28;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    // 1. Constelación de partículas de fondo
    const particleCount = prefersReducedMotion ? 120 : 380;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0x3b82f6); // Indigo / Blue
    const color2 = new THREE.Color(0x818cf8); // Lavender / Purple
    const color3 = new THREE.Color(0x38bdf8); // Cyan / Sky

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 60;
      positions[i3 + 1] = (Math.random() - 0.5) * 45;
      positions[i3 + 2] = (Math.random() - 0.5) * 40;

      scales[i] = Math.random() * 2 + 0.8;

      const mixedColor = Math.random() > 0.5 ? color1 : (Math.random() > 0.5 ? color2 : color3);
      colors[i3] = mixedColor.r;
      colors[i3 + 1] = mixedColor.g;
      colors[i3 + 2] = mixedColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

    // Shader / Material de partículas con textura suave circular
    const canvasPoint = document.createElement('canvas');
    canvasPoint.width = 32;
    canvasPoint.height = 32;
    const ctx = canvasPoint.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.3, 'rgba(147, 197, 253, 0.8)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
    }
    const texture = new THREE.CanvasTexture(canvasPoint);

    const material = new THREE.PointsMaterial({
      size: 1.2,
      map: texture,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // 2. Anillo de Nodos Conectados (Malla 3D central flotante)
    const nodeCount = prefersReducedMotion ? 25 : 60;
    const nodeGeometry = new THREE.BufferGeometry();
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeSpeeds: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 12 + (Math.random() - 0.5) * 8;
      nodePositions[i3] = Math.cos(angle) * radius;
      nodePositions[i3 + 1] = Math.sin(angle) * (radius * 0.6) + (Math.random() - 0.5) * 4;
      nodePositions[i3 + 2] = (Math.random() - 0.5) * 12;

      nodeSpeeds.push({
        x: (Math.random() - 0.5) * 0.006,
        y: (Math.random() - 0.5) * 0.006,
        z: (Math.random() - 0.5) * 0.006,
      });
    }

    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));

    const nodeMaterial = new THREE.PointsMaterial({
      size: 1.6,
      color: 0x60a5fa,
      map: texture,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const nodePoints = new THREE.Points(nodeGeometry, nodeMaterial);
    scene.add(nodePoints);

    // Líneas conectoras dinámicas
    const maxLineConnections = 120;
    const linePositions = new Float32Array(maxLineConnections * 2 * 3);
    const lineColors = new Float32Array(maxLineConnections * 2 * 3);
    const lineGeometry = new THREE.BufferGeometry();

    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineSegments);

    // Seguimiento del cursor con amortiguación
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      targetMouseX = (e.clientX / innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Adaptación a resize
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    // Loop de renderizado a 60fps
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Interpolar posición del cursor suavemente
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      // Rotación orgánica de las partículas
      particles.rotation.y = elapsedTime * 0.03 + currentMouseX * 0.2;
      particles.rotation.x = elapsedTime * 0.015 - currentMouseY * 0.2;

      nodePoints.rotation.y = -elapsedTime * 0.04 + currentMouseX * 0.3;
      nodePoints.rotation.z = Math.sin(elapsedTime * 0.2) * 0.1;
      lineSegments.rotation.y = nodePoints.rotation.y;
      lineSegments.rotation.z = nodePoints.rotation.z;

      // Actualizar líneas conectoras entre nodos cercanos
      const posAttr = nodeGeometry.attributes.position as THREE.BufferAttribute;
      const posArray = posAttr.array as Float32Array;

      let lineIndex = 0;
      const threshold = 11;

      for (let i = 0; i < nodeCount && lineIndex < maxLineConnections; i++) {
        const x1 = posArray[i * 3];
        const y1 = posArray[i * 3 + 1];
        const z1 = posArray[i * 3 + 2];

        // Mover nodo ligeramente
        posArray[i * 3] += nodeSpeeds[i].x;
        posArray[i * 3 + 1] += nodeSpeeds[i].y;
        posArray[i * 3 + 2] += nodeSpeeds[i].z;

        // Rebote en límites de caja
        if (Math.abs(posArray[i * 3]) > 18) nodeSpeeds[i].x *= -1;
        if (Math.abs(posArray[i * 3 + 1]) > 12) nodeSpeeds[i].y *= -1;
        if (Math.abs(posArray[i * 3 + 2]) > 10) nodeSpeeds[i].z *= -1;

        for (let j = i + 1; j < nodeCount && lineIndex < maxLineConnections; j++) {
          const x2 = posArray[j * 3];
          const y2 = posArray[j * 3 + 1];
          const z2 = posArray[j * 3 + 2];

          const dist = Math.hypot(x1 - x2, y1 - y2, z1 - z2);
          if (dist < threshold) {
            const alpha = 1 - dist / threshold;
            const lIdx = lineIndex * 6;

            linePositions[lIdx] = x1;
            linePositions[lIdx + 1] = y1;
            linePositions[lIdx + 2] = z1;
            linePositions[lIdx + 3] = x2;
            linePositions[lIdx + 4] = y2;
            linePositions[lIdx + 5] = z2;

            lineColors[lIdx] = 0.23 * alpha;
            lineColors[lIdx + 1] = 0.51 * alpha;
            lineColors[lIdx + 2] = 0.96 * alpha;
            lineColors[lIdx + 3] = 0.5 * alpha;
            lineColors[lIdx + 4] = 0.55 * alpha;
            lineColors[lIdx + 5] = 0.97 * alpha;

            lineIndex++;
          }
        }
      }

      posAttr.needsUpdate = true;
      lineGeometry.attributes.position.needsUpdate = true;
      lineGeometry.attributes.color.needsUpdate = true;
      lineGeometry.setDrawRange(0, lineIndex * 2);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-hidden opacity-85"
      aria-hidden="true"
    />
  );
}
