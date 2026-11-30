import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Tactile 3D Button with an embedded Three.js WebGL scene (rotating faceted prism + reactive light particles)
 * that responds to pointer hover, parallax tilt, and press depth.
 */
export default function ThreeButton({
  href,
  onClick,
  children,
  className = '',
  variant = 'primary', // 'primary' | 'glass'
  type = 'button',
  ariaLabel,
  ...rest
}) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const stateRef = useRef({
    hovered: false,
    pressed: false,
    pointerX: 0,
    pointerY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return undefined;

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

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 3, 0.1, 50);
    camera.position.set(0, 0, 4.2);

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(
      variant === 'primary' ? 0xfff3e6 : 0x38bdf8,
      1.8
    );
    keyLight.position.set(2.5, 2.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xfd933f, 1.3);
    rimLight.position.set(-2.5, -1.5, 2.5);
    scene.add(rimLight);

    // 3D Faceted Prism Emblem
    const prismGroup = new THREE.Group();
    const coreGeo = new THREE.OctahedronGeometry(0.46, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: variant === 'primary' ? 0xffffff : 0x00254c,
      emissive: variant === 'primary' ? 0xfd933f : 0x0f3b6c,
      emissiveIntensity: variant === 'primary' ? 0.35 : 0.22,
      roughness: 0.22,
      metalness: 0.55,
      transparent: true,
      opacity: variant === 'primary' ? 0.36 : 0.24,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);

    const wireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.62, 0));
    const wireMat = new THREE.LineBasicMaterial({
      color: variant === 'primary' ? 0xffffff : 0xfd933f,
      transparent: true,
      opacity: variant === 'primary' ? 0.52 : 0.42,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);

    prismGroup.add(coreMesh);
    prismGroup.add(wireMesh);
    prismGroup.position.set(-1.35, 0, 0);
    scene.add(prismGroup);

    // Subtle 3D Micro-Particles
    const particleCount = 18;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 4.4;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 1.4;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: variant === 'primary' ? 0xffffff : 0xfd933f,
      size: 0.065,
      transparent: true,
      opacity: variant === 'primary' ? 0.55 : 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const syncSize = () => {
      const rect = host.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      prismGroup.position.x = -Math.min(1.5, Math.max(0.85, (w / h) * 0.36));
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(host);

    let rafId = 0;
    let currentScale = 1;
    let currentRotSpeed = 0.012;
    const clock = new THREE.Clock();

    let isVisible = true;
    const animate = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const elapsed = clock.getElapsedTime();
      const s = stateRef.current;

      const targetSpeed = s.hovered ? 0.042 : 0.011;
      currentRotSpeed += (targetSpeed - currentRotSpeed) * 0.08;

      const targetScale = s.pressed ? 0.84 : s.hovered ? 1.18 : 1;
      currentScale += (targetScale - currentScale) * 0.12;

      prismGroup.rotation.y += currentRotSpeed;
      prismGroup.rotation.x =
        Math.sin(elapsed * 1.1) * 0.25 + s.pointerY * (s.hovered ? 0.55 : 0);
      prismGroup.rotation.z = s.pointerX * (s.hovered ? -0.35 : 0);
      prismGroup.scale.setScalar(currentScale);

      wireMesh.rotation.y -= currentRotSpeed * 0.6;
      coreMat.opacity = THREE.MathUtils.lerp(
        coreMat.opacity,
        s.hovered ? (variant === 'primary' ? 0.55 : 0.38) : variant === 'primary' ? 0.32 : 0.22,
        0.1
      );
      wireMat.opacity = THREE.MathUtils.lerp(
        wireMat.opacity,
        s.hovered ? 0.85 : 0.42,
        0.1
      );

      particles.rotation.y = Math.sin(elapsed * 0.4) * 0.12 + s.pointerX * 0.2;
      particles.position.y = Math.cos(elapsed * 0.8) * 0.05;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const nowVisible = Boolean(entries[0]?.isIntersecting);
        if (nowVisible === isVisible) return;
        isVisible = nowVisible;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(animate);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    io.observe(host);

    rafId = requestAnimationFrame(animate);

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
      ro.disconnect();
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [variant]);

  const handlePointerEnter = () => {
    stateRef.current.hovered = true;
  };

  const handlePointerLeave = () => {
    stateRef.current.hovered = false;
    stateRef.current.pressed = false;
    stateRef.current.pointerX = 0;
    stateRef.current.pointerY = 0;
  };

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stateRef.current.pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    stateRef.current.pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handlePointerDown = () => {
    stateRef.current.pressed = true;
  };

  const handlePointerUp = () => {
    stateRef.current.pressed = false;
  };

  const sharedClassName = `relative overflow-hidden ${className}`;
  const content = (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-85"
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  const pointerProps = {
    ref: hostRef,
    onPointerEnter: handlePointerEnter,
    onPointerLeave: handlePointerLeave,
    onPointerMove: handlePointerMove,
    onPointerDown: handlePointerDown,
    onPointerUp: handlePointerUp,
    className: sharedClassName,
  };

  if (href) {
    return (
      <a href={href} onClick={onClick} aria-label={ariaLabel} {...pointerProps} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} {...pointerProps} {...rest}>
      {content}
    </button>
  );
}
