import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
function Structure({ palette, reduced }: { palette: { silver: string; accent: string; blue: string }; reduced: boolean }) {
 const group = useRef<THREE.Group>(null); const spin = useRef(0);
 const curves = useMemo(() => Array.from({ length: 3 }, (_, i) => {
  const points = Array.from({ length: 80 }, (_, j) => { const a = j / 80 * Math.PI * 2; const x = Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.48) * 1.58; const y = Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), 0.48) * 1.58; return new THREE.Vector3(x, y, Math.sin(a * 2 + i) * 0.13); });
  return new THREE.CatmullRomCurve3(points, true);
 }), []);
 useFrame(({ pointer }, rawDelta) => { if (!group.current || reduced) return; const dt = Math.min(rawDelta, 0.05); spin.current += dt * 0.08; group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, spin.current + pointer.x * 0.13, 2, dt); group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, 0.4 + pointer.y * 0.08, 2, dt); });
 const nodes = useMemo(() => { const geo = new THREE.IcosahedronGeometry(1.15, 0); const pos = geo.getAttribute('position'); const unique = new Map<string, [number, number, number]>(); for(let i=0;i<pos.count;i++){const point: [number,number,number]=[pos.getX(i),pos.getY(i),pos.getZ(i)];unique.set(point.join(','),point);} geo.dispose(); return [...unique.values()]; }, []);
 return <group ref={group} rotation={[0.4, 0.45, -0.3]}>
  {curves.map((curve, i) => <group key={i} rotation={[i === 1 ? Math.PI/2 : 0, i === 2 ? Math.PI/2 : 0, 0]}><mesh><tubeGeometry args={[curve, 96, 0.14, 10, true]} /><meshPhysicalMaterial color={palette.silver} metalness={0.75} roughness={0.15} clearcoat={1} transparent opacity={0.67} side={THREE.DoubleSide} /></mesh><mesh><tubeGeometry args={[curve, 96, 0.018, 5, true]} /><meshStandardMaterial color={i === 1 ? palette.accent : palette.silver} metalness={0.9} roughness={0.15} /></mesh></group>)}
  <mesh><icosahedronGeometry args={[1.15, 0]} /><meshPhysicalMaterial color={palette.blue} transparent opacity={0.12} roughness={0.2} metalness={0.4} side={THREE.DoubleSide} depthWrite={false} /></mesh>
  <mesh><icosahedronGeometry args={[1.15, 0]} /><meshBasicMaterial color={palette.silver} wireframe transparent opacity={0.43} /></mesh>
  {nodes.map((pos,i) => <mesh position={pos} key={i}><sphereGeometry args={[0.04, 8, 8]} /><meshStandardMaterial color={i%3 === 0 ? palette.accent : palette.silver} metalness={0.8} roughness={0.25} /></mesh>)}
 </group>;
}
export default function HeroScene() {
 const [palette, setPalette] = useState<{ silver: string; accent: string; blue: string } | null>(null); const [reduced, setReduced] = useState(false); const [visible, setVisible] = useState(true); const host = useRef<HTMLDivElement>(null);
 useEffect(() => { const css = getComputedStyle(document.documentElement); setPalette({ silver: css.getPropertyValue('--scene-silver').trim(), accent: css.getPropertyValue('--scene-accent').trim(), blue: css.getPropertyValue('--scene-blue').trim() }); setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches); const el = host.current; if (!el) return; const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting))); observer.observe(el); return () => observer.disconnect(); }, []);
 return <div ref={host} className="scene-canvas" aria-hidden="true">{palette && <Canvas dpr={1} frameloop={!visible || reduced ? 'demand' : 'always'} camera={{ position: [0, 0, 6.4], fov: 38 }} gl={{ alpha: true, antialias: true }}><ambientLight intensity={0.8} /><directionalLight position={[2,4,5]} intensity={3} /><Suspense fallback={null}><Environment resolution={64}><Lightformer intensity={3} position={[0,4,2]} scale={[8,4,1]} /><Lightformer intensity={2} color={palette.accent} position={[-4,0,1]} rotation-y={Math.PI/2} scale={[4,6,1]} /><Lightformer intensity={3} color={palette.blue} position={[4,-2,1]} rotation-y={-Math.PI/2} scale={[5,6,1]} /></Environment><Structure palette={palette} reduced={reduced} /></Suspense></Canvas>}</div>;
}
