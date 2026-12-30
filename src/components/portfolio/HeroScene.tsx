import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';

type Palette = { body: string; bezel: string; screen: string; accent: string; accentAlt: string; violet: string; line: string };
type Vec3 = [number, number, number];
const WINDOW_SIZE: Vec3 = [3.4, 2.3, 0.16];
const BROWSER_SIZE: Vec3 = [1.6, 1.15, 0.1];

function readPalette(): Palette {
  const css = getComputedStyle(document.documentElement);
  const get = (name: string) => css.getPropertyValue(name).trim();
  return {
    body: get('--scene-body'),
    bezel: get('--scene-bezel'),
    screen: get('--scene-screen'),
    accent: get('--scene-accent'),
    accentAlt: get('--scene-accent-alt'),
    violet: get('--scene-violet'),
    line: get('--scene-line'),
  };
}

// The scene reads the same CSS tokens as the page, so it follows the active theme.
function usePalette() {
  const [palette, setPalette] = useState<Palette | null>(null);
  useEffect(() => {
    setPalette(readPalette());
    const observer = new MutationObserver(() => setPalette(readPalette()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);
  return palette;
}

function Floating({ position, speed = 1, phase = 0, amplitude = 0.08, children }: { position: Vec3; speed?: number; phase?: number; amplitude?: number; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * speed + phase) * amplitude;
  });
  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  );
}

// Small local helpers keep the heavy @react-three/drei bundle out of this lazy chunk.
function SoftBox({ size, radius, children }: { size: Vec3; radius: number; children: ReactNode }) {
  const geometry = useMemo(() => new RoundedBoxGeometry(size[0], size[1], size[2], 4, radius), [size, radius]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry}>{children}</mesh>;
}

function DashedLink({ to, color }: { to: Vec3; color: string }) {
  const line = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(...to)]);
    const object = new THREE.Line(geometry, new THREE.LineDashedMaterial({ color, dashSize: 0.1, gapSize: 0.1, transparent: true, opacity: 0.55 }));
    object.computeLineDistances();
    return object;
  }, [to, color]);
  useEffect(
    () => () => {
      line.geometry.dispose();
      (line.material as THREE.Material).dispose();
    },
    [line],
  );
  return <primitive object={line} />;
}

const codeRows: [number, number, keyof Palette][] = [
  [0, 0.9, 'accent'],
  [0.25, 1.35, 'accentAlt'],
  [0.25, 0.8, 'violet'],
  [0.5, 1.5, 'accent'],
  [0.25, 1.05, 'accentAlt'],
  [0, 0.7, 'violet'],
];

function CodeWindow({ p }: { p: Palette }) {
  return (
    <group>
      <SoftBox size={WINDOW_SIZE} radius={0.12}>
        <meshStandardMaterial color={p.body} roughness={0.45} metalness={0.15} />
      </SoftBox>
      <mesh position={[0, -0.1, 0.085]}>
        <planeGeometry args={[3.14, 1.9]} />
        <meshBasicMaterial color={p.screen} toneMapped={false} />
      </mesh>
      {[p.violet, p.accentAlt, p.accent].map((color, i) => (
        <mesh key={color + i} position={[-1.4 + i * 0.16, 0.93, 0.09]}>
          <circleGeometry args={[0.046, 16]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      ))}
      {codeRows.map(([indent, width, color], i) => (
        <mesh key={i} position={[-1.38 + indent + width / 2, 0.52 - i * 0.26, 0.095]}>
          <planeGeometry args={[width, 0.085]} />
          <meshBasicMaterial color={p[color]} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function BrowserCard({ p }: { p: Palette }) {
  return (
    <group rotation={[0, -0.3, 0.04]}>
      <SoftBox size={BROWSER_SIZE} radius={0.09}>
        <meshStandardMaterial color={p.body} roughness={0.45} metalness={0.1} />
      </SoftBox>
      <mesh position={[0, 0.4, 0.056]}>
        <planeGeometry args={[1.46, 0.2]} />
        <meshBasicMaterial color={p.bezel} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.06, 0.056]}>
        <planeGeometry args={[1.36, 0.46]} />
        <meshBasicMaterial color={p.accent} toneMapped={false} />
      </mesh>
      {[-0.35, 0.35].map((x) => (
        <mesh key={x} position={[x, -0.34, 0.056]}>
          <planeGeometry args={[0.64, 0.26]} />
          <meshBasicMaterial color={p.accentAlt} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Database({ p }: { p: Palette }) {
  return (
    <group>
      {[0, 1, 2].map((i) => (
        <group key={i} position={[0, i * 0.3, 0]}>
          <mesh>
            <cylinderGeometry args={[0.46, 0.46, 0.22, 32]} />
            <meshStandardMaterial color={p.body} roughness={0.45} metalness={0.15} />
          </mesh>
          <mesh position={[0, 0.112, 0]}>
            <cylinderGeometry args={[0.462, 0.462, 0.03, 32]} />
            <meshBasicMaterial color={i === 1 ? p.violet : p.accentAlt} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Cloud({ p }: { p: Palette }) {
  const puffs: [Vec3, number][] = [
    [[0, 0, 0], 0.34],
    [[0.38, -0.08, 0], 0.27],
    [[-0.38, -0.09, 0], 0.25],
    [[0.04, 0.22, 0], 0.26],
  ];
  return (
    <group>
      {puffs.map(([position, radius], i) => (
        <mesh key={i} position={position}>
          <sphereGeometry args={[radius, 24, 16]} />
          <meshStandardMaterial color={p.accentAlt} roughness={0.5} metalness={0.05} />
        </mesh>
      ))}
    </group>
  );
}

function Component({ p }: { p: Palette }) {
  const ref = useRef<THREE.Group>(null);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(0.8, 0.8, 0.8)), []);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * 0.5;
  });
  return (
    <group ref={ref} rotation={[0.4, 0.5, 0]}>
      <mesh>
        <boxGeometry args={[0.62, 0.62, 0.62]} />
        <meshStandardMaterial color={p.violet} roughness={0.4} metalness={0.2} transparent opacity={0.9} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={p.line} transparent opacity={0.8} />
      </lineSegments>
    </group>
  );
}

function Packet({ from, to, speed, offset, color }: { from: Vec3; to: Vec3; speed: number; offset: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (clock.elapsedTime * speed + offset) % 1;
    ref.current.position.set(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, from[2] + (to[2] - from[2]) * t);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.06, 12, 12]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

const anchors = {
  cloud: [-2.1, 1.35, 0.3] as Vec3,
  browser: [2.0, 1.1, 0.6] as Vec3,
  database: [-2.0, -1.55, 0.4] as Vec3,
  component: [2.05, -1.35, 0.5] as Vec3,
};

function Workspace({ palette }: { palette: Palette }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ pointer, clock }, rawDelta) => {
    if (!group.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const sway = Math.sin(clock.elapsedTime * 0.35) * 0.16;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, sway + pointer.x * 0.28, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -0.06 - pointer.y * 0.16, 3, delta);
  });
  const center: Vec3 = [0, 0, 0];
  const links: [Vec3, string][] = [
    [anchors.cloud, palette.accentAlt],
    [anchors.browser, palette.accent],
    [anchors.database, palette.violet],
    [anchors.component, palette.accent],
  ];
  return (
    <group ref={group} scale={0.88}>
      {links.map(([to, color], i) => (
        <group key={i}>
          <DashedLink to={to} color={palette.line} />
          <Packet from={center} to={to} speed={0.16 + i * 0.03} offset={i * 0.27} color={color} />
        </group>
      ))}
      <Floating position={[0, 0, 0]} speed={0.8} amplitude={0.07}>
        <CodeWindow p={palette} />
      </Floating>
      <Floating position={anchors.browser} speed={1.1} phase={1.2}>
        <BrowserCard p={palette} />
      </Floating>
      <Floating position={anchors.cloud} speed={0.9} phase={2.4} amplitude={0.1}>
        <Cloud p={palette} />
      </Floating>
      <Floating position={anchors.database} speed={1} phase={3.6}>
        <Database p={palette} />
      </Floating>
      <Floating position={anchors.component} speed={1.2} phase={4.8}>
        <Component p={palette} />
      </Floating>
    </group>
  );
}

export default function HeroScene({ active, onReady, onError }: { active: boolean; onReady: () => void; onError: () => void }) {
  const palette = usePalette();
  return (
    <div className="scene-canvas" aria-hidden="true">
      {palette && (
        <Canvas
          dpr={[1, 1.75]}
          frameloop={active ? 'always' : 'demand'}
          camera={{ position: [0, 0, 8], fov: 36 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault();
              onError();
            });
            onReady();
          }}
        >
          <ambientLight intensity={1.1} />
          <directionalLight position={[3, 4, 5]} intensity={2.2} />
          <pointLight position={[-4, -2, 3]} intensity={12} color={palette.accentAlt} />
          <Workspace palette={palette} />
        </Canvas>
      )}
    </div>
  );
}
