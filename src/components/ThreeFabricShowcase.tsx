import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowsClockwise, Cube } from '@phosphor-icons/react';

interface ThreeFabricShowcaseProps {
  imageSrc: string;
  title: string;
  subtitle?: string;
  className?: string;
}

function checkWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Interactive WebGL Three.js draped textile viewer.
 * Maps the product/collection textile onto a softly pleated, breathing 3D silk cloth
 * with pointer-drag rotation and warm golden-hour specular sheen.
 */
export function ThreeFabricShowcase({
  imageSrc,
  title,
  subtitle,
  className = '',
}: ThreeFabricShowcaseProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const resetTriggerRef = useRef<(() => void) | null>(null);
  const [webglSupported] = useState<boolean>(checkWebGLSupport);

  useEffect(() => {
    if (!webglSupported) return;
    const container = mountRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 520;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / Math.max(1, height), 0.1, 50);
    camera.position.set(0, 0, 5.4);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    // Warm golden-hour studio lighting
    const ambient = new THREE.AmbientLight('#F9EFE7', 1.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFEAD5', 1.45);
    keyLight.position.set(3.2, 4.0, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#B18A55', 1.2, 16);
    rimLight.position.set(-3.5, -1.8, 3.2);
    scene.add(rimLight);

    const wineFill = new THREE.PointLight('#76263A', 0.55, 14);
    wineFill.position.set(2.5, -2.5, -2.0);
    scene.add(wineFill);

    // Optimized silk drape mesh (24x32 keeps 60fps smooth while scrolling)
    const geo = new THREE.PlaneGeometry(2.85, 3.75, 24, 32);
    const basePositions = new Float32Array(geo.attributes.position.array);

    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(imageSrc, () => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.needsUpdate = true;
    });

    const material = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.48,
      metalness: 0.12,
      side: THREE.DoubleSide,
    });

    const clothMesh = new THREE.Mesh(geo, material);
    scene.add(clothMesh);

    // Interactive orbit & tilt state (no React state re-renders)
    const targetRot = { x: 0.04, y: -0.14 };
    const currentRot = { x: 0.04, y: -0.14 };
    let dragging = false;
    let lastPointer = { x: 0, y: 0 };

    resetTriggerRef.current = () => {
      targetRot.x = 0.04;
      targetRot.y = -0.14;
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastPointer = { x: e.clientX, y: e.clientY };
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastPointer.x;
        const dy = e.clientY - lastPointer.y;
        targetRot.y = THREE.MathUtils.clamp(targetRot.y + dx * 0.009, -0.85, 0.85);
        targetRot.x = THREE.MathUtils.clamp(targetRot.x + dy * 0.007, -0.45, 0.45);
        lastPointer = { x: e.clientX, y: e.clientY };
      } else {
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        targetRot.y = nx * 0.34;
        targetRot.x = ny * 0.22;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      container.releasePointerCapture?.(e.pointerId);
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerleave', () => {
      dragging = false;
    });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 520;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let rafId = 0;
    let isVisible = true;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (!isVisible && !reduceMotion) {
        rafId = 0;
        return;
      }
      const t = reduceMotion ? 0 : clock.getElapsedTime();
      const posAttr = geo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      // Apply sculptural saree/dupatta pleats + subtle breeze ripple
      for (let i = 0; i < posAttr.count; i++) {
        const ix = i * 3;
        const bx = basePositions[ix];
        const by = basePositions[ix + 1];

        const pleat = Math.sin(bx * 4.2 + by * 0.45) * 0.085;
        const breeze = reduceMotion
          ? 0
          : Math.sin(by * 1.9 - t * 1.55 + bx * 1.4) * 0.055 * ((1.9 - by) * 0.28 + 0.35);

        arr[ix + 2] = pleat + breeze;
      }
      posAttr.needsUpdate = true;
      geo.computeVertexNormals();

      currentRot.x += (targetRot.x - currentRot.x) * 0.08;
      currentRot.y += (targetRot.y - currentRot.y) * 0.08;
      clothMesh.rotation.x = currentRot.x;
      clothMesh.rotation.y = currentRot.y + (reduceMotion ? 0 : Math.sin(t * 0.45) * 0.04);

      renderer.render(scene, camera);
      if (!reduceMotion && isVisible) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !reduceMotion && rafId === 0) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      geo.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [imageSrc, webglSupported]);

  if (!webglSupported) {
    return (
      <div className={`relative aspect-[3/4] w-full overflow-hidden border border-[#D5B7A5] bg-[#EAD2C1] ${className}`}>
        <img
          src={imageSrc}
          alt={title}
          className="vintage-photo h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div className={`relative flex flex-col border border-[#D5B7A5] bg-[#F9EFE7] p-3 ${className}`}>
      <div
        ref={mountRef}
        aria-label={`Interactive 3D fabric drape of ${title}`}
        className="relative aspect-[3/4] w-full cursor-grab active:cursor-grabbing overflow-hidden bg-[radial-gradient(circle_at_center,_#F9EFE7_0%,_#EBD2C1_100%)]"
      />

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#DFC3B1] pt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#765D54]">
        <span className="inline-flex items-center gap-1.5 text-[#76263A] font-semibold">
          <Cube size={14} weight="light" />
          <span>{subtitle ?? 'Drag to Inspect 3D Drape'}</span>
        </span>
        <button
          type="button"
          onClick={() => resetTriggerRef.current?.()}
          className="inline-flex items-center gap-1 text-[#76263A] hover:text-[#4B3A35]"
          aria-label="Reset 3D fabric angle"
        >
          <ArrowsClockwise size={13} weight="light" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
