"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { PROJECTS } from "@/lib/data";
import { CURVE } from "./QuantumWorld";
import { worldState } from "./worldState";

/* ── Accent color mapping (CSS var string → hex) ── */
const ACCENT_HEX: Record<string, string> = {
  "var(--color-lavender)": "#c4b5fd",
  "var(--color-signal)": "#60a5fa",
  "var(--color-bio)": "#34d399",
  "var(--color-amber)": "#f59e0b",
  "var(--color-coral)": "#fb7185",
};
const FALLBACK = "#c4b5fd";

/* ═══════════════════ Common wrapper: float + spin + light + ring ═══════════════════ */
function ModelRig({
  seed,
  color,
  children,
}: {
  seed: number;
  color: string;
  children: React.ReactNode;
}) {
  const group = useRef<THREE.Group>(null);
  const baseY = useRef<number | null>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + seed * 3.1;
    if (group.current) {
      if (baseY.current === null) baseY.current = group.current.position.y;
      group.current.position.y = baseY.current + Math.sin(t + seed) * 0.25;
      group.current.rotation.y = t * 0.15;
    }
  });

  return (
    <group ref={group}>
      {children}
      <pointLight color={color} intensity={10} distance={12} />
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2, 0.008, 8, 90]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

/* ═══════════════════ 1. quantum-lab — mini quantum circuit ═══════════════════ */
function QuantumLabModel({ color }: { color: string }) {
  const gates = useRef<THREE.Group>(null);
  const bloch = useRef<THREE.Group>(null);
  const offsets = useMemo(() => [0, 0.6, 1.2, 1.8], []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (gates.current) {
      gates.current.children.forEach((g, i) => {
        g.position.x = ((t * 0.4 + offsets[i]) % 2.4) - 1.2;
      });
    }
    if (bloch.current) bloch.current.rotation.y = t * 0.8;
  });

  return (
    <group>
      {[-0.5, 0, 0.5].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <boxGeometry args={[2.4, 0.03, 0.03]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} />
        </mesh>
      ))}
      <group ref={gates}>
        {offsets.map((o, i) => (
          <mesh key={i} position={[0, [-0.5, 0, 0.5, 0][i], 0]}>
            <boxGeometry args={[0.22, 0.22, 0.22]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.1} />
          </mesh>
        ))}
      </group>
      <group ref={bloch} position={[0, 1.1, 0]}>
        <mesh>
          <sphereGeometry args={[0.45, 16, 12]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.35} />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <coneGeometry args={[0.08, 0.2, 8]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/* ═══════════════════ 2. frame2scene — scanning point cloud ═══════════════════ */
function Frame2SceneModel({ color }: { color: string }) {
  const points = useRef<THREE.Points>(null);
  const frustum = useRef<THREE.Group>(null);
  const geo = useMemo(() => {
    const count = 400;
    const pos = new Float32Array(count * 3);
    const p = 2,
      q = 3,
      R = 0.8,
      r = 0.28;
    for (let i = 0; i < count; i++) {
      // torus-knot parametric equations
      const a = (i / count) * Math.PI * 2 * p;
      const tx = (R + r * Math.cos((q * a) / p)) * Math.cos(a);
      const ty = (R + r * Math.cos((q * a) / p)) * Math.sin(a);
      const tz = r * Math.sin((q * a) / p);
      pos[i * 3] = tx;
      pos[i * 3 + 1] = ty;
      pos[i * 3 + 2] = tz;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (points.current) points.current.rotation.y = t * 0.3;
    if (frustum.current) {
      const a = t * 0.6;
      frustum.current.position.set(Math.cos(a) * 1.3, Math.sin(a * 0.7) * 0.5, Math.sin(a) * 1.3);
      frustum.current.lookAt(0, 0, 0);
    }
  });

  return (
    <group>
      <points ref={points} geometry={geo}>
        <pointsMaterial color={color} size={0.045} sizeAttenuation transparent opacity={0.85} />
      </points>
      <group ref={frustum}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.16, 0.4, 4]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.6} />
        </mesh>
      </group>
    </group>
  );
}

/* ═══════════════════ 3. qsecurex — lattice shield ═══════════════════ */
function QSecureXModel({ color }: { color: string }) {
  const key = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Group>(null);
  const ringB = useRef<THREE.Group>(null);
  const octas = useMemo(() => Array.from({ length: 8 }), []);
  const tetras = useMemo(() => Array.from({ length: 8 }), []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (key.current) key.current.rotation.z = Math.PI / 4;
    if (ringA.current) ringA.current.rotation.y = t * 0.35;
    if (ringB.current) ringB.current.rotation.y = -t * 0.5;
  });

  return (
    <group>
      <mesh ref={key} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.12, 0.12, 0.9, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.1} />
      </mesh>
      <group ref={ringA}>
        {octas.map((_, i) => {
          const a = (i / octas.length) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.4, 0, Math.sin(a) * 1.4]}>
              <octahedronGeometry args={[0.28, 0]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} flatShading />
            </mesh>
          );
        })}
      </group>
      <group ref={ringB}>
        {tetras.map((_, i) => {
          const a = (i / tetras.length) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.9, 0.15, Math.sin(a) * 1.9]}>
              <tetrahedronGeometry args={[0.16, 0]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} flatShading />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/* ═══════════════════ 4. qshield — layered shield ═══════════════════ */
function QShieldModel({ color }: { color: string }) {
  const shellA = useRef<THREE.Mesh>(null);
  const shellB = useRef<THREE.Mesh>(null);
  const shellC = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (shellA.current) shellA.current.rotation.y = t * 0.3;
    if (shellB.current) shellB.current.rotation.y = -t * 0.22;
    if (shellC.current) shellC.current.rotation.y = t * 0.16;
    if (core.current) core.current.scale.setScalar(1 + Math.sin(t * 2) * 0.15);
  });

  return (
    <group>
      <mesh ref={shellA}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.5} />
      </mesh>
      <mesh ref={shellB}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={shellC}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.2} />
      </mesh>
      <mesh ref={core}>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

/* ═══════════════════ 5. forkcast — voting orbit ═══════════════════ */
function ForkCastModel({ color }: { color: string }) {
  const orbiters = useRef<THREE.Group>(null);
  const N = 5;
  const phases = useMemo(() => Array.from({ length: N }, (_, i) => (i / N) * Math.PI * 2), []);
  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 2 * 3), 3));
    return g;
  }, []);
  const lineRef = useRef<THREE.LineSegments>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const attr = lineGeo.getAttribute("position") as THREE.BufferAttribute;
    if (orbiters.current) {
      orbiters.current.children.forEach((o, i) => {
        const a = t * 0.5 + phases[i];
        const x = Math.cos(a) * 1.5;
        const y = Math.sin(a * 0.6) * 0.4;
        const z = Math.sin(a) * 1.5;
        o.position.set(x, y, z);
        attr.setXYZ(i * 2, 0, 0, 0);
        attr.setXYZ(i * 2 + 1, x, y, z);
      });
      attr.needsUpdate = true;
    }
  });

  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.45, 24, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
      </mesh>
      <group ref={orbiters}>
        {phases.map((_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.18, 14, 14]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} />
          </mesh>
        ))}
      </group>
      <lineSegments ref={lineRef} geometry={lineGeo}>
        <lineBasicMaterial color={color} transparent opacity={0.35} />
      </lineSegments>
    </group>
  );
}

/* ═══════════════════ 6. quant-framework — candlestick chart ═══════════════════ */
function QuantFrameworkModel({ color }: { color: string }) {
  const bars = useRef<THREE.Group>(null);
  const N = 8;
  const heights = useMemo(
    () => Array.from({ length: N }, () => 0.4 + Math.random() * 1.2),
    []
  );
  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    return g;
  }, []);
  const lineObj = useMemo(
    () => new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.6 })),
    [lineGeo, color]
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (bars.current) {
      bars.current.children.forEach((b, i) => {
        const s = 1 + Math.sin(t * 0.6 + i * 0.7) * 0.15;
        b.scale.y = s;
        const mat = (b as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (mat) mat.emissiveIntensity = 0.8 + Math.sin(t * 1.4 + i) * 0.3;
      });
    }
    const attr = lineGeo.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < N; i++) {
      const x = (i - (N - 1) / 2) * 0.36;
      const y = heights[i] / 2 + 0.3 + Math.sin(t * 0.6 + i * 0.7) * 0.08;
      attr.setXYZ(i, x, y, 0);
    }
    attr.needsUpdate = true;
  });

  return (
    <group>
      <group ref={bars}>
        {heights.map((h, i) => (
          <mesh key={i} position={[(i - (N - 1) / 2) * 0.36, h / 2 - 0.5, 0]}>
            <boxGeometry args={[0.22, h, 0.22]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} />
          </mesh>
        ))}
      </group>
      <primitive object={lineObj} />
    </group>
  );
}

/* ═══════════════════ 7. neural-alphabet — neural net ═══════════════════ */
const NEURAL_LAYER_COUNTS = [4, 6, 4];
const NEURAL_LAYER_X = [-1, 0, 1];

function NeuralAlphabetModel({ color }: { color: string }) {
  const pulses = useRef<THREE.Group>(null);

  const nodePositions = useMemo(() => {
    return NEURAL_LAYER_COUNTS.map((count, li) =>
      Array.from({ length: count }, (_, i) => {
        const y = (i - (count - 1) / 2) * 0.28;
        return new THREE.Vector3(NEURAL_LAYER_X[li], y, 0);
      })
    );
  }, []);

  const lineGeo = useMemo(() => {
    const positions: number[] = [];
    for (let l = 0; l < nodePositions.length - 1; l++) {
      for (const a of nodePositions[l]) {
        for (const b of nodePositions[l + 1]) {
          positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(positions), 3));
    return g;
  }, [nodePositions]);

  const connections = useMemo(() => {
    const conns: [THREE.Vector3, THREE.Vector3][] = [];
    for (let l = 0; l < nodePositions.length - 1; l++) {
      for (const a of nodePositions[l]) {
        for (const b of nodePositions[l + 1]) {
          conns.push([a, b]);
        }
      }
    }
    return conns;
  }, [nodePositions]);

  const pulseAssign = useMemo(
    () => Array.from({ length: 3 }, () => Math.floor(Math.random() * connections.length)),
    [connections]
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (pulses.current) {
      pulses.current.children.forEach((p, i) => {
        const [a, b] = connections[pulseAssign[i]];
        const f = (t * 0.5 + i * 0.33) % 1;
        p.position.lerpVectors(a, b, f);
      });
    }
  });

  return (
    <group>
      {nodePositions.map((layer, li) =>
        layer.map((p, i) => (
          <mesh key={`${li}-${i}`} position={p}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
          </mesh>
        ))
      )}
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color={color} transparent opacity={0.15} />
      </lineSegments>
      <group ref={pulses}>
        {pulseAssign.map((_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.06, 10, 10]} />
            <meshBasicMaterial color={color} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ═══════════════════ 8. quize — quiz blocks ═══════════════════ */
function QuizeModel({ color }: { color: string }) {
  const torus = useRef<THREE.Mesh>(null);
  const cubes = useRef<THREE.Group>(null);
  const N = 4;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (torus.current) torus.current.rotation.z = t * 0.3;
    if (cubes.current) {
      cubes.current.children.forEach((c, i) => {
        const a = t * 0.4 + (i / N) * Math.PI * 2;
        c.position.set(Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0);
        const mat = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (mat) mat.emissiveIntensity = 0.7 + Math.sin(t * 2 + i * 1.8) * 0.5;
      });
    }
  });

  return (
    <group>
      <mesh ref={torus}>
        <torusGeometry args={[0.8, 0.18, 16, 48]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} />
      </mesh>
      <group ref={cubes}>
        {Array.from({ length: N }).map((_, i) => (
          <mesh key={i}>
            <boxGeometry args={[0.22, 0.22, 0.22]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ═══════════════════ 9. pipesight — pipe + ultrasound ═══════════════════ */
function PipeSightModel({ color }: { color: string }) {
  const rings = useRef<THREE.Group>(null);
  const N = 3;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (rings.current) {
      rings.current.children.forEach((r, i) => {
        const f = ((t * 0.35 + i / N) % 1);
        const scale = 0.4 + f * (1.3 - 0.4);
        r.scale.setScalar(scale);
        const mat = (r as THREE.Mesh).material as THREE.MeshBasicMaterial;
        if (mat) mat.opacity = 0.5 * (1 - f);
      });
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      <mesh>
        <cylinderGeometry args={[0.35, 0.35, 2.6, 24, 1, true]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.35, 0.35, 2.6, 24, 1, true]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.4} />
      </mesh>
      <group ref={rings}>
        {Array.from({ length: N }).map((_, i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1, 0.02, 8, 48]} />
            <meshBasicMaterial color={color} transparent opacity={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ═══════════════════ Chapter anchor: syncs a model to the DOM-measured camera position ═══════════════════ */
function ChapterAnchor({
  index,
  side,
  fallbackU,
  children,
}: {
  index: number;
  side: number;
  fallbackU: number;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  const v = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const u = worldState.chapterU[index] ?? fallbackU;
    CURVE.getPoint(THREE.MathUtils.clamp(u, 0, 1), v);
    if (ref.current) ref.current.position.set(side * 3.4, 0.4, v.z - 8);
  });

  return <group ref={ref}>{children}</group>;
}

/* ═══════════════════ Model dispatcher ═══════════════════ */
function ProjectModel({ id, color }: { id: string; color: string }) {
  switch (id) {
    case "quantum-lab":
      return <QuantumLabModel color={color} />;
    case "frame2scene":
      return <Frame2SceneModel color={color} />;
    case "qsecurex":
      return <QSecureXModel color={color} />;
    case "qshield":
      return <QShieldModel color={color} />;
    case "forkcast":
      return <ForkCastModel color={color} />;
    case "quant-framework":
      return <QuantFrameworkModel color={color} />;
    case "neural-alphabet":
      return <NeuralAlphabetModel color={color} />;
    case "quize":
      return <QuizeModel color={color} />;
    case "pipesight":
      return <PipeSightModel color={color} />;
    default:
      return <QShieldModel color={color} />;
  }
}

/* ═══════════════════ Root: positions models along the corridor ═══════════════════ */
export function ProjectModels() {
  // One custom 3D model per project, floating opposite its info card.
  // fallbackU is used until the DOM-measured chapterU for this index is available.
  const nodes = useMemo(() => {
    const N = PROJECTS.length;
    return PROJECTS.map((p, i) => {
      const fallbackU = (3 + (i + 0.5) / (N + 0.5)) / 7;
      const side = i % 2 === 0 ? 1 : -1;
      return {
        id: p.id,
        fallbackU,
        side,
        color: ACCENT_HEX[p.accentColor] ?? FALLBACK,
        seed: i,
      };
    });
  }, []);

  return (
    <group>
      {nodes.map((n, i) => (
        <ChapterAnchor key={n.id} index={i} side={n.side} fallbackU={n.fallbackU}>
          <ModelRig seed={n.seed} color={n.color}>
            <ProjectModel id={n.id} color={n.color} />
          </ModelRig>
        </ChapterAnchor>
      ))}
    </group>
  );
}
