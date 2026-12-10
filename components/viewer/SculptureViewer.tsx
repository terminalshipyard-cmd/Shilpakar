'use client';

import {
  Component,
  Suspense,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { Canvas } from '@react-three/fiber';
import { Bounds, Center, ContactShadows, OrbitControls, useGLTF } from '@react-three/drei';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ViewerErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to the still photo if WebGL or GLB loading fails.
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function SculptureModel({ modelPath }: { modelPath: string }) {
  const { scene } = useGLTF(modelPath);

  return (
    <Bounds fit clip observe margin={1.18}>
      <Center>
        <primitive object={scene} />
      </Center>
    </Bounds>
  );
}

function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

export interface SculptureViewerProps {
  modelPath: string;
  ariaLabel: string;
  fallback: ReactNode;
}

export default function SculptureViewer({
  modelPath,
  ariaLabel,
  fallback,
}: SculptureViewerProps) {
  const [webglReady, setWebglReady] = useState<boolean | null>(null);

  useEffect(() => {
    setWebglReady(supportsWebGL());
  }, []);

  if (webglReady === false) {
    return <>{fallback}</>;
  }

  if (webglReady === null) {
    return <>{fallback}</>;
  }

  return (
    <ViewerErrorBoundary fallback={fallback}>
      <div
        className="relative w-[270px] h-[340px] sm:w-[340px] sm:h-[415px] lg:w-[380px] lg:h-[470px]"
        role="region"
        aria-label={ariaLabel}
      >
        <Suspense fallback={fallback}>
          <Canvas
            dpr={[1, 2]}
            gl={{ alpha: true, antialias: true }}
            camera={{ position: [0, 0.25, 3.2], fov: 35 }}
            style={{ background: 'transparent' }}
          >
            {/* Soft studio lighting rig without external network HDR dependencies */}
            <ambientLight intensity={0.85} />
            <hemisphereLight
              args={['#FAF6F0', '#8B6B4A', 0.7]}
              position={[0, 4, 0]}
            />
            <directionalLight
              position={[3, 4.5, 4]}
              intensity={1.35}
              color="#FFF8EC"
            />
            <directionalLight
              position={[-3, 2, -2]}
              intensity={0.55}
              color="#E4DACB"
            />

            <SculptureModel modelPath={modelPath} />

            <ContactShadows
              position={[0, -1.15, 0]}
              opacity={0.32}
              scale={4.5}
              blur={2.4}
              far={2.5}
              color="#2B2927"
            />

            <OrbitControls
              enablePan={false}
              enableZoom={true}
              minDistance={2.0}
              maxDistance={4.8}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 1.85}
              autoRotate={false}
            />
          </Canvas>
        </Suspense>
      </div>
    </ViewerErrorBoundary>
  );
}
