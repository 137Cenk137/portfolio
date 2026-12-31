'use client';

import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, RoundedBox, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

/*
 * Two tables: a lab bench (oscilloscope, bench supply, multimeter, circuit)
 * and a computer desk (curved + portrait monitors, keyboard, MacBook).
 * Models live in public/models (originals in models-src/), credits in content.js.
 */

const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const sceneTimer = typeof window !== 'undefined' ? new THREE.Timer() : null;
let sceneFrame = -1;

function sceneElapsed(frame) {
  if (!sceneTimer) return 0;
  if (frame !== sceneFrame) {
    sceneTimer.update(typeof frame === 'number' ? frame : undefined);
    sceneFrame = frame;
  }
  return sceneTimer.getElapsed();
}

const C = {
  table: '#8a6a4f',
  tableEdge: '#6e5440',
  leg: '#2a2a2a',
  scope: '#2b2f36',
  scopeFace: '#363b44',
  screen: '#07130d',
  raw: '#f2c14e',
  filtered: '#7ee0a5',
  pcb: '#1f5f3a',
  chip: '#151515',
  pin: '#c8a548',
  breadboard: '#efede6',
  laptop: '#c3c7cd',
  laptopDark: '#2a2d33',
  display: '#0e1420',
};

/* ---------- Oscilloscope ---------- */

const N = 160;
const SCREEN_W = 0.62;
const SCREEN_H = 0.42;

function makeTrace(color) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  return new THREE.Line(geometry, new THREE.LineBasicMaterial({ color }));
}

function fillTrace(line, t, y0, fn) {
  const pos = line.geometry.attributes.position;
  for (let i = 0; i < N; i++) {
    const u = i / (N - 1);
    pos.setXYZ(i, (u - 0.5) * SCREEN_W, y0 + fn(u, t), 0);
  }
  pos.needsUpdate = true;
}

const rawSignal = (u, t) =>
  0.07 * Math.sin(u * 4 * Math.PI * 2 - t * 2) +
  0.025 * Math.sin(u * 61 + t * 11) +
  0.018 * Math.sin(u * 137 - t * 17);
const filteredSignal = (u, t) => 0.07 * Math.sin(u * 4 * Math.PI * 2 - t * 2 - 0.35);

/** Screen contents: background, graticule, raw (yellow) and filtered (green) traces. Faces +z. */
function ScopeScreen(props) {
  const raw = useMemo(() => makeTrace(C.raw), []);
  const filtered = useMemo(() => makeTrace(C.filtered), []);

  useEffect(() => {
    fillTrace(raw, 0, 0.09, rawSignal);
    fillTrace(filtered, 0, -0.09, filteredSignal);
  }, [raw, filtered]);

  useFrame((_state, _delta, frame) => {
    if (reducedMotion) return;
    const t = sceneElapsed(frame);
    fillTrace(raw, t, 0.09, rawSignal);
    fillTrace(filtered, t, -0.09, filteredSignal);
  });

  const grid = useMemo(() => {
    const lines = [];
    for (let i = 1; i < 8; i++) lines.push({ x: (i / 8 - 0.5) * SCREEN_W, y: 0, w: 0.002, h: SCREEN_H });
    for (let i = 1; i < 6; i++) lines.push({ x: 0, y: (i / 6 - 0.5) * SCREEN_H, w: SCREEN_W, h: 0.002 });
    return lines;
  }, []);

  return (
    <group {...props}>
      <mesh>
        <planeGeometry args={[SCREEN_W + 0.04, SCREEN_H + 0.04]} />
        <meshBasicMaterial color="#0a0a0a" />
      </mesh>
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={[SCREEN_W, SCREEN_H]} />
        <meshBasicMaterial color={C.screen} />
      </mesh>
      {grid.map((g, i) => (
        <mesh key={i} position={[g.x, g.y, 0.002]}>
          <planeGeometry args={[g.w, g.h]} />
          <meshBasicMaterial color="#1d3a2a" />
        </mesh>
      ))}
      <primitive object={raw} position={[0, 0, 0.004]} />
      <primitive object={filtered} position={[0, 0, 0.004]} />
    </group>
  );
}

/** Code-drawn oscilloscope: used while the model loads, or when there is no model file. */
function Oscilloscope(props) {
  return (
    <group {...props}>
      <RoundedBox args={[0.6, 0.4, 0.375]} radius={0.04} smoothness={3}  castShadow>
        <meshStandardMaterial color={C.scope} roughness={0.6} />
      </RoundedBox>
      {/* front panel */}
      <mesh position={[0, 0, 0.376]}>
        <planeGeometry args={[1.12, 0.72]} />
        <meshStandardMaterial color={C.scopeFace} roughness={0.7} />
      </mesh>
      <ScopeScreen position={[-0.2, 0.06, 0.378]} />
      {/* knobs */}
      {[0, 1, 2].map((row) =>
        [0, 1].map((col) => (
          <mesh key={`${row}-${col}`} position={[0.33 + col * 0.15, 0.2 - row * 0.15, 0.39]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.05, 0.04, 24]} />
            <meshStandardMaterial color="#1a1c20" roughness={0.4} />
          </mesh>
        )),
      )}
      {/* probe sockets */}
      {[0, 1].map((i) => (
        <mesh key={i} position={[-0.42 + i * 0.16, -0.27, 0.39]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.04, 16]} />
          <meshStandardMaterial color={i === 0 ? C.raw : C.filtered} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}


/* ---------- Oscilloscope from a model file ----------
 * public/models/v2/oscilloscope.glb (compressed; original in models-src/) — "TDS-420 Digital Oscilloscope" by Marcos Silva (CC BY 4.0).
 * The model's screen part is blanked and our live ScopeScreen is placed on top of it.
 */

const SCOPE_MODEL = '/models/v2/oscilloscope.glb';
const SCOPE_WIDTH = 1.35; // target width on the table, in scene units

function ModelOscilloscope(props) {
  const { scene } = useGLTF(SCOPE_MODEL);

  const { model, scale, offset, screen } = useMemo(() => {
    const model = scene.clone(true);
    model.updateMatrixWorld(true);

    let screenNode = null;
    model.traverse((o) => {
      if (o.name === 'SM_Oscilloscope_MonitorScreen') screenNode = o;
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const scale = SCOPE_WIDTH / size.x*0.83;
    // Centre on x/z and stand the model on y = 0.
    const offset = [-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2];

    let screen = null;
    if (screenNode) {
      const sb = new THREE.Box3().setFromObject(screenNode);
      const c = sb.getCenter(new THREE.Vector3());
      const sz = sb.getSize(new THREE.Vector3());
      screen = {
        position: [c.x, c.y, sb.max.z + 0.02],
        scale: [sz.x / (SCREEN_W + 0.04), sz.y / (SCREEN_H + 0.04), 1],
      };
      screenNode.visible = false;
    }
    return { model, scale, offset, screen };
  }, [scene]);

  return (
    <group {...props}>
      <group scale={scale}>
        <group position={offset}>
          <primitive object={model} />
          {screen && <ScopeScreen position={screen.position} scale={screen.scale} />}
        </group>
      </group>
    </group>
  );
}

/** Falls back to the code-drawn version if the model file is missing or broken. */
class ModelBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}


/* ---------- Generic model prop ----------
 * Loads a .glb, applies a base rotation (so the model faces +z, up +y),
 * scales it to `width` scene units, centres it on x/z and stands it on y = 0.
 * Pass module-level constants for baseRotation/customize so the clone is made once.
 */
function ModelProp({ url, width, baseRotation = NO_ROTATION, stretch = NO_STRETCH, customize, ...props }) {
  const { scene } = useGLTF(url);

  const { holder, scale, offset } = useMemo(() => {
    const model = scene.clone(true);
    model.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    if (customize) customize(model);
    const holder = new THREE.Group();
    holder.rotation.set(...baseRotation);
    holder.add(model);
    // Optional non-uniform stretch in scene axes, applied after the base rotation.
    const outer = new THREE.Group();
    outer.scale.set(...stretch);
    outer.add(holder);
    outer.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(outer);
    const size = box.getSize(new THREE.Vector3());
    return {
      holder: outer,
      scale: width / size.x,
      offset: [-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2],
    };
  }, [scene, baseRotation, stretch, width, customize]);

  return (
    <group {...props}>
      <group scale={scale}>
        <group position={offset}>
          <primitive object={holder} />
        </group>
      </group>
    </group>
  );
}

const NO_ROTATION = [0, 0, 0];
const NO_STRETCH = [1, 1, 1];
const MONITOR_ROTATION = [0, -Math.PI / 2, 0];
const DESK_ROTATION = [0, Math.PI / 2, 0];
const KEYBOARD_ROTATION = [0, 0, 0];
const PSU_ROTATION = [0, -Math.PI / 2, 0];

const CODE_COLORS = ['#7ee0a5', '#8a93a6', '#8a93a6', '#f2c14e', '#8a93a6', '#9db8f2'];

/** Fake editor lines: syntax-coloured bars with indentation. */
function drawCode(ctx, x, y, rows, maxWidth) {
  for (let i = 0; i < rows; i++) {
    const indent = [0, 1, 2, 2, 1, 2, 3, 1][i % 8] * 36;
    const w = Math.min(maxWidth - indent, 120 + ((i * 97) % 420));
    ctx.fillStyle = CODE_COLORS[i % CODE_COLORS.length];
    ctx.fillRect(x + indent, y + i * 23, w, 9);
  }
}

function canvasTexture(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0e1420';
  ctx.fillRect(0, 0, width, height);
  draw(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Landscape editor screen for the curved monitor. */
let codeTexture = null;
function getCodeTexture() {
  codeTexture ??= canvasTexture(1024, 576, (ctx) => drawCode(ctx, 60, 40, 22, 900));
  return codeTexture;
}

/** Portrait screen: a spectrum (FFT) view on top, firmware code below. */
let portraitTexture = null;
function getPortraitTexture() {
  portraitTexture ??= canvasTexture(576, 1024, (ctx) => {
    const top = 40;
    ctx.fillStyle = '#16202f';
    ctx.fillRect(32, top, 512, 340);
    for (let i = 0; i < 48; i++) {
      const f = i / 47;
      const h = 30 + 250 * Math.exp(-((f - 0.22) ** 2) / 0.004) + 120 * Math.exp(-((f - 0.6) ** 2) / 0.002) + ((i * 37) % 23);
      ctx.fillStyle = i % 2 ? '#7ee0a5' : '#5fc489';
      ctx.fillRect(48 + i * 10, top + 320 - h, 7, h);
    }
    drawCode(ctx, 44, 420, 24, 480);
  });
  return portraitTexture;
}

/** Monitor on a pivot stand, turned to portrait: built in code. */
function PortraitMonitor(props) {
  const W = 0.42;
  const H = 0.74;
  const lift = 0.14;
  return (
    <group {...props}>
      <RoundedBox args={[0.34, 0.025, 0.24]} radius={0.01} smoothness={2} position={[0, 0.0125, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#1c1e22" roughness={0.5} metalness={0.4} />
      </RoundedBox>
      <mesh position={[0, lift / 2 + 0.1, -0.06]} castShadow>
        <boxGeometry args={[0.06, lift + 0.2, 0.03]} />
        <meshStandardMaterial color="#26292e" roughness={0.45} metalness={0.5} />
      </mesh>
      <group position={[0, lift + H / 2, 0]}>
        <RoundedBox args={[W, H, 0.035]} radius={0.012} smoothness={2} castShadow>
          <meshStandardMaterial color="#141518" roughness={0.6} />
        </RoundedBox>
        <mesh position={[0, 0, 0.0181]}>
          <planeGeometry args={[W - 0.03, H - 0.03]} />
          <meshBasicMaterial map={getPortraitTexture()} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function customizeMonitor(model) {
  model.updateMatrixWorld(true);
  model.traverse((o) => {
    if (o.isMesh && o.name.includes('MAT_Screen')) {
      // The model's own screen UVs are unusable: project the texture flat
      // onto the screen instead. Positions are quantized, so work in model
      // space, where the screen faces +x: z runs across it, y runs up.
      const geo = o.geometry.clone();
      const pos = geo.attributes.position;
      const pts = [];
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) pts.push(v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).clone());
      const box = new THREE.Box3().setFromPoints(pts);
      const uv = new Float32Array(pos.count * 2);
      pts.forEach((p, i) => {
        uv[i * 2] = (box.max.z - p.z) / (box.max.z - box.min.z);
        uv[i * 2 + 1] = (p.y - box.min.y) / (box.max.y - box.min.y);
      });
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      o.geometry = geo;
      o.material = new THREE.MeshBasicMaterial({ map: getCodeTexture(), toneMapped: false });
    }
  });
}

/* MacBook screen: drop a screenshot at public/models/v2/mac-screen.webp
 * and it replaces the wallpaper. Without one the model's own wallpaper stays. */
const MAC_SCREENSHOT = '/models/v2/mac-screen.webp';
let macTexture = null;
let onMacTextureLoad = () => {};

function getMacTexture() {
  if (!macTexture) {
    macTexture = new THREE.TextureLoader().load(MAC_SCREENSHOT, () => onMacTextureLoad());
    macTexture.colorSpace = THREE.SRGBColorSpace;
    macTexture.flipY = false; // glTF UV convention
  }
  return macTexture;
}

function customizeMacbook(model) {
  if (!MAC_SCREENSHOT) return;
  const texture = getMacTexture();
  model.traverse((o) => {
    if (o.isMesh && o.material?.emissiveMap) {
      o.material = o.material.clone();
      o.material.map = texture;
      o.material.emissiveMap = texture;
      o.material.emissive = new THREE.Color('#ffffff');
      o.material.emissiveIntensity = 1;
    }
  });
}

/** One model with its own error fallback. Loading is shared by the scene-level Suspense. */
function Prop({ fallback = null, ...props }) {
  return (
    <ModelBoundary fallback={fallback}>
      <ModelProp {...props} />
    </ModelBoundary>
  );
}

/* ---------- Boards, wires ---------- */

function Wire({ points, color, radius = 0.012 }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    return new THREE.TubeGeometry(curve, 40, radius, 8, false);
  }, [points, radius]);
  return (
    <mesh geometry={geometry} castShadow>
      <meshStandardMaterial color={color} roughness={0.5} />
    </mesh>
  );
}

function DevBoard(props) {
  return (
    <group {...props}>
      <mesh castShadow>
        <boxGeometry args={[0.5, 0.03, 0.28]} />
        <meshStandardMaterial color={C.pcb} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.025, 0]}>
        <boxGeometry args={[0.13, 0.02, 0.13]} />
        <meshStandardMaterial color={C.chip} roughness={0.4} />
      </mesh>
      {Array.from({ length: 12 }).map((_, i) => (
        <group key={i}>
          <mesh position={[-0.22 + i * 0.04, 0.035, 0.115]}>
            <boxGeometry args={[0.012, 0.05, 0.012]} />
            <meshStandardMaterial color={C.pin} metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[-0.22 + i * 0.04, 0.035, -0.115]}>
            <boxGeometry args={[0.012, 0.05, 0.012]} />
            <meshStandardMaterial color={C.pin} metalness={0.6} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Breadboard(props) {
  const led = useRef();
  useFrame((_state, _delta, frame) => {
    if (!led.current || reducedMotion) return;
    led.current.emissiveIntensity = Math.sin(sceneElapsed(frame) * 3) > 0 ? 2.2 : 0.15;
  });
  return (
    <group {...props}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.06, 0.32]} />
        <meshStandardMaterial color={C.breadboard} roughness={0.8} />
      </mesh>
      {[-0.1, 0.1].map((z) => (
        <mesh key={z} position={[0, 0.031, z]}>
          <boxGeometry args={[0.84, 0.002, 0.012]} />
          <meshStandardMaterial color="#c9c6ba" />
        </mesh>
      ))}
      <mesh position={[0.25, 0.06, 0]}>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial ref={led} color="#ff5a4a" emissive="#ff3020" emissiveIntensity={1.5} />
      </mesh>
      <mesh position={[0.1, 0.05, 0.05]}>
        <boxGeometry args={[0.1, 0.03, 0.05]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[-0.12, 0.05, -0.04]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.015, 0.015, 0.07, 12]} />
        <meshStandardMaterial color="#d9b56b" />
      </mesh>
    </group>
  );
}

function BlinkingLed(props) {
  const mat = useRef();
  useFrame((_state, _delta, frame) => {
    if (!mat.current || reducedMotion) return;
    mat.current.emissiveIntensity = Math.sin(sceneElapsed(frame) * 3) > 0 ? 2.2 : 0.15;
  });
  return (
    <mesh {...props}>
      <sphereGeometry args={[0.025, 16, 16]} />
      <meshStandardMaterial ref={mat} color="#ff5a4a" emissive="#ff3020" emissiveIntensity={1.5} />
    </mesh>
  );
}

/* ---------- Laptop ---------- */

const codeLines = [
  [0.42, '#7ee0a5'], [0.3, '#8a93a6'], [0.55, '#8a93a6'], [0.22, '#f2c14e'],
  [0.48, '#8a93a6'], [0.36, '#7ee0a5'], [0.6, '#8a93a6'], [0.28, '#8a93a6'], [0.4, '#f2c14e'],
];

function Laptop(props) {
  return (
    <group {...props}>
      <RoundedBox args={[1.0, 0.04, 0.68]} radius={0.015} smoothness={2} castShadow>
        <meshStandardMaterial color={C.laptop} metalness={0.4} roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0.021, -0.07]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.86, 0.32]} />
        <meshStandardMaterial color={C.laptopDark} roughness={0.8} />
      </mesh>
      <group position={[0, 0.02, -0.34]} rotation={[-0.28, 0, 0]}>
        <RoundedBox args={[1.0, 0.66, 0.025]} radius={0.015} smoothness={2} position={[0, 0.33, 0]} castShadow>
          <meshStandardMaterial color={C.laptop} metalness={0.4} roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 0.34, 0.014]}>
          <planeGeometry args={[0.92, 0.58]} />
          <meshBasicMaterial color={C.display} />
        </mesh>
        {codeLines.map(([w, color], i) => (
          <mesh key={i} position={[-0.4 + w / 2 + (i % 3 === 1 ? 0.05 : 0), 0.58 - i * 0.055, 0.015]}>
            <planeGeometry args={[w, 0.018]} />
            <meshBasicMaterial color={color} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------- Table + rig ---------- */

/** Code-drawn table. Top surface at y = 0.05, feet at y = FLOOR. */
// Desk height: the stretched desk model at DESK_WIDTH is 4.4 × 73.5 / 192 ≈ 1.684 tall.
const FLOOR = -1.634;
function Table({ width = 2.8, depth = 1.4, ...props }) {
  const legH = 0.0 - FLOOR;
  const lx = width / 2 - 0.12;
  const lz = depth / 2 - 0.12;
  const legs = [
    [-lx, -lz],
    [lx, -lz],
    [-lx, lz],
    [lx, lz],
  ];
  return (
    <group {...props}>
      <RoundedBox args={[width, 0.1, depth]} radius={0.02} smoothness={2} receiveShadow castShadow>
        <meshStandardMaterial color={C.table} roughness={0.75} />
      </RoundedBox>
      {legs.map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, FLOOR + legH / 2, z]} castShadow>
          <boxGeometry args={[0.07, legH, 0.07]} />
          <meshStandardMaterial color={C.leg} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Layout ----------
 * One long desk: the lab corner on the left (oscilloscope, bench supply,
 * multimeter, circuit), the computer on the right (monitors, keyboard, MacBook).
 * Origin is the desk top centre; the top surface is at y = 0.05.
 */
const SCENE_SCALE = 0.95;
const DESK_WIDTH = 4.4;
const DESK_STRETCH = [1.6, 1, 1]; // the desk model is 120 cm wide: stretch it to fit both corners
const SMALL_SCOPE = 0.62; // the oscilloscope at this fraction of its default size
const SCOPE_FALLBACK = <Oscilloscope position={[-1.75, 0.18, -0.25]} rotation={[0, 0.25, 0]} scale={SMALL_SCOPE} />;

const MODELS = [
  'computer-desk', 'oscilloscope', 'power-supply-unit', 'arduino-breadboard',
  'multimeter', 'curved-monitor', 'gaming-keyboard', 'macbook',
].map((name) => `/models/v2/${name}.glb`);

// Start every download together so the shared Suspense boundary does not waterfall.
MODELS.forEach((url) => useGLTF.preload(url, false));

function Bench() {
  return (
    <group>
      <Prop
        url="/models/v2/computer-desk.glb"
        baseRotation={DESK_ROTATION}
        stretch={DESK_STRETCH}
        width={DESK_WIDTH}
        position={[0, FLOOR, 0]}
        fallback={<Table width={DESK_WIDTH} depth={1.4} />}
      />

      {/* lab corner */}
      <ModelBoundary fallback={SCOPE_FALLBACK}>
        <ModelOscilloscope position={[-1.72, 0.05, -0.25]} rotation={[0, 0.25, 0]} scale={SMALL_SCOPE} />
      </ModelBoundary>
      <Prop url="/models/v2/power-supply-unit.glb" baseRotation={PSU_ROTATION} width={0.3} position={[-1.0, 0.05, -0.3]} rotation={[0, 0.1, 0]} />
      <DevBoard position={[-1.6, 0.07, 0.4]} rotation={[0, -0.08, 0]} scale={0.8} />
      <Prop
        url="/models/v2/arduino-breadboard.glb"
        width={0.62}
        position={[-0.9, 0.05, 0.4]}
        fallback={<Breadboard position={[-0.9, 0.08, 0.4]} scale={0.7} />}
      />
      <BlinkingLed position={[-0.72, 0.115, 0.4]} />
      <Prop url="/models/v2/multimeter.glb" width={0.2} position={[-0.38, 0.05, 0.28]} rotation={[0, -0.3, 0]} />
      {/* probe cable: scope → dev board */}
      <Wire points={[[-1.9, 0.1, 0.0], [-1.88, 0.08, 0.25], [-1.78, 0.09, 0.4], [-1.72, 0.11, 0.38]]} color={C.raw} radius={0.01} />
      {/* jumper wires: dev board → breadboard */}
      <Wire points={[[-1.45, 0.1, 0.5], [-1.3, 0.22, 0.5], [-1.15, 0.11, 0.46]]} color="#d94a3c" radius={0.007} />
      <Wire points={[[-1.44, 0.1, 0.31], [-1.3, 0.2, 0.31], [-1.14, 0.11, 0.34]]} color="#3c7bd9" radius={0.007} />
      {/* bench supply leads → breadboard rails */}
      <Wire points={[[-0.95, 0.08, 0.02], [-0.85, 0.16, 0.16], [-0.68, 0.1, 0.3]]} color="#d94a3c" radius={0.008} />
      <Wire points={[[-1.02, 0.08, 0.02], [-0.92, 0.14, 0.18], [-0.74, 0.1, 0.3]]} color="#222222" radius={0.008} />
      {/* multimeter probes → circuit */}
      <Wire points={[[-0.42, 0.06, 0.14], [-0.5, 0.16, 0.36], [-0.66, 0.1, 0.5]]} color="#d94a3c" radius={0.005} />
      <Wire points={[[-0.38, 0.06, 0.14], [-0.47, 0.14, 0.42], [-0.62, 0.1, 0.52]]} color="#222222" radius={0.005} />

      {/* computer corner */}
      <Prop
        url="/models/v2/curved-monitor.glb"
        baseRotation={MONITOR_ROTATION}
        customize={customizeMonitor}
        width={1.1}
        position={[0.45, 0.05, -0.38]}
      />
      <PortraitMonitor position={[1.75, 0.05, -0.35]} rotation={[0, -0.35, 0]} />
      <Prop url="/models/v2/gaming-keyboard.glb" baseRotation={KEYBOARD_ROTATION} width={0.75} position={[0.45, 0.05, 0.3]} />
      <Prop
        url="/models/v2/macbook.glb"
        customize={customizeMacbook}
        width={0.62}
        position={[1.3, 0.05, 0.25]}
        rotation={[0, -0.2, 0]}
        fallback={<Laptop position={[1.3, 0.07, 0.25]} rotation={[0, -0.2, 0]} scale={0.62} />}
      />
    </group>
  );
}

function Rig({ children }) {
  const group = useRef();
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / size.height;
    camera.position.set(0, 2.1, Math.max(5, 8.6 / aspect));
    camera.lookAt(0, -0.4, 0);
  }, [camera, size]);

  useFrame(({ pointer }, delta) => {
    if (!group.current || reducedMotion) return;
    const g = group.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.22, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.05, 3, delta);
  });

  return <group ref={group}>{children}</group>;
}

/* ---------- Lighting ----------
 * Coloured ambient (blue sky / violet bounce), two aimed spots (warm key on
 * the lab corner, cool key on the computer corner) and a monitor bias glow.
 * decay = 0 keeps intensities predictable at this scene scale.
 */
function Spot({ target, ...props }) {
  const light = useRef();
  const aim = useMemo(() => new THREE.Object3D(), []);
  useEffect(() => {
    aim.position.set(...target);
    if (light.current) light.current.target = aim;
  }, [aim, target]);
  return (
    <>
      <primitive object={aim} />
      <spotLight ref={light} decay={0} penumbra={0.7} {...props} />
    </>
  );
}

const LAB_SPOT_TARGET = [-1.2, 0.05, 0.1];
const DESK_SPOT_TARGET = [1.0, 0.05, 0.0];

function Lights({ mobile }) {
  return (
    <>
      <hemisphereLight args={['#6f8cff', '#7a3dff', 0.55]} />
      <ambientLight color="#ffffff" intensity={0.12} />
      <Spot
        position={[-1.6, 2.6, 1.6]}
        target={LAB_SPOT_TARGET}
        color="#ffd9a8"
        intensity={3.4}
        angle={0.42}
        castShadow
        shadow-mapSize={mobile ? [512, 512] : [1024, 1024]}
        shadow-bias={-0.0005}
      />
      <Spot position={[1.6, 2.8, 1.4]} target={DESK_SPOT_TARGET} color="#a9d6ff" intensity={2.8} angle={0.5} castShadow={!mobile} />
      {/* bias light behind the monitors */}
      <pointLight position={[0.45, 0.45, -0.75]} color="#c04dff" intensity={1.6} distance={1.6} decay={0} />
      <pointLight position={[1.75, 0.6, -0.7]} color="#2fd3ff" intensity={1.1} distance={1.2} decay={0} />
      {/* scope screen glow */}
      <pointLight position={[-1.75, 0.45, 0.6]} color="#7ee0a5" intensity={0.6} distance={1.2} decay={0} />
    </>
  );
}

/* ---------- Frame pacing ----------
 * The scene only renders when asked. A capped ticker drives the small
 * animations, and shadow maps are baked once because the lights move with the rig.
 */
function FramePacer({ active, fps }) {
  const invalidate = useThree((state) => state.invalidate);
  const gl = useThree((state) => state.gl);
  const bakeShadow = useRef(true);

  useFrame(() => {
    if (!bakeShadow.current) return;
    bakeShadow.current = false;
    gl.shadowMap.autoUpdate = false;
    gl.shadowMap.needsUpdate = true;
  });

  useEffect(() => {
    onMacTextureLoad = invalidate;
    invalidate();
    return () => {
      onMacTextureLoad = () => {};
    };
  }, [gl, invalidate]);

  useEffect(() => {
    if (!active || reducedMotion) return undefined;
    const interval = 1000 / fps;
    let last = 0;
    let id = requestAnimationFrame(function tick(now) {
      if (now - last >= interval - 1) {
        last = now;
        invalidate();
      }
      id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [active, fps, invalidate]);

  return null;
}

function Ready({ onReady }) {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
}

function Scene({ active, mobile, onReady }) {
  const [loaded, setLoaded] = useState(false);
  const handleReady = useCallback(() => setLoaded(true), []);

  useEffect(() => {
    if (loaded) onReady?.();
  }, [loaded, onReady]);

  return (
    <>
      <Rig>
        <group scale={SCENE_SCALE}>
          <Lights mobile={mobile} />
          <Suspense fallback={null}>
            <Bench />
            <Ready onReady={handleReady} />
          </Suspense>
        </group>
      </Rig>
      {loaded && (
        <>
          <ContactShadows
            position={[0, FLOOR * SCENE_SCALE, 0]}
            scale={8}
            blur={2.8}
            opacity={0.35}
            far={1.5}
            frames={1}
            resolution={mobile ? 256 : 512}
          />
          <FramePacer active={active} fps={mobile ? 30 : 60} />
        </>
      )}
    </>
  );
}

const isMobile = () => window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;

export default function BenchScene({ active = true, onReady }) {
  const [mobile] = useState(isMobile);
  return (
    <Canvas
      frameloop="demand"
      dpr={mobile ? [1, 1.25] : [1, 1.75]}
      shadows="percentage"
      camera={{ fov: 32, position: [0, 2.1, 5.6] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.debug.checkShaderErrors = process.env.NODE_ENV !== 'production';
      }}
      aria-hidden="true"
    >
      <Scene active={active} mobile={mobile} onReady={onReady} />
    </Canvas>
  );
}
