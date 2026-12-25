"use client";

/**
 * UNITS: one unit is the radius of a full-size plate (225 mm), so an Olympic
 * bar is about 9.8 units long. Every object is centred on its own origin.
 */
import { createContext, use, useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { makeKnurl, makePlateFace } from "./textures";

type Quality = "high" | "low";

const v2 = (x: number, y: number) => new THREE.Vector2(x, y);

/** Turns [radius, height, bevel] corners into a profile with crisp edges. */
function profile(corners: [number, number, number][]) {
  const pts = corners.map(([x, y]) => v2(x, y));
  const out: THREE.Vector2[] = [];
  corners.forEach(([, , bevel], i) => {
    const p = pts[i];
    const prev = pts[i - 1];
    const next = pts[i + 1];
    if (!bevel || !prev || !next) {
      out.push(p.clone());
      return;
    }
    const a = p.clone().add(prev.clone().sub(p).setLength(bevel));
    const b = p.clone().add(next.clone().sub(p).setLength(bevel));
    // Extra points hugging the corner keep the flats flat when shaded.
    out.push(a.clone().add(prev.clone().sub(p).setLength(bevel * 0.15)));
    for (let t = 0; t <= 1.001; t += 0.25) {
      const ab = a.clone().lerp(p, t);
      const bc = p.clone().lerp(b, t);
      out.push(ab.lerp(bc, t));
    }
    out.push(b.clone().add(next.clone().sub(p).setLength(bevel * 0.15)));
  });
  return out;
}

const PLATE_HALF = 0.085;
const WEB = 0.052;

function plateGeometry(segments: number) {
  const g = new THREE.LatheGeometry(
    profile([
      [0.19, -PLATE_HALF, 0],
      [0.27, -PLATE_HALF, 0.014],
      [0.305, -WEB, 0.012],
      [0.81, -WEB, 0.012],
      [0.85, -PLATE_HALF, 0.014],
      [0.932, -PLATE_HALF, 0.01],
      [0.94, -PLATE_HALF + 0.02, 0],
      [0.94, PLATE_HALF - 0.02, 0],
      [0.932, PLATE_HALF, 0.01],
      [0.85, PLATE_HALF, 0.014],
      [0.81, WEB, 0.012],
      [0.305, WEB, 0.012],
      [0.27, PLATE_HALF, 0.014],
      [0.19, PLATE_HALF, 0],
    ]),
    segments,
  );
  return g.rotateX(Math.PI / 2);
}

/** Machined steel band, used for the plate's rim and its bar hole. */
function bandGeometry(inner: number, outer: number, half: number, segments: number) {
  return new THREE.LatheGeometry(
    profile([
      [inner, -half + 0.02, 0],
      [inner, -half, 0.008],
      [outer, -half, 0.026],
      [outer, half, 0.026],
      [inner, half, 0.008],
      [inner, -half + 0.02, 0],
    ]),
    segments,
  ).rotateX(Math.PI / 2);
}

function useEquipmentKit(quality: Quality, font: string) {
  const kit = useMemo(() => {
    const seg = quality === "high" ? 128 : 72;
    const face = makePlateFace(quality === "high" ? 2048 : 1024, font);
    const knurlShaft = makeKnurl();
    knurlShaft.repeat.set(16, 64);
    const knurlHandle = makeKnurl();
    knurlHandle.repeat.set(26, 26);

    const materials = {
      chrome: new THREE.MeshPhysicalMaterial({
        color: "#f2f2f2",
        metalness: 1,
        roughness: 0.09,
      }),
      steel: new THREE.MeshPhysicalMaterial({
        color: "#c4c4c4",
        metalness: 1,
        roughness: 0.27,
      }),
      cast: new THREE.MeshPhysicalMaterial({
        color: "#3d3d3d",
        metalness: 0.9,
        roughness: 0.36,
        clearcoat: 0.7,
        clearcoatRoughness: 0.24,
      }),
      face: new THREE.MeshPhysicalMaterial({
        ...face,
        bumpScale: 5,
        metalness: 0.88,
        roughness: 1,
      }),
      machined: new THREE.MeshPhysicalMaterial({
        color: "#c9c9c9",
        metalness: 1,
        roughness: 0.2,
      }),
      shaft: new THREE.MeshPhysicalMaterial({
        color: "#cfcfcf",
        metalness: 1,
        roughness: 0.3,
        bumpMap: knurlShaft,
        bumpScale: 1.4,
      }),
      handle: new THREE.MeshPhysicalMaterial({
        color: "#d8d8d8",
        metalness: 1,
        roughness: 0.28,
        bumpMap: knurlHandle,
        bumpScale: 2,
      }),
    };

    const geometries = {
      plate: plateGeometry(seg),
      rim: bandGeometry(0.938, 1, PLATE_HALF + 0.004, seg),
      hub: bandGeometry(0.118, 0.194, PLATE_HALF + 0.008, seg),
      face: new THREE.RingGeometry(0.31, 0.803, seg, 1),
      sleeve: new THREE.LatheGeometry(
        profile([
          [0, 0, 0],
          [0.111, 0, 0.014],
          [0.111, 1.86, 0.014],
          [0.075, 1.875, 0.004],
          [0.07, 1.86, 0.004],
          [0, 1.86, 0],
        ]),
        48,
      ).rotateZ(-Math.PI / 2),
      flange: new THREE.LatheGeometry(
        profile([
          [0, 0, 0],
          [0.17, 0, 0.02],
          [0.17, 0.13, 0.02],
          [0, 0.13, 0],
        ]),
        48,
      ).rotateZ(-Math.PI / 2),
      shaft: new THREE.CylinderGeometry(0.0625, 0.0625, 5.84, 32, 1).rotateZ(
        Math.PI / 2,
      ),
      head: new THREE.LatheGeometry(
        profile([
          [0, 0, 0],
          [0.34, 0, 0.02],
          [0.4, 0.07, 0.02],
          [0.6, 0.07, 0.045],
          [0.6, 0.24, 0.012],
          [0.572, 0.255, 0.006],
          [0.572, 0.285, 0.006],
          [0.6, 0.3, 0.012],
          [0.6, 0.47, 0.012],
          [0.572, 0.485, 0.006],
          [0.572, 0.515, 0.006],
          [0.6, 0.53, 0.012],
          [0.6, 0.72, 0.045],
          [0.44, 0.72, 0.012],
          [0.415, 0.69, 0.012],
          [0.17, 0.69, 0.012],
          [0.14, 0.72, 0.012],
          [0, 0.72, 0],
        ]),
        quality === "high" ? 96 : 56,
      ).rotateZ(-Math.PI / 2),
      handle: new THREE.LatheGeometry(
        Array.from({ length: 25 }, (_, i) => {
          const t = i / 24;
          return v2(0.128 + Math.sin(t * Math.PI) * 0.026, (t - 0.5) * 1.3);
        }),
        48,
      ).rotateZ(-Math.PI / 2),
      collar: new THREE.LatheGeometry(
        profile([
          [0.116, -0.17, 0.008],
          [0.25, -0.17, 0.03],
          [0.25, -0.05, 0.012],
          [0.222, -0.03, 0.008],
          [0.222, 0.03, 0.008],
          [0.25, 0.05, 0.012],
          [0.25, 0.17, 0.03],
          [0.116, 0.17, 0.008],
          [0.116, -0.17, 0],
        ]),
        72,
      ).rotateZ(-Math.PI / 2),
      lever: new RoundedBoxGeometry(0.2, 0.36, 0.085, 4, 0.032),
      bolt: new THREE.CylinderGeometry(0.052, 0.052, 0.09, 6),
    };
    return { materials, geometries, textures: { ...face, knurlShaft, knurlHandle } };
  }, [quality, font]);

  useEffect(
    () => () => {
      Object.values(kit.materials).forEach((m) => m.dispose());
      Object.values(kit.geometries).forEach((g) => g.dispose());
      Object.values(kit.textures).forEach((t) => t.dispose());
    },
    [kit],
  );
  return kit;
}

type Kit = ReturnType<typeof useEquipmentKit>;
const KitContext = createContext<Kit | null>(null);

export function EquipmentProvider({
  quality,
  font,
  children,
}: {
  quality: Quality;
  font: string;
  children: React.ReactNode;
}) {
  const kit = useEquipmentKit(quality, font);
  return <KitContext value={kit}>{children}</KitContext>;
}

function useKit() {
  const kit = use(KitContext);
  if (!kit) throw new Error("Equipment must sit inside EquipmentProvider");
  return kit;
}

/** Lettered cast plate. The faces point along z. */
export function Plate(props: React.ComponentProps<"group">) {
  const { geometries: g, materials: m } = useKit();
  return (
    <group {...props}>
      <mesh geometry={g.plate} material={m.cast} castShadow receiveShadow />
      <mesh geometry={g.rim} material={m.machined} castShadow />
      <mesh geometry={g.hub} material={m.machined} />
      <mesh
        geometry={g.face}
        material={m.face}
        position-z={WEB + 0.001}
        receiveShadow
      />
      <mesh
        geometry={g.face}
        material={m.face}
        position-z={-WEB - 0.001}
        rotation-y={Math.PI}
      />
    </group>
  );
}

/** Round-head chrome dumbbell, lying along x. */
export function Dumbbell(props: React.ComponentProps<"group">) {
  const { geometries: g, materials: m } = useKit();
  return (
    <group {...props}>
      <mesh geometry={g.handle} material={m.handle} castShadow />
      <mesh
        geometry={g.head}
        material={m.chrome}
        position-x={0.62}
        castShadow
      />
      <mesh
        geometry={g.head}
        material={m.chrome}
        position-x={-0.62}
        rotation-y={Math.PI}
        castShadow
      />
    </group>
  );
}

/** Bar collar with a locking lever, lying along x. */
export function Collar(props: React.ComponentProps<"group">) {
  const { geometries: g, materials: m } = useKit();
  return (
    <group {...props}>
      <mesh geometry={g.collar} material={m.chrome} castShadow />
      <mesh
        geometry={g.lever}
        material={m.steel}
        position={[0, 0.34, 0]}
        rotation-z={0.18}
        castShadow
      />
      <mesh geometry={g.bolt} material={m.steel} position={[0.1, -0.255, 0]} />
      <mesh geometry={g.bolt} material={m.steel} position={[-0.1, -0.255, 0]} />
    </group>
  );
}

const SLEEVE_START = 2.92;
/** Plates per side: diameter and thickness against a full-size plate. */
const STACK = [
  { size: 1, depth: 1.1 },
  { size: 1, depth: 1.1 },
  { size: 0.86, depth: 1 },
  { size: 0.7, depth: 0.95 },
  { size: 0.54, depth: 0.9 },
];
const SEATS = STACK.map(({ depth }, i) => {
  const before = STACK.slice(0, i).reduce(
    (sum, p) => sum + p.depth * PLATE_HALF * 2 + 0.012,
    0,
  );
  return SLEEVE_START + 0.13 + before + depth * PLATE_HALF;
});

export const MAX_LOAD = STACK.length;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Olympic bar along x. `load` returns how many plates should be on each side;
 * plates slide on from the end of the sleeve as that number rises.
 */
export function Barbell({
  load,
  ...props
}: { load: () => number } & React.ComponentProps<"group">) {
  const { geometries: g, materials: m } = useKit();
  const plates = useRef<(THREE.Group | null)[]>([]);
  const current = useRef(0);

  useFrame((_, dt) => {
    current.current = THREE.MathUtils.damp(
      current.current,
      load(),
      4,
      Math.min(dt, 0.05),
    );
    STACK.forEach((_plate, i) => {
      const t = THREE.MathUtils.clamp((current.current - i) * 1.04, 0, 1);
      for (const side of [0, 1]) {
        const plate = plates.current[i * 2 + side];
        if (!plate) continue;
        plate.visible = t > 0.02;
        const x = SEATS[i] + (1 - easeOut(t)) * 3.2;
        plate.position.x = side ? -x : x;
      }
    });
  });

  return (
    <group {...props}>
      <mesh geometry={g.shaft} material={m.shaft} castShadow />
      {[1, -1].map((dir) => (
        <group key={dir} rotation-y={dir === 1 ? 0 : Math.PI}>
          <mesh
            geometry={g.flange}
            material={m.steel}
            position-x={SLEEVE_START}
            castShadow
          />
          <mesh
            geometry={g.sleeve}
            material={m.chrome}
            position-x={SLEEVE_START + 0.1}
            castShadow
          />
        </group>
      ))}
      {STACK.flatMap(({ size, depth }, i) =>
        [0, 1].map((side) => (
          <group
            key={`${i}-${side}`}
            ref={(el) => {
              plates.current[i * 2 + side] = el;
            }}
            visible={false}
          >
            <Plate
              rotation-y={side ? -Math.PI / 2 : Math.PI / 2}
              rotation-x={0}
              scale={[size, size, depth]}
            />
          </group>
        )),
      )}
    </group>
  );
}
