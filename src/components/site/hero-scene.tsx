"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";

type Kind = "star" | "cloud" | "glasses" | "balloon";
type Item = { kind: Kind; color: string; x: number; y: number; s: number; rot?: number };

const INK = "#23264A";

const DESKTOP: Item[] = [
  { kind: "star", color: "#FFD966", x: 0.17, y: 0.15, s: 1.05, rot: -0.25 },
  { kind: "glasses", color: "#B7A3F7", x: 0.33, y: -0.05, s: 1 },
  { kind: "balloon", color: "#8FDDB9", x: 0.39, y: 0.2, s: 0.9 },
  { kind: "cloud", color: "#FFFFFF", x: 0.13, y: -0.27, s: 0.9 },
  { kind: "star", color: "#FF9EB5", x: 0.36, y: -0.27, s: 0.66, rot: 0.3 },
  { kind: "balloon", color: "#94C6FF", x: 0.03, y: 0.3, s: 0.62 },
  { kind: "star", color: "#94C6FF", x: 0.27, y: 0.36, s: 0.45, rot: 0.2 },
];

const MOBILE: Item[] = [
  { kind: "star", color: "#FFD966", x: -0.24, y: 0.215, s: 0.85, rot: -0.25 },
  { kind: "glasses", color: "#B7A3F7", x: 0.12, y: 0.25, s: 0.78 },
  { kind: "balloon", color: "#8FDDB9", x: 0.38, y: 0.34, s: 0.65 },
  { kind: "cloud", color: "#FFFFFF", x: -0.3, y: 0.37, s: 0.45 },
  { kind: "star", color: "#FF9EB5", x: 0.0, y: 0.37, s: 0.45, rot: 0.3 },
];

function roundedStar(outer = 1, inner = 0.5) {
  const pts = Array.from({ length: 10 }, (_, k) => {
    const a = Math.PI / 2 + (k * Math.PI) / 5;
    const r = k % 2 === 0 ? outer : inner;
    return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r);
  });
  const mid = (a: THREE.Vector2, b: THREE.Vector2) => a.clone().add(b).multiplyScalar(0.5);
  const shape = new THREE.Shape();
  const start = mid(pts[9], pts[0]);
  shape.moveTo(start.x, start.y);
  pts.forEach((p, k) => {
    const m = mid(p, pts[(k + 1) % 10]);
    shape.quadraticCurveTo(p.x, p.y, m.x, m.y);
  });
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.26,
    bevelSize: 0.14,
    bevelSegments: 8,
    curveSegments: 14,
  });
  geometry.center();
  return geometry;
}

function useGeometries() {
  return useMemo(() => {
    const sphere = new THREE.SphereGeometry(1, 40, 28);
    const eye = new THREE.SphereGeometry(1, 12, 10);
    const smile = new THREE.TorusGeometry(0.15, 0.035, 8, 24, Math.PI);
    const ring = new THREE.TorusGeometry(0.42, 0.11, 20, 56);
    const bridge = new THREE.TorusGeometry(0.17, 0.07, 12, 24, Math.PI);
    const lens = new THREE.CircleGeometry(0.42, 40);
    const knot = new THREE.ConeGeometry(0.11, 0.16, 16);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.78, 0),
      new THREE.Vector3(0.08, -1.15, 0),
      new THREE.Vector3(-0.06, -1.5, 0),
      new THREE.Vector3(0.05, -1.9, 0),
    ]);
    const string = new THREE.TubeGeometry(curve, 24, 0.014, 6, false);
    return { star: roundedStar(), sphere, eye, smile, ring, bridge, lens, knot, string };
  }, []);
}

type Geos = ReturnType<typeof useGeometries>;

function Clay({ color }: { color: string }) {
  return <meshStandardMaterial color={color} roughness={0.62} metalness={0} />;
}

function Face({ g, z, y = 0, spread = 0.2, size = 0.065 }: { g: Geos; z: number; y?: number; spread?: number; size?: number }) {
  return (
    <group position={[0, y, z]}>
      <mesh geometry={g.eye} position={[-spread, 0.06, 0]} scale={size}>
        <meshStandardMaterial color={INK} roughness={0.3} />
      </mesh>
      <mesh geometry={g.eye} position={[spread, 0.06, 0]} scale={size}>
        <meshStandardMaterial color={INK} roughness={0.3} />
      </mesh>
      <mesh geometry={g.smile} position={[0, -0.06, 0]} rotation={[0, 0, Math.PI]}>
        <meshStandardMaterial color={INK} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Shape({ kind, color, g }: { kind: Kind; color: string; g: Geos }) {
  if (kind === "star") {
    return (
      <group>
        <mesh geometry={g.star}>
          <Clay color={color} />
        </mesh>
        <Face g={g} z={0.4} y={-0.02} />
      </group>
    );
  }
  if (kind === "cloud") {
    const puffs: [number, number, number, number][] = [
      [-0.62, -0.05, 0, 0.44],
      [0, 0.18, 0, 0.62],
      [0.62, -0.05, 0, 0.46],
      [0.3, -0.18, 0.14, 0.42],
      [-0.3, -0.18, 0.14, 0.42],
    ];
    return (
      <group>
        {puffs.map(([x, y, z, r], i) => (
          <mesh key={i} geometry={g.sphere} position={[x, y, z]} scale={r}>
            <Clay color={color} />
          </mesh>
        ))}
        <Face g={g} z={0.6} y={0.02} spread={0.16} size={0.055} />
      </group>
    );
  }
  if (kind === "glasses") {
    return (
      <group>
        {[-0.55, 0.55].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh geometry={g.ring}>
              <Clay color={color} />
            </mesh>
            <mesh geometry={g.lens}>
              <meshStandardMaterial color="#D3E9FF" transparent opacity={0.45} roughness={0.1} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
        <mesh geometry={g.bridge} position={[0, 0.04, 0]}>
          <Clay color={color} />
        </mesh>
      </group>
    );
  }
  return (
    <group>
      <mesh geometry={g.sphere} scale={[0.6, 0.7, 0.6]}>
        <Clay color={color} />
      </mesh>
      <mesh geometry={g.knot} position={[0, -0.74, 0]} rotation={[Math.PI, 0, 0]}>
        <Clay color={color} />
      </mesh>
      <mesh geometry={g.string}>
        <meshStandardMaterial color={INK} roughness={0.8} />
      </mesh>
    </group>
  );
}

const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
};

function Floater({
  item,
  index,
  g,
  pointer,
}: {
  item: Item;
  index: number;
  g: Geos;
  pointer: RefObject<{ x: number; y: number }>;
}) {
  const ref = useRef<THREE.Group>(null);
  const hovered = useRef(false);
  const hoverAmount = useRef(0);
  const spin = useRef(0);
  const born = useRef<number | null>(null);
  const phase = useMemo(() => index * 1.7 + 0.4, [index]);
  const depth = 0.6 + (index % 3) * 0.35;

  useFrame((state, delta) => {
    const el = ref.current;
    if (!el) return;
    const { viewport, clock } = state;
    const t = clock.elapsedTime;
    if (born.current === null) born.current = t;
    const dt = Math.min(delta, 0.05);
    const unit = viewport.aspect > 1.1 ? Math.min(viewport.width, viewport.height * 1.6) * 0.075 : viewport.width * 0.13;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.2);
    const p = pointer.current;

    hoverAmount.current = THREE.MathUtils.damp(hoverAmount.current, hovered.current ? 1 : 0, 8, dt);
    const intro = easeOutBack(THREE.MathUtils.clamp((t - born.current - index * 0.12) / 0.9, 0, 1));
    el.scale.setScalar(item.s * unit * intro * (1 + hoverAmount.current * 0.18));

    el.position.x = item.x * viewport.width + p.x * depth * 0.25;
    el.position.y =
      item.y * viewport.height + Math.sin(t * 0.9 + phase) * unit * 0.14 + p.y * depth * 0.15 + scroll * viewport.height * 0.35 * depth;
    el.position.z = (index % 3) * 0.3;

    const targetY = (item.rot ?? 0) * 0.5 + Math.sin(t * 0.5 + phase) * 0.3 + p.x * 0.35 + spin.current;
    el.rotation.y = THREE.MathUtils.damp(el.rotation.y, targetY, 4, dt);
    el.rotation.x = THREE.MathUtils.damp(el.rotation.x, -p.y * 0.25 + Math.sin(t * 0.6 + phase) * 0.08, 4, dt);
    el.rotation.z = (item.rot ?? 0) + Math.sin(t * 0.7 + phase) * 0.08 + Math.sin(t * 18) * 0.12 * hoverAmount.current;
  });

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    hovered.current = true;
    document.body.style.cursor = "pointer";
  };
  const out = () => {
    hovered.current = false;
    document.body.style.cursor = "";
  };

  return (
    <group
      ref={ref}
      scale={0}
      onPointerOver={over}
      onPointerOut={out}
      onClick={(e) => {
        e.stopPropagation();
        spin.current += Math.PI * 2;
      }}
    >
      <Shape kind={item.kind} color={item.color} g={g} />
    </group>
  );
}

function Scene({ mobile, interactive }: { mobile: boolean; interactive: boolean }) {
  const g = useGeometries();
  const pointer = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const { gl } = useThree();

  useEffect(
    () => () => {
      Object.values(g).forEach((geo) => geo.dispose());
    },
    [g],
  );

  useEffect(() => {
    if (!interactive) return;
    const onMove = (event: PointerEvent) => {
      const rect = gl.domElement.getBoundingClientRect();
      target.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      target.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [gl, interactive]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    pointer.current.x = THREE.MathUtils.damp(pointer.current.x, target.current.x, 3, dt);
    pointer.current.y = THREE.MathUtils.damp(pointer.current.y, target.current.y, 3, dt);
  });

  const items = mobile ? MOBILE : DESKTOP;
  return (
    <>
      <ambientLight intensity={0.7} />
      <hemisphereLight args={["#ffffff", "#ffd6e0", 0.9]} />
      <directionalLight position={[4, 6, 5]} intensity={1.7} />
      <directionalLight position={[-5, -2, 3]} intensity={0.45} color="#d3e9ff" />
      {items.map((item, i) => (
        <Floater key={i} item={item} index={i} g={g} pointer={pointer} />
      ))}
    </>
  );
}

export default function HeroScene({ onReady }: { onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [mobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  const [interactive] = useState(() => window.matchMedia("(hover: hover) and (pointer: fine)").matches);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => {
      observer.disconnect();
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        flat
        dpr={mobile ? [1, 1.5] : [1, 1.75]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: mobile ? "low-power" : "high-performance" }}
        onCreated={() => onReady?.()}
      >
        <Scene mobile={mobile} interactive={interactive} />
      </Canvas>
    </div>
  );
}
