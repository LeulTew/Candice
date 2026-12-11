import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

interface ThreeStageProps {
  model: 'trophy-heart' | 'mystery-box' | 'skull-monolith';
  className?: string;
}

export function ThreeStage({ model, className = '' }: ThreeStageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth || 320, host.clientHeight || 320);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      (host.clientWidth || 320) / (host.clientHeight || 320),
      0.1,
      50
    );
    camera.position.set(0, 0.7, 3.3);

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    const key = new THREE.DirectionalLight(0xfff1f2, 2.4);
    key.position.set(2.5, 4, 3);
    const rim = new THREE.DirectionalLight(0xf43f5e, 2.2);
    rim.position.set(-3, 1.5, -2);
    scene.add(ambient, key, rim);

    const group = new THREE.Group();
    scene.add(group);

    let disposed = false;
    const loader = new GLTFLoader();
    const url = `${import.meta.env.BASE_URL}models/${model}.glb`;

    loader.load(url, (gltf) => {
      if (disposed) return;
      const root = gltf.scene;
      const box = new THREE.Box3().setFromObject(root);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 1.55 / maxDim;
      root.scale.setScalar(scale);
      root.position.sub(center.multiplyScalar(scale));
      group.add(root);
    });

    let targetX = 0;
    let targetY = 0;
    const onPointer = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetY = nx * 0.45;
      targetX = ny * 0.25;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 320;
      const h = host.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      const elapsed = clock.getElapsedTime();
      if (!reduced) {
        group.rotation.y += (elapsed * 0.55 + targetY - group.rotation.y) * 0.06;
        group.rotation.x += (targetX - group.rotation.x) * 0.06;
        group.position.y = Math.sin(elapsed * 1.6) * 0.07;
      }
      renderer.render(scene, camera);
      if (!reduced) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
          else mesh.material?.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [model]);

  return <div ref={hostRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
}
