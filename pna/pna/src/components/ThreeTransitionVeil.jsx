import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Three.js 3D Startup Transition Veil
 * Renders an architectural 3D prism, counter-rotating orbital ledger rings,
 * and floating particles during the initial website startup sequence.
 */
export default function ThreeTransitionVeil({ fading = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 6.5);

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);

    const navyLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    navyLight.position.set(-4, 3, 5);
    scene.add(navyLight);

    const amberLight = new THREE.DirectionalLight(0xfd933f, 2.0);
    amberLight.position.set(4, -2, 5);
    scene.add(amberLight);

    const group = new THREE.Group();
    scene.add(group);

    // Outer orbital ring (compact radius so it stays framed cleanly on mobile & desktop)
    const ringGeo = new THREE.TorusGeometry(1.5, 0.022, 16, 96);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xfd933f,
      emissive: 0xfd933f,
      emissiveIntensity: 0.45,
      metalness: 0.7,
      roughness: 0.2,
      transparent: true,
      opacity: 0.75,
    });
    const outerRing = new THREE.Mesh(ringGeo, ringMat);
    outerRing.rotation.x = Math.PI * 0.32;
    group.add(outerRing);

    // Secondary counter-tilted ring
    const innerRingGeo = new THREE.TorusGeometry(1.1, 0.016, 16, 80);
    const innerRingMat = new THREE.MeshStandardMaterial({
      color: 0x00254c,
      emissive: 0x0f3b6c,
      emissiveIntensity: 0.35,
      metalness: 0.65,
      roughness: 0.25,
      transparent: true,
      opacity: 0.65,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.y = Math.PI * 0.28;
    group.add(innerRing);

    // Faceted 3D Wireframe Prism
    const prismGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.82, 0));
    const prismMat = new THREE.LineBasicMaterial({
      color: 0x00254c,
      transparent: true,
      opacity: 0.35,
    });
    const prismWire = new THREE.LineSegments(prismGeo, prismMat);
    group.add(prismWire);

    // Floating 3D Dust Particles
    const count = 60;
    const pts = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pts[i * 3] = (Math.random() - 0.5) * 9;
      pts[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pts[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    const ptMat = new THREE.PointsMaterial({
      color: 0xfd933f,
      size: 0.055,
      transparent: true,
      opacity: 0.6,
    });
    const particleField = new THREE.Points(ptGeo, ptMat);
    scene.add(particleField);

    const handleResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      const aspect = w / h;
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      // Pull camera back on narrow portrait screens so the 3D rings never clip horizontally
      camera.position.z = aspect < 1 ? Math.max(7.2, 5.2 / Math.max(aspect, 0.45)) : 6.8;
      camera.updateProjectionMatrix();
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      outerRing.rotation.z = t * 0.65;
      outerRing.rotation.x = Math.PI * 0.32 + Math.sin(t * 0.8) * 0.15;
      innerRing.rotation.z = -t * 0.5;
      innerRing.rotation.y = Math.PI * 0.28 + Math.cos(t * 0.7) * 0.2;
      prismWire.rotation.y = t * 0.45;
      prismWire.rotation.x = t * 0.25;

      const targetScale = fading ? 1.22 : 1;
      group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

      particleField.rotation.y = t * 0.18;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      ringGeo.dispose();
      ringMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      prismGeo.dispose();
      prismMat.dispose();
      ptGeo.dispose();
      ptMat.dispose();
      renderer.dispose();
    };
  }, [fading]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full"
    />
  );
}
