"use client";

import { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { worldState, projectU } from "./worldState";
import { ProjectModels } from "./ProjectModels";
import { PROJECTS } from "@/lib/data";

/* ── Palette (hex mirrors of the CSS design tokens) ── */
const C = {
  void: "#050709",
  lavender: "#c4b5fd",
  signal: "#60a5fa",
  bio: "#34d399",
  amber: "#f59e0b",
  coral: "#fb7185",
  white: "#e2e8f0",
};

export const ACCENT_HEX: Record<string, string> = {
  "var(--color-lavender)": C.lavender,
  "var(--color-signal)": C.signal,
  "var(--color-bio)": C.bio,
  "var(--color-amber)": C.amber,
  "var(--color-coral)": C.coral,
};

/* ── Camera journey: one waypoint per section boundary ── */
const WAYPOINTS = [
  new THREE.Vector3(0, 0, 8), // 0 origin — facing the quantum core
  new THREE.Vector3(0, 1.5, -8), // 1 identity
  new THREE.Vector3(7, 2, -22), // 2 domains
  new THREE.Vector3(0, 0.5, -34), // 3 projects corridor entry — straight line
  new THREE.Vector3(0, 0.5, -178), // 4 corridor exit — long, so scroll speed matches other zones
  new THREE.Vector3(0, 3, -206), // 5 research helix
  new THREE.Vector3(-7, 1, -222), // 6 education lattice
  new THREE.Vector3(0, 0, -240), // 7 transmission
];
export const CURVE = new THREE.CatmullRomCurve3(WAYPOINTS, false, "catmullrom", 0.4);

/* ═══════════════════ Camera rig ═══════════════════ */
function CameraRig() {
  const smooth = useRef(0);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const ahead = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera }, dt) => {
    const k = 1 - Math.exp(-2.6 * Math.min(dt, 0.1) * 10);
    // While the project station is on screen the camera parks exactly at the
    // current project. The moment it leaves view, scroll takes over again.
    const locked = worldState.stationLock;
    const stationU = projectU(worldState.projectIndex, worldState.projectCount);
    const desired = locked ? stationU : worldState.target;
    // Slower, longer flight between projects so the travel is felt.
    smooth.current += (desired - smooth.current) * k * (locked ? 0.12 : 0.35);
    const u = THREE.MathUtils.clamp(smooth.current, 0, 1);

    CURVE.getPoint(u, pos);
    CURVE.getPoint(Math.min(u + 0.045, 1), ahead);

    camera.position.set(
      pos.x + worldState.pointerX * 0.6,
      pos.y + worldState.pointerY * 0.4,
      pos.z
    );
    camera.lookAt(ahead.x, ahead.y, ahead.z);
  });
  return null;
}

/* ═══════════════════ Starfield ═══════════════════ */
function Starfield({ count = 3200 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [C.lavender, C.signal, C.white, C.bio].map(
      (h) => new THREE.Color(h)
    );
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 90;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 2] = 18 - Math.random() * 300;
      const c = palette[Math.floor(Math.random() * palette.length)];
      const dim = 0.35 + Math.random() * 0.65;
      col[i * 3] = c.r * dim;
      col[i * 3 + 1] = c.g * dim;
      col[i * 3 + 2] = c.b * dim;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = clock.elapsedTime * 0.008;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        size={0.07}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ═══════════════════ Quantum core (origin) ═══════════════════ */
function QuantumCore({ mobile = false }: { mobile?: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);
  const electrons = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Points>(null);

  const shellGeo = useMemo(() => {
    const count = 800;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const v = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      )
        .normalize()
        .multiplyScalar(2.2 + (Math.random() - 0.5) * 0.25);
      pos[i * 3] = v.x;
      pos[i * 3 + 1] = v.y;
      pos[i * 3 + 2] = v.z;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (group.current) group.current.rotation.y = t * 0.12;
    if (ringA.current) ringA.current.rotation.z = t * 0.4;
    if (ringB.current) ringB.current.rotation.x = t * 0.3;
    if (ringC.current) ringC.current.rotation.y = t * 0.5;
    if (electrons.current) {
      electrons.current.children.forEach((e, i) => {
        const a = t * (0.6 + i * 0.13) + i * 2.4;
        const r = 3.1 + (i % 3) * 0.5;
        e.position.set(
          Math.cos(a) * r,
          Math.sin(a * 1.3) * 1.2,
          Math.sin(a) * r
        );
      });
    }
    if (shell.current) {
      shell.current.rotation.y = t * 0.1;
      const s = 1 + Math.sin(t * 0.9) * 0.05;
      shell.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={group} position={mobile ? [0, 3.6, -10] : [5.5, 0.8, -6]} scale={mobile ? 0.65 : 1}>
      {/* nucleus */}
      <mesh>
        <sphereGeometry args={[1.15, 48, 48]} />
        <meshStandardMaterial
          color={C.lavender}
          emissive={C.lavender}
          emissiveIntensity={0.9}
          roughness={0.15}
        />
      </mesh>
      {/* halo */}
      <mesh>
        <sphereGeometry args={[1.45, 32, 32]} />
        <meshBasicMaterial
          color={C.lavender}
          transparent
          opacity={0.1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* probability shell */}
      <points ref={shell} geometry={shellGeo}>
        <pointsMaterial
          size={0.035}
          color={C.lavender}
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
      {/* orbital rings */}
      <mesh ref={ringA} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[3.1, 0.015, 8, 120]} />
        <meshBasicMaterial color={C.lavender} transparent opacity={0.5} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[3.6, 0.012, 8, 120]} />
        <meshBasicMaterial color={C.signal} transparent opacity={0.4} />
      </mesh>
      <mesh ref={ringC} rotation={[Math.PI / 1.7, -Math.PI / 5, 0]}>
        <torusGeometry args={[4.1, 0.01, 8, 120]} />
        <meshBasicMaterial color={C.bio} transparent opacity={0.3} />
      </mesh>
      {/* electrons */}
      <group ref={electrons}>
        {Array.from({ length: 7 }).map((_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshBasicMaterial
              color={i % 2 ? C.signal : C.lavender}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
      <pointLight color={C.lavender} intensity={40} distance={30} />
    </group>
  );
}

/* ═══════════════════ Bloch sphere (identity) ═══════════════════ */
function BlochSphere() {
  const arrow = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (arrow.current) {
      arrow.current.rotation.z = 0.6;
      arrow.current.rotation.y = t * 0.9; // precession
    }
  });
  return (
    <group position={[-4, 2.5, -15]} rotation={[0.2, 0.4, 0]}>
      <mesh>
        <sphereGeometry args={[1.7, 20, 14]} />
        <meshBasicMaterial
          color={C.signal}
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.7, 0.012, 8, 80]} />
        <meshBasicMaterial color={C.signal} transparent opacity={0.5} />
      </mesh>
      {/* state vector */}
      <group ref={arrow}>
        <mesh position={[0, 0.75, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 1.5, 8]} />
          <meshBasicMaterial color={C.lavender} toneMapped={false} />
        </mesh>
        <mesh position={[0, 1.6, 0]}>
          <coneGeometry args={[0.09, 0.28, 12]} />
          <meshBasicMaterial color={C.lavender} toneMapped={false} />
        </mesh>
      </group>
      {/* poles */}
      {[1.7, -1.7].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshBasicMaterial color={C.white} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/* ═══════════════════ Domain orbs ═══════════════════ */
function DomainOrbs() {
  const group = useRef<THREE.Group>(null);
  const colors = [C.lavender, C.bio, C.signal, C.amber];
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (!group.current) return;
    group.current.children.forEach((orb, i) => {
      const a = t * 0.35 + (i * Math.PI) / 2;
      orb.position.set(Math.cos(a) * 2.6, Math.sin(t * 0.5 + i) * 0.8, Math.sin(a) * 2.6);
    });
  });
  return (
    <group position={[2, 1, -29]}>
      <group ref={group}>
        {colors.map((c, i) => (
          <mesh key={i}>
            <icosahedronGeometry args={[0.42, 1]} />
            <meshStandardMaterial
              color={c}
              emissive={c}
              emissiveIntensity={0.9}
              roughness={0.3}
              flatShading
            />
          </mesh>
        ))}
      </group>
      {/* faint connective ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.6, 0.008, 8, 90]} />
        <meshBasicMaterial color={C.white} transparent opacity={0.15} />
      </mesh>
      <pointLight color={C.signal} intensity={14} distance={16} />
    </group>
  );
}

/* ═══════════════════ Protein helix (research) ═══════════════════ */
function ProteinHelix() {
  const group = useRef<THREE.Group>(null);
  const N = 34;
  const { spheresA, spheresB, rungs } = useMemo(() => {
    const A: THREE.Vector3[] = [];
    const B: THREE.Vector3[] = [];
    const segs: number[] = [];
    for (let i = 0; i < N; i++) {
      const a = i * 0.55;
      const y = i * 0.34 - (N * 0.34) / 2;
      const pa = new THREE.Vector3(Math.cos(a) * 1.15, y, Math.sin(a) * 1.15);
      const pb = new THREE.Vector3(
        Math.cos(a + Math.PI) * 1.15,
        y,
        Math.sin(a + Math.PI) * 1.15
      );
      A.push(pa);
      B.push(pb);
      if (i % 2 === 0) segs.push(pa.x, pa.y, pa.z, pb.x, pb.y, pb.z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(segs), 3));
    return { spheresA: A, spheresB: B, rungs: g };
  }, []);

  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.y = clock.elapsedTime * 0.25;
  });

  return (
    <group ref={group} position={[3, 0.5, -196]} rotation={[0, 0, 0.25]}>
      {spheresA.map((p, i) => (
        <mesh key={`a${i}`} position={p}>
          <sphereGeometry args={[0.13, 10, 10]} />
          <meshStandardMaterial
            color={C.bio}
            emissive={C.bio}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
      {spheresB.map((p, i) => (
        <mesh key={`b${i}`} position={p}>
          <sphereGeometry args={[0.13, 10, 10]} />
          <meshStandardMaterial
            color={C.lavender}
            emissive={C.lavender}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
      <lineSegments geometry={rungs}>
        <lineBasicMaterial color={C.white} transparent opacity={0.3} />
      </lineSegments>
      <pointLight color={C.bio} intensity={16} distance={18} />
    </group>
  );
}

/* ═══════════════════ Crystal lattice (education) ═══════════════════ */
function Lattice() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const n = 4;
  const count = n * n * n;

  useEffect(() => {
    if (!mesh.current) return;
    const m = new THREE.Matrix4();
    let i = 0;
    for (let x = 0; x < n; x++)
      for (let y = 0; y < n; y++)
        for (let z = 0; z < n; z++) {
          m.setPosition(
            (x - (n - 1) / 2) * 1.25,
            (y - (n - 1) / 2) * 1.25,
            (z - (n - 1) / 2) * 1.25
          );
          mesh.current.setMatrixAt(i++, m);
        }
    mesh.current.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.15;
      group.current.rotation.x = Math.sin(t * 0.2) * 0.15;
    }
  });

  return (
    <group ref={group} position={[-4.5, 2, -216]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial
          color={C.signal}
          emissive={C.signal}
          emissiveIntensity={0.5}
          roughness={0.35}
        />
      </instancedMesh>
      <mesh>
        <boxGeometry args={[5.3, 5.3, 5.3]} />
        <meshBasicMaterial color={C.signal} wireframe transparent opacity={0.1} />
      </mesh>
      <pointLight color={C.signal} intensity={14} distance={18} />
    </group>
  );
}

/* ═══════════════════ Entangled pair (transmission finale) ═══════════════════ */
function EntangledPair() {
  const beam = useRef<THREE.Mesh>(null);
  const beamMat = useRef<THREE.MeshBasicMaterial>(null);
  const orbiters = useRef<THREE.Group>(null);
  const waves = useRef<THREE.Group>(null);
  const disk = useRef<THREE.Points>(null);
  const NW = 4; // broadcast waves

  const diskGeo = useMemo(() => {
    const count = 900;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 5 + Math.random() * 6.5;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.9;
      pos[i * 3 + 2] = Math.sin(a) * r * 0.6;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (beamMat.current)
      beamMat.current.opacity = 0.35 + Math.sin(t * 3) * 0.2;
    if (beam.current) beam.current.scale.y = 1 + Math.sin(t * 3) * 0.02;
    if (orbiters.current) {
      orbiters.current.children.forEach((o, i) => {
        const a = t * 1.1 + i * 0.63;
        o.position.set(Math.cos(a) * 4.2, Math.sin(a * 0.8) * 1.4, Math.sin(a) * 1.2);
      });
    }
    if (waves.current) {
      waves.current.children.forEach((w, i) => {
        const f = (t * 0.22 + i / NW) % 1;
        const s = 1 + f * 5.5;
        w.scale.setScalar(s);
        const mat = (w as THREE.Mesh).material as THREE.MeshBasicMaterial;
        if (mat) mat.opacity = 0.45 * (1 - f);
      });
    }
    if (disk.current) disk.current.rotation.y = t * 0.06;
  });
  return (
    <group position={[0, 0, -248]}>
      {[-3, 3].map((x, i) => (
        <mesh key={x} position={[x, 0, 0]}>
          <sphereGeometry args={[0.75, 32, 32]} />
          <meshStandardMaterial
            color={i ? C.signal : C.lavender}
            emissive={i ? C.signal : C.lavender}
            emissiveIntensity={1.2}
            roughness={0.2}
          />
        </mesh>
      ))}
      {/* entanglement beam */}
      <mesh ref={beam} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.035, 6, 8]} />
        <meshBasicMaterial
          ref={beamMat}
          color={C.white}
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* broadcast waves — expanding rings facing the camera */}
      <group ref={waves}>
        {Array.from({ length: NW }).map((_, i) => (
          <mesh key={i}>
            <torusGeometry args={[3.6, 0.02, 8, 100]} />
            <meshBasicMaterial
              color={i % 2 ? C.signal : C.lavender}
              transparent
              opacity={0.4}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
      {/* ambient particle disk */}
      <points ref={disk} geometry={diskGeo}>
        <pointsMaterial
          size={0.06}
          color={C.lavender}
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <group ref={orbiters}>
        {Array.from({ length: 10 }).map((_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshBasicMaterial
              color={i % 2 ? C.lavender : C.signal}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
      <pointLight color={C.lavender} intensity={30} distance={28} />
    </group>
  );
}

/* ═══════════════════ Corridor branch (fork in the path) ═══════════════════ */
function CorridorBranch() {
  const zStart = -34;
  const zEnd = -178;

  const straightGeo = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, -0.6, zStart),
      new THREE.Vector3(0, -0.6, zEnd),
    ]);
  }, []);

  const branchGeo = useMemo(() => {
    // branch — weaves through every project model anchor
    const pts: THREE.Vector3[] = [new THREE.Vector3(0, -0.6, zStart)];
    const N = PROJECTS.length;
    for (let i = 0; i < N; i++) {
      const u = projectU(i, N);
      const p = CURVE.getPoint(u);
      pts.push(new THREE.Vector3((i % 2 === 0 ? 1 : -1) * 3.4, -0.6, p.z - 8));
    }
    pts.push(new THREE.Vector3(0, -0.6, zEnd));
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.BufferGeometry().setFromPoints(curve.getPoints(240));
  }, []);

  const straightLine = useMemo(
    () => new THREE.Line(straightGeo, new THREE.LineBasicMaterial({ color: "#e2e8f0", transparent: true, opacity: 0.1 })),
    [straightGeo]
  );
  const branchLine = useMemo(
    () =>
      new THREE.Line(
        branchGeo,
        new THREE.LineBasicMaterial({ color: "#c4b5fd", transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending })
      ),
    [branchGeo]
  );

  return (
    <group>
      <primitive object={straightLine} />
      <primitive object={branchLine} />
    </group>
  );
}

/* ═══════════════════ Nebula dust along the identity leg ═══════════════════ */
function Nebula() {
  const geo = useMemo(() => {
    const count = 600;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 3 + Math.random() * 9;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = -8 - Math.random() * 16;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);
  const ref = useRef<THREE.Points>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.02;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        size={0.05}
        color={C.lavender}
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ═══════════════════ Root ═══════════════════ */
export function QuantumWorld() {
  const isMobile =
    typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <Canvas
        camera={{ fov: 62, near: 0.1, far: 320, position: [0, 0, 8] }}
        dpr={[1, isMobile ? 1.5 : 1.75]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={[C.void]} />
        <fog attach="fog" args={[C.void, 8, 48]} />
        <ambientLight intensity={0.18} />

        <CameraRig />
        <Starfield count={isMobile ? 2200 : 4200} />
        <Nebula />
        <QuantumCore mobile={isMobile} />
        <BlochSphere />
        <DomainOrbs />
        <ProjectModels />
        <CorridorBranch />
        <ProteinHelix />
        <Lattice />
        <EntangledPair />

        <EffectComposer>
          <Bloom
            intensity={1.05}
            luminanceThreshold={0.18}
            luminanceSmoothing={0.85}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.25} darkness={0.75} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
