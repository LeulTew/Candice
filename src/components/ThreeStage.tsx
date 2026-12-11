import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface ThreeStageProps {
  model: 'trophy-heart' | 'mystery-box' | 'skull-monolith';
  className?: string;
  interactive?: boolean;
  shakeTrigger?: number;
}

const TEXTURE_SETS: Record<
  ThreeStageProps['model'],
  { albedo: string; normal: string; roughness?: string; repeat: number; iridescence: number }
> = {
  'trophy-heart': {
    albedo: 'textures/ruby-gold-albedo.webp',
    normal: 'textures/ruby-gold-normal.webp',
    roughness: 'textures/ruby-gold-roughness.webp',
    repeat: 2,
    iridescence: 0.45,
  },
  'mystery-box': {
    albedo: 'textures/velvet-holo-albedo.webp',
    normal: 'textures/velvet-holo-normal.webp',
    repeat: 3,
    iridescence: 0.85,
  },
  'skull-monolith': {
    albedo: 'textures/obsidian-vein-albedo.webp',
    normal: 'textures/obsidian-vein-normal.webp',
    repeat: 2,
    iridescence: 0.55,
  },
};

export function ThreeStage({ model, className = '', interactive = false, shakeTrigger = 0 }: ThreeStageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const shakeRef = useRef(0);

  useEffect(() => {
    if (shakeTrigger > 0) {
      shakeRef.current = 1.0;
    }
  }, [shakeTrigger]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth || 360, host.clientHeight || 360);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.35;
    host.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const scene = new THREE.Scene();
    scene.environment = envTex;
    scene.environmentIntensity = 1.45;

    const camera = new THREE.PerspectiveCamera(
      36,
      (host.clientWidth || 360) / (host.clientHeight || 360),
      0.1,
      50
    );
    camera.position.set(0, 0.32, 3.45);
    camera.lookAt(0, 0, 0);

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    const key = new THREE.DirectionalLight(0xfff5f5, 2.8);
    key.position.set(3, 4, 3);
    const rim = new THREE.DirectionalLight(0xf43f5e, 3.2);
    rim.position.set(-3, 1.5, -2);
    const fill = new THREE.PointLight(0x38bdf8, 4, 10);
    fill.position.set(2, -1.5, 2);
    scene.add(ambient, key, rim, fill);

    const group = new THREE.Group();
    scene.add(group);

    let disposed = false;
    const loadedTextures: THREE.Texture[] = [];
    const texLoader = new THREE.TextureLoader();
    const spec = TEXTURE_SETS[model];

    const loadTex = (path: string, isSRGB: boolean) => {
      const t = texLoader.load(`${import.meta.env.BASE_URL}${path}`);
      // glTF 2.0 UV convention requires flipY = false
      t.flipY = false;
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(spec.repeat, spec.repeat);
      t.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      loadedTextures.push(t);
      return t;
    };

    const albedoMap = loadTex(spec.albedo, true);
    const normalMap = loadTex(spec.normal, false);
    const roughnessMap = spec.roughness ? loadTex(spec.roughness, false) : undefined;

    const loader = new GLTFLoader();
    const url = `${import.meta.env.BASE_URL}models/${model}.glb`;

    loader.load(url, (gltf) => {
      if (disposed) return;
      const root = gltf.scene;
      root.traverse((obj) => {
        if (!(obj as THREE.Mesh).isMesh) return;
        const mesh = obj as THREE.Mesh;
        const std = mesh.material as THREE.MeshStandardMaterial;
        const matName = std?.name ?? '';
        const isPrimaryBody =
          matName.includes('ruby') || matName.includes('velvet') || matName.includes('lid') || matName.includes('obsidian');

        if (isPrimaryBody && mesh.geometry.attributes.uv) {
          const phys = new THREE.MeshPhysicalMaterial({
            map: albedoMap,
            normalMap,
            normalScale: new THREE.Vector2(0.85, 0.85),
            roughnessMap: roughnessMap ?? null,
            roughness: roughnessMap ? 0.85 : std.roughness,
            metalness: std.metalness,
            clearcoat: 1.0,
            clearcoatRoughness: 0.08,
            iridescence: spec.iridescence,
            emissive: std.emissive,
            emissiveIntensity: 0.35,
          });
          std.dispose();
          mesh.material = phys;
        }
      });

      const box = new THREE.Box3().setFromObject(root);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 1.42 / maxDim;
      root.scale.setScalar(scale);
      root.position.sub(center.multiplyScalar(scale));
      group.add(root);
    });

    let targetX = 0;
    let targetY = 0;
    let dragOffset = 0;
    let dragging = false;
    let lastX = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (interactive && dragging) {
        dragOffset += (e.clientX - lastX) * 0.015;
        lastX = e.clientX;
      }
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetY = nx * 0.5;
      targetX = ny * 0.28;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      dragging = true;
      lastX = e.clientX;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    if (interactive) {
      host.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointerup', onPointerUp);
    }

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 360;
      const h = host.clientHeight || 360;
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
        group.rotation.y += (elapsed * 0.6 + targetY + dragOffset - group.rotation.y) * 0.08;
        group.rotation.x += (targetX - group.rotation.x) * 0.08;
        const s = shakeRef.current;
        if (s > 0.01) {
          group.position.x = Math.sin(elapsed * 48) * 0.12 * s;
          group.rotation.z = Math.cos(elapsed * 42) * 0.14 * s;
          shakeRef.current *= 0.88;
        } else {
          group.position.x = 0;
          group.rotation.z = 0;
        }
        group.position.y = Math.sin(elapsed * 1.8) * 0.08;
      }
      renderer.render(scene, camera);
      if (!reduced) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      if (interactive) {
        host.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', onPointerUp);
      }
      window.removeEventListener('resize', onResize);
      loadedTextures.forEach((t) => t.dispose());
      envTex.dispose();
      pmrem.dispose();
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
  }, [model, interactive]);

  return <div ref={hostRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
}
