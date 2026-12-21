import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ThreeLoomCanvasProps {
  className?: string;
}

/**
 * Ambient WebGL backdrop rendering drifting antique-gold silk motes
 * and subtle woven warp threads synchronized with scroll progress.
 */
export function ThreeLoomCanvas({ className = '' }: ThreeLoomCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(45, width / Math.max(1, height), 0.1, 100);
    camera.position.z = 8;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Floating antique gold & muted wine silk dust motes
    const moteCount = 95;
    const positions = new Float32Array(moteCount * 3);
    const colors = new Float32Array(moteCount * 3);
    const goldColor = new THREE.Color('#B18A55');
    const wineColor = new THREE.Color('#76263A');

    for (let i = 0; i < moteCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;

      const c = i % 3 === 0 ? wineColor : goldColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    moteGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const moteMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // Delicate sweeping golden zari warp-thread curves
    const threadGroup = new THREE.Group();
    const threadGeos: THREE.BufferGeometry[] = [];
    const threadMats: THREE.LineBasicMaterial[] = [];

    for (let t = 0; t < 4; t++) {
      const pts: THREE.Vector3[] = [];
      const yOffset = (t - 1.5) * 1.15;
      for (let x = -7; x <= 7; x += 0.35) {
        pts.push(
          new THREE.Vector3(
            x,
            yOffset + Math.sin(x * 0.45 + t * 0.8) * 0.32,
            -1.2 + t * 0.25
          )
        );
      }
      const curveGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const curveMat = new THREE.LineBasicMaterial({
        color: t % 2 === 0 ? '#B18A55' : '#76263A',
        transparent: true,
        opacity: t % 2 === 0 ? 0.22 : 0.12,
      });
      threadGeos.push(curveGeo);
      threadMats.push(curveMat);
      threadGroup.add(new THREE.Line(curveGeo, curveMat));
    }
    scene.add(threadGroup);

    const pointer = { x: 0, y: 0 };
    const scrollProgress = { value: 0 };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const scrollTrigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        scrollProgress.value = self.progress;
      },
    });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let rafId = 0;
    let isVisible = true;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const elapsed = clock.getElapsedTime();
      motes.rotation.y = elapsed * 0.03 + pointer.x * 0.08;
      motes.rotation.x = pointer.y * 0.05 + scrollProgress.value * 0.25;
      motes.position.y = Math.sin(elapsed * 0.35) * 0.15;

      threadGroup.rotation.z = Math.sin(elapsed * 0.25) * 0.03 + scrollProgress.value * 0.18;
      threadGroup.position.x = pointer.x * 0.25;
      threadGroup.position.y = pointer.y * 0.18;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && rafId === 0) {
          rafId = window.requestAnimationFrame(animate);
        }
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(container);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      scrollTrigger.kill();
      moteGeo.dispose();
      moteMat.dispose();
      threadGeos.forEach((g) => g.dispose());
      threadMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
