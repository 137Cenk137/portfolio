import { Component, Suspense, useEffect, useMemo, useRef } from 'react';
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
  pot: '#b5653f',
  leaf: '#4f8f4a',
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

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime;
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
 * public/models/oscilloscope.glb (compressed; original in models-src/) — "TDS-420 Digital Oscilloscope" by Marcos Silva (CC BY 4.0).
 * The model's screen part is blanked and our live ScopeScreen is placed on top of it.
 */

const SCOPE_MODEL = '/models/oscilloscope.glb';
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
function ModelProp({ url, width, baseRotation = NO_ROTATION, customize, ...props }) {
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
    holder.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(holder);
    const size = box.getSize(new THREE.Vector3());
    return {
      holder,
      scale: width / size.x,
      offset: [-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2],
    };
  }, [scene, baseRotation, width, customize]);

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

/* MacBook screen: drop a screenshot at src/assets/mac-screen.(png|jpg|jpeg|webp)
 * and it replaces the wallpaper. Without one the model's own wallpaper stays. */
const macScreens = import.meta.glob('../assets/mac-screen.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});
const MAC_SCREENSHOT = Object.values(macScreens)[0] ?? null;

function customizeMacbook(model) {
  if (!MAC_SCREENSHOT) return;
  const texture = new THREE.TextureLoader().load(MAC_SCREENSHOT);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = false; // glTF UV convention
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

/** One model with its own loading fallback and error fallback. */
function Prop({ fallback = null, ...props }) {
  return (
    <ModelBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <ModelProp {...props} />
      </Suspense>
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
  useFrame(({ clock }) => {
    if (!led.current || reducedMotion) return;
    led.current.emissiveIntensity = Math.sin(clock.elapsedTime * 3) > 0 ? 2.2 : 0.15;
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
  useFrame(({ clock }) => {
    if (!mat.current || reducedMotion) return;
    mat.current.emissiveIntensity = Math.sin(clock.elapsedTime * 3) > 0 ? 2.2 : 0.15;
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

/* ---------- Plant with sensor (Cibik) ---------- */

function Plant(props) {
  const leaves = useMemo(
    () =>
      Array.from({ length: 7 }).map((_, i) => {
        const a = (i / 7) * Math.PI * 2;
        return { a, tilt: 0.5 + (i % 3) * 0.15, h: 0.22 + (i % 2) * 0.06 };
      }),
    [],
  );
  return (
    <group {...props}>
      <mesh position={[0, 0.11, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.12, 0.22, 24]} />
        <meshStandardMaterial color={C.pot} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.215, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.01, 24]} />
        <meshStandardMaterial color="#3b2a1e" roughness={1} />
      </mesh>
      {leaves.map((l, i) => (
        <mesh
          key={i}
          position={[Math.cos(l.a) * 0.07, 0.22 + l.h / 2, Math.sin(l.a) * 0.07]}
          rotation={[Math.sin(l.a) * l.tilt, 0, -Math.cos(l.a) * l.tilt]}
          scale={[0.05, l.h, 0.025]}
          castShadow
        >
          <sphereGeometry args={[1, 12, 12]} />
          <meshStandardMaterial color={C.leaf} roughness={0.7} />
        </mesh>
      ))}
      {/* soil sensor */}
      <mesh position={[0.08, 0.3, 0.06]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.04, 0.2, 0.008]} />
        <meshStandardMaterial color={C.pcb} />
      </mesh>
      <mesh position={[0.09, 0.39, 0.064]}>
        <sphereGeometry args={[0.008, 8, 8]} />
        <meshStandardMaterial color="#7ee0a5" emissive="#7ee0a5" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

/* ---------- Table + rig ---------- */

/** Code-drawn table. Top surface at y = 0.05, feet at y = FLOOR. */
const FLOOR = -1.665;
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
 * Left: a small lab bench (oscilloscope, power supply, multimeter, circuit).
 * Right: the computer desk (monitors, keyboard, MacBook).
 * Each group's origin is its table top centre; top surface at y = 0.05.
 */
const SCENE_SCALE = 0.8;
const SCOPE_FALLBACK = <Oscilloscope position={[-0.75, 0.25, -0.2]} rotation={[0, 0.2, 0]} />;

function LabBench(props) {
  return (
    <group {...props}>
      <Table width={2.8} depth={1.4} />
      <pointLight position={[-0.75, 0.8, 0.9]} color="#7ee0a5" intensity={1.2} distance={2.4} />
      <ModelBoundary fallback={SCOPE_FALLBACK}>
        <Suspense fallback={SCOPE_FALLBACK}>
          <ModelOscilloscope position={[-0.72, 0.05, -0.22]} rotation={[0, 0.2, 0]} />
        </Suspense>
      </ModelBoundary>
      <Prop url="/models/power-supply-unit.glb" baseRotation={PSU_ROTATION} width={0.45} position={[0.4, 0.05, -0.27]} rotation={[0, -0.12, 0]} />
      <Prop url="/models/multimeter.glb" width={0.26} position={[1.08, 0.05, 0.22]} rotation={[0, -0.35, 0]} />
      <Plant position={[1.1, 0.05, -0.42]} scale={1.0} />

      {/* the circuit */}
      <DevBoard position={[-0.62, 0.07, 0.42]} rotation={[0, -0.1, 0]} />
      <Prop
        url="/models/arduino-breadboard.glb"
        width={0.8}
        position={[0.22, 0.05, 0.4]}
        fallback={<Breadboard position={[0.22, 0.08, 0.4]} />}
      />
      <BlinkingLed position={[0.46, 0.125, 0.4]} />
      {/* probe cable: scope → dev board */}
      <Wire points={[[-0.98, 0.14, 0.16], [-0.95, 0.1, 0.36], [-0.86, 0.1, 0.46], [-0.78, 0.12, 0.42]]} color={C.raw} />
      {/* jumper wires: dev board → breadboard */}
      <Wire points={[[-0.45, 0.11, 0.54], [-0.27, 0.28, 0.55], [-0.08, 0.12, 0.47]]} color="#d94a3c" radius={0.008} />
      <Wire points={[[-0.43, 0.11, 0.3], [-0.25, 0.25, 0.3], [-0.06, 0.12, 0.33]]} color="#3c7bd9" radius={0.008} />
      {/* bench supply leads → breadboard rails */}
      <Wire points={[[0.5, 0.1, 0.2], [0.56, 0.16, 0.26], [0.58, 0.11, 0.31]]} color="#d94a3c" radius={0.01} />
      <Wire points={[[0.42, 0.1, 0.2], [0.48, 0.15, 0.27], [0.52, 0.11, 0.31]]} color="#222222" radius={0.01} />
      {/* multimeter probes → circuit */}
      <Wire points={[[1.0, 0.07, 0.05], [0.85, 0.2, 0.25], [0.6, 0.12, 0.5]]} color="#d94a3c" radius={0.006} />
      <Wire points={[[1.04, 0.07, 0.05], [0.9, 0.18, 0.35], [0.66, 0.12, 0.52]]} color="#222222" radius={0.006} />
    </group>
  );
}

function ComputerDesk(props) {
  return (
    <group {...props}>
      <Prop
        url="/models/computer-desk.glb"
        baseRotation={DESK_ROTATION}
        width={2.8}
        position={[0, FLOOR, 0]}
        fallback={<Table width={2.8} depth={1.4} />}
      />
      <Prop
        url="/models/curved-monitor.glb"
        baseRotation={MONITOR_ROTATION}
        customize={customizeMonitor}
        width={1.2}
        position={[-0.05, 0.05, -0.38]}
      />
      <PortraitMonitor position={[0.98, 0.05, -0.3]} rotation={[0, -0.35, 0]} />
      <Prop url="/models/gaming-keyboard.glb" baseRotation={KEYBOARD_ROTATION} width={0.8} position={[-0.05, 0.05, 0.3]} />
      <Prop
        url="/models/macbook.glb"
        customize={customizeMacbook}
        width={0.7}
        position={[-0.95, 0.05, 0.12]}
        rotation={[0, 0.25, 0]}
        fallback={<Laptop position={[-0.95, 0.07, 0.12]} rotation={[0, 0.25, 0]} scale={0.7} />}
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
    camera.lookAt(0, -0.22, 0);
  }, [camera, size]);

  useFrame(({ pointer }, delta) => {
    if (!group.current || reducedMotion) return;
    const g = group.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.22, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.05, 3, delta);
  });

  return <group ref={group}>{children}</group>;
}

export default function BenchScene({ active = true }) {
  return (
    <Canvas
      frameloop={active && !reducedMotion ? 'always' : 'demand'}
      dpr={[1, 1.75]}
      shadows
      camera={{ fov: 32, position: [0, 2.1, 5.6] }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <Rig>
        <group scale={SCENE_SCALE}>
          <LabBench position={[-1.5, 0, 0]} />
          <ComputerDesk position={[1.5, 0, 0]} />
        </group>
      </Rig>
      <ContactShadows position={[0, FLOOR * SCENE_SCALE, 0]} scale={8} blur={2.8} opacity={0.35} far={1.5} />
    </Canvas>
  );
}
