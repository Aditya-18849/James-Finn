"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import {
  Barbell,
  Collar,
  Dumbbell,
  EquipmentProvider,
  MAX_LOAD,
  Plate,
} from "./equipment";
import {
  barbellPoses,
  collarPoses,
  dumbbellPoses,
  lightLevels,
  platePoses,
  type ActorPoses,
  type Pose,
} from "./poses";
import { sceneState, STAGES, trackStages } from "./state";
import { makeGlow } from "./textures";

export type Quality = "high" | "low";

const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = THREE.MathUtils.lerp;

/** Fills gaps in a track: an object holds, unseen, at its nearest pose. */
function fillTrack(track: ActorPoses["wide"]) {
  const known = STAGES.map((s) => track[s]);
  return STAGES.map((_, i): { pose: Pose; shown: boolean } => {
    const own = known[i];
    if (own) return { pose: own, shown: true };
    for (let d = 1; d < STAGES.length; d++) {
      const near = known[i - d] ?? known[i + d];
      if (near) return { pose: near, shown: false };
    }
    throw new Error("An actor needs at least one pose");
  });
}

function Actor({
  poses,
  drift,
  parallax,
  entrance,
  children,
}: {
  poses: ActorPoses;
  /** Idle float height in world units */
  drift: number;
  /** How far the object follows the pointer */
  parallax: number;
  /** Seconds to wait before flying in */
  entrance: number;
  children: React.ReactNode;
}) {
  const outer = useRef<THREE.Group>(null);
  const clock = useRef({ t: 0, px: 0, py: 0, stage: sceneState.stage, scroll: 0 });
  const viewport = useThree((s) => s.viewport);
  const tracks = useMemo(
    () => ({ wide: fillTrack(poses.wide), tall: fillTrack(poses.tall) }),
    [poses],
  );

  useFrame((_, rawDt) => {
    const g = outer.current;
    if (!g) return;
    const dt = Math.min(rawDt, 0.05);
    const c = clock.current;
    c.t += dt;
    c.px = THREE.MathUtils.damp(c.px, sceneState.pointer.x, 3, dt);
    c.py = THREE.MathUtils.damp(c.py, sceneState.pointer.y, 3, dt);
    c.stage = THREE.MathUtils.damp(c.stage, sceneState.stage, 7, dt);
    c.scroll = THREE.MathUtils.damp(c.scroll, sceneState.scroll, 14, dt);

    const track =
      viewport.width / viewport.height < 0.85 ? tracks.tall : tracks.wide;
    const i = Math.min(Math.floor(c.stage), STAGES.length - 1);
    const from = track[i];
    const to = track[Math.min(i + 1, STAGES.length - 1)];
    const t = ease(c.stage - i);
    g.visible = t < 0.001 ? from.shown : from.shown || to.shown;
    if (!g.visible) return;

    const a = from.pose;
    const b = to.pose;
    const lifted = (pose: Pose, index: number) =>
      Math.max(0, c.scroll - (sceneState.tops[index] ?? Infinity)) *
      (pose.lift ?? 0) *
      2;
    const enter = 1 - Math.pow(1 - Math.min(1, Math.max(0, (c.t - entrance) / 1.8)), 4);
    const bob = Math.sin(c.t * 0.55 + entrance * 5) * drift;
    g.position.set(
      (lerp(a.p[0], b.p[0], t) * viewport.width) / 2 + c.px * parallax,
      (lerp(a.p[1] + lifted(a, i), b.p[1] + lifted(b, i + 1), t) *
        viewport.height) /
        2 +
        c.py * parallax * 0.6 +
        bob -
        (1 - enter) * 2.6,
      lerp(a.p[2], b.p[2], t) - (1 - enter) * 9,
    );
    g.rotation.set(
      lerp(a.r[0], b.r[0], t) - c.py * 0.1 + (1 - enter) * 0.9,
      lerp(a.r[1], b.r[1], t) + c.px * 0.16 - (1 - enter) * 1.6,
      lerp(a.r[2], b.r[2], t) + bob * 0.12,
    );
    g.scale.setScalar(lerp(a.s, b.s, t));
  });

  return <group ref={outer}>{children}</group>;
}

/** Slow roll about the object's own axis. */
function Roll({
  axis,
  speed,
  children,
}: {
  axis: "x" | "z";
  speed: number;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation[axis] += Math.min(dt, 0.05) * speed;
  });
  return <group ref={ref}>{children}</group>;
}

function barbellLoad() {
  const s = sceneState.stage;
  // Quiz answers load the bar. By the end of the page it is full.
  if (s < 4.6) return sceneState.quizLoad;
  return Math.max(sceneState.quizLoad, Math.min(MAX_LOAD, (s - 6.6) * 2.9));
}

/** Page tracking, moving reflections and per-stage light. */
function Director() {
  const live = useRef({ level: 1, spin: 0 });

  useEffect(() => trackStages(), []);

  useFrame(({ scene }, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const l = live.current;
    const s = sceneState.stage;
    const i = Math.min(Math.floor(s), STAGES.length - 1);
    const next = Math.min(i + 1, STAGES.length - 1);
    const target = lerp(lightLevels[STAGES[i]], lightLevels[STAGES[next]], s - i);
    l.level = THREE.MathUtils.damp(l.level, target, 5, dt);
    l.spin = THREE.MathUtils.damp(
      l.spin,
      sceneState.pointer.x * 0.35 + s * 0.7,
      2.5,
      dt,
    );
    scene.environmentIntensity = l.level;
    scene.environmentRotation.set(sceneState.pointer.y * 0.08, l.spin, 0);
  });
  return null;
}

/** Soft pool of light that separates black iron from a black room. */
function LightPool() {
  const ref = useRef<THREE.Mesh>(null);
  const viewport = useThree((s) => s.viewport);
  const texture = useMemo(() => makeGlow(), []);
  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(() => {
    const m = ref.current;
    if (!m) return;
    const s = sceneState.stage;
    const tall = viewport.width / viewport.height < 0.85;
    const hero = Math.max(0, 1 - s);
    const quiz = tall ? 0 : Math.max(0, 1 - Math.abs(s - 4));
    const footer = Math.max(0, 1 - Math.abs(s - 8));
    const x = hero * (tall ? 0.25 : 0.45) + quiz * 0.7;
    const y = hero * (tall ? 0.45 : 0.3) + footer * -0.05;
    m.position.set((x * viewport.width) / 2, (y * viewport.height) / 2, -7);
    const material = m.material as THREE.MeshBasicMaterial;
    material.opacity = hero * 0.42 + quiz * 0.3 + footer * 0.34;
    m.visible = material.opacity > 0.01;
  });

  return (
    <mesh ref={ref} scale={[19, 15, 1]}>
      <planeGeometry />
      <meshBasicMaterial
        map={texture}
        color="#a7a7a7"
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function makeDust(count: number) {
  const position = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    position[i * 3] = (Math.random() - 0.5) * 16;
    position[i * 3 + 1] = (Math.random() - 0.5) * 10;
    position[i * 3 + 2] = Math.random() * 9 - 4;
    seed[i] = Math.random();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(position, 3));
  g.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
  return g;
}

const dustVertex = /* glsl */ `
  attribute float seed;
  uniform float uTime;
  uniform float uScale;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.x += sin(uTime * 0.12 + seed * 40.0) * 0.5;
    p.y = mod(p.y + 5.0 + uTime * (0.05 + seed * 0.08), 10.0) - 5.0;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (0.012 + seed * 0.03) * uScale / -mv.z;
    vAlpha = (0.25 + 0.75 * seed) * (0.6 + 0.4 * sin(uTime * 0.7 + seed * 60.0));
  }
`;
const dustFragment = /* glsl */ `
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vec3(0.92), a * a * vAlpha * uOpacity);
  }
`;

function Dust({ count }: { count: number }) {
  const [geometry] = useState(() => makeDust(count));
  const ref = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScale: { value: 1000 },
      uOpacity: { value: 0 },
    }),
    [],
  );
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame(({ gl, camera }, dt) => {
    const u = ref.current?.uniforms;
    if (!u) return;
    u.uTime.value += Math.min(dt, 0.05);
    u.uScale.value =
      gl.domElement.height / Math.tan(((camera as THREE.PerspectiveCamera).fov * Math.PI) / 360);
    const calm = Math.min(1, Math.max(0, sceneState.stage));
    u.uOpacity.value = lerp(0.6, 0.28, calm);
  });
  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={ref}
        vertexShader={dustVertex}
        fragmentShader={dustFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** A dark studio with a few hard-edged softboxes for the metal to reflect. */
function Studio({ quality }: { quality: Quality }) {
  return (
    <Environment resolution={quality === "high" ? 512 : 256} frames={1}>
      <color attach="background" args={["#030303"]} />
      {/* Overhead box, long side strips, then two soft fronts */}
      <Lightformer intensity={7} position={[0, 7, -1]} rotation-x={Math.PI / 2} scale={[10, 2.6, 1]} />
      <Lightformer intensity={11} position={[-7, 1.5, 1]} rotation-y={Math.PI / 2} scale={[1.2, 8, 1]} />
      <Lightformer intensity={5} position={[-6, 0, -5]} rotation-y={Math.PI / 4} scale={[2.6, 6, 1]} />
      <Lightformer intensity={10} position={[7, 2, 0]} rotation-y={-Math.PI / 2} scale={[0.9, 9, 1]} />
      <Lightformer intensity={2.6} position={[4.5, 3.5, 6]} rotation-y={-Math.PI * 0.8} scale={[3.6, 1.8, 1]} />
      <Lightformer intensity={1.3} position={[-4, 0, 6.5]} rotation-y={Math.PI * 0.82} scale={[1.4, 6, 1]} />
      <Lightformer intensity={1} position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[10, 6, 1]} />
    </Environment>
  );
}

function Ready({ onReady }: { onReady: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 3) onReady();
  });
  return null;
}

export default function Scene({
  quality,
  font,
  onReady,
  onLost,
}: {
  quality: Quality;
  font: string;
  onReady: () => void;
  onLost: () => void;
}) {
  const maxDpr = quality === "high" ? 1.75 : 1.25;
  const [dpr, setDpr] = useState(maxDpr);

  return (
    <Canvas
      dpr={[1, dpr]}
      shadows={quality === "high" ? "percentage" : false}
      camera={{ fov: 30, position: [0, 0, 12], near: 0.5, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      resize={{ scroll: false, debounce: { scroll: 0, resize: 120 } }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onLost();
        });
      }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr((d) => Math.max(1, d - 0.25))}
        onIncline={() => setDpr((d) => Math.min(maxDpr, d + 0.25))}
        flipflops={3}
        onFallback={() => setDpr(1)}
      />
      <Studio quality={quality} />
      <spotLight
        position={[7, 8, 6]}
        angle={0.5}
        penumbra={0.7}
        intensity={420}
        castShadow={quality === "high"}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0006}
        shadow-normalBias={0.03}
      />
      <Director />
      <LightPool />
      <Dust count={quality === "high" ? 170 : 60} />
      <EquipmentProvider quality={quality} font={font}>
        <Actor poses={platePoses} drift={0.07} parallax={0.16} entrance={0.1}>
          <Roll axis="z" speed={-0.09}>
            <Plate />
          </Roll>
        </Actor>
        <Actor poses={dumbbellPoses} drift={0.12} parallax={0.42} entrance={0.45}>
          <Roll axis="x" speed={0.12}>
            <Dumbbell />
          </Roll>
        </Actor>
        <Actor poses={collarPoses} drift={0.16} parallax={0.55} entrance={0.7}>
          <Roll axis="x" speed={-0.2}>
            <Collar />
          </Roll>
        </Actor>
        <Actor poses={barbellPoses} drift={0.04} parallax={0.18} entrance={0}>
          <Barbell load={barbellLoad} />
        </Actor>
      </EquipmentProvider>
      <Ready onReady={onReady} />
    </Canvas>
  );
}
