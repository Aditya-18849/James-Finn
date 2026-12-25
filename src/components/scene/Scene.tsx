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

/** A bright studio: pale walls with softboxes and a dark strip for edges. */
function Studio({ quality }: { quality: Quality }) {
  return (
    <Environment resolution={quality === "high" ? 512 : 256} frames={1}>
      <color attach="background" args={["#aeb9b7"]} />
      {/* Overhead box, long side strips, then two soft fronts */}
      <Lightformer intensity={2.94} position={[0, 7, -1]} rotation-x={Math.PI / 2} scale={[10, 2.6, 1]} />
      <Lightformer intensity={4.62} position={[-7, 1.5, 1]} rotation-y={Math.PI / 2} scale={[1.2, 8, 1]} />
      <Lightformer intensity={2.1} position={[-6, 0, -5]} rotation-y={Math.PI / 4} scale={[2.6, 6, 1]} />
      <Lightformer intensity={4.2} position={[7, 2, 0]} rotation-y={-Math.PI / 2} scale={[0.9, 9, 1]} />
      <Lightformer intensity={1.092} position={[4.5, 3.5, 6]} rotation-y={-Math.PI * 0.8} scale={[3.6, 1.8, 1]} />
      <Lightformer intensity={0.546} position={[-4, 0, 6.5]} rotation-y={Math.PI * 0.82} scale={[1.4, 6, 1]} />
      <Lightformer intensity={0.42} position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[10, 6, 1]} />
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
        gl.toneMapping = THREE.NeutralToneMapping;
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
        intensity={300}
        castShadow={quality === "high"}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0006}
        shadow-normalBias={0.03}
      />
      <Director />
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
