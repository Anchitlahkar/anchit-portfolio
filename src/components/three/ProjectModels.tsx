"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { PROJECTS } from "@/lib/data";
import { CURVE } from "./QuantumWorld";
import { projectU } from "./worldState";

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

/* ═══════════════════ 7. carbonsense — planet twin ═══════════════════ */
function CarbonSenseModel({ color }: { color: string }) {
  const planet = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Group>(null);
  const satellite = useRef<THREE.Mesh>(null);
  const N = 80;

  const ringGeo = useMemo(() => {
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * 1.7;
      pos[i * 3 + 1] = 0;
      pos[i * 3 + 2] = Math.sin(a) * 1.7;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (planet.current) planet.current.rotation.y = t * 0.15;
    if (ring.current) ring.current.rotation.y = t * 0.25;
    if (satellite.current) {
      const a = t * 0.9;
      satellite.current.position.set(Math.cos(a) * 1.35, 0, Math.sin(a) * 1.35);
    }
  });

  return (
    <group>
      <mesh ref={planet}>
        <sphereGeometry args={[0.85, 32, 32]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} roughness={0.4} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.87, 24, 24]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.22} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.05, 24, 24]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <group ref={ring} rotation={[0.4, 0, 0]}>
        <points geometry={ringGeo}>
          <pointsMaterial color={color} size={0.04} transparent opacity={0.7} sizeAttenuation />
        </points>
      </group>
      <mesh ref={satellite}>
        <boxGeometry args={[0.12, 0.12, 0.12]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ═══════════════════ 8. alpha-forge — intelligence funnel ═══════════════════ */
function AlphaForgeModel({ color }: { color: string }) {
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const stream = useRef<THREE.Points>(null);
  const N = 36;

  const streamGeo = useMemo(() => {
    const pos = new Float32Array(N * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (ringA.current) ringA.current.rotation.z = t * 0.4;
    if (ringB.current) ringB.current.rotation.z = -t * 0.4;
    if (ringC.current) ringC.current.rotation.z = t * 0.4;
    if (core.current) {
      const mat = core.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.8 + Math.sin(t * 2.5) * 0.4;
    }
    if (stream.current) {
      const attr = stream.current.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < N; i++) {
        const f = ((t * 0.3 + i / N) % 1);
        const y = 1.3 - f * 2.2;
        const radius = 1.0 * (1 - f) + 0.15;
        const angle = f * 12 + i;
        attr.setXYZ(i, Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group>
      <mesh ref={ringA} position={[0, 0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1, 0.02, 8, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} />
      </mesh>
      <mesh ref={ringB} position={[0, 0.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.75, 0.02, 8, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>
      <mesh ref={ringC} position={[0, -0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.45, 0.02, 8, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.7} />
      </mesh>
      <points ref={stream} geometry={streamGeo}>
        <pointsMaterial color={color} size={0.05} transparent opacity={0.8} sizeAttenuation />
      </points>
      <mesh ref={core} position={[0, -0.55, 0]}>
        <octahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} flatShading />
      </mesh>
    </group>
  );
}

/* ═══════════════════ 9. dreams-creation — building blocks ═══════════════════ */
function DreamsCreationModel({ color }: { color: string }) {
  const boxes = useRef<THREE.Group>(null);
  const stars = useRef<THREE.Group>(null);
  const baseY = useMemo(() => [-0.4, 0.1, 0.55], []);
  const sizes = useMemo(() => [0.55, 0.45, 0.35], []);
  const rotY = useMemo(() => [0.3, -0.2, 0.45], []);
  const phases = useMemo(() => [0, 1.4, 2.8], []);
  const starPhases = useMemo(() => [0, 1.2, 2.4, 3.6], []);
  const starHeights = useMemo(() => [0.3, -0.2, 0.6, 0.1], []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (boxes.current) {
      boxes.current.children.forEach((b, i) => {
        b.position.y = baseY[i] + Math.sin(t + phases[i]) * 0.04;
        b.rotation.y = rotY[i] + t * 0.15;
      });
    }
    if (stars.current) {
      stars.current.children.forEach((s, i) => {
        const a = t * 0.5 + starPhases[i];
        s.position.set(Math.cos(a) * 1.3, starHeights[i], Math.sin(a) * 1.3);
      });
    }
  });

  return (
    <group>
      <group ref={boxes}>
        {sizes.map((s, i) => (
          <mesh key={i} position={[0, baseY[i], 0]} rotation={[0, rotY[i], 0]}>
            <boxGeometry args={[s, s, s]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} />
          </mesh>
        ))}
      </group>
      <group ref={stars}>
        {starPhases.map((_, i) => (
          <mesh key={i}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshBasicMaterial color={color} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ═══════════════════ Model dispatcher ═══════════════════ */
function ProjectModel({ id, color }: { id: string; color: string }) {
  switch (id) {
    case "carbonsense":
      return <CarbonSenseModel color={color} />;
    case "quantum-lab":
      return <QuantumLabModel color={color} />;
    case "qsecurex":
      return <QSecureXModel color={color} />;
    case "alpha-forge":
      return <AlphaForgeModel color={color} />;
    case "frame2scene":
      return <Frame2SceneModel color={color} />;
    case "forkcast":
      return <ForkCastModel color={color} />;
    case "dreams-creation":
      return <DreamsCreationModel color={color} />;
    case "qshield":
      return <QShieldModel color={color} />;
    case "quant-framework":
      return <QuantFrameworkModel color={color} />;
    default:
      return <QShieldModel color={color} />;
  }
}

/* ═══════════════════ Root: positions models along the corridor ═══════════════════ */
export function ProjectModels() {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  // One custom 3D model per project, floating opposite its info card.
  // Static positions computed once — the project station swaps the *card*, not these models.
  const nodes = useMemo(() => {
    return PROJECTS.map((p, i) => {
      const side = i % 2 === 0 ? 1 : -1;
      const u = projectU(i, PROJECTS.length);
      const pos = CURVE.getPoint(u);
      pos.z -= 8;
      pos.x = isMobile ? 0 : side * 3.4;
      pos.y = isMobile ? 2.3 : 0.4;
      return {
        id: p.id,
        pos,
        color: ACCENT_HEX[p.accentColor] ?? FALLBACK,
        seed: i,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  return (
    <group>
      {nodes.map((n) => (
        <group key={n.id} position={n.pos} scale={isMobile ? 0.8 : 1}>
          <ModelRig seed={n.seed} color={n.color}>
            <ProjectModel id={n.id} color={n.color} />
          </ModelRig>
        </group>
      ))}
    </group>
  );
}
