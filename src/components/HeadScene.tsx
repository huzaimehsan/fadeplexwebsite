"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { START, type Person, type Texture } from "@/lib/hair/cuts";
import { POINTS, type Growth } from "@/lib/hair/grow";
import { loadHeads, type Heads } from "@/lib/hair/heads";

export type Look = { person: Person; cut: string; texture: Texture };

type Props = {
  look: Look;
  /** degrees from the front, -90 to 90 */
  turn: number;
  still: boolean;
  onReady: () => void;
  onError: () => void;
};

const PER_ROW = 42;
const IRIS = { value: new THREE.Vector2(0.264, -0.122) };

const hairVert = /* glsl */ `
precision highp sampler2D;
uniform sampler2D uFrom, uTo; uniform float uMix, uWidth;
varying vec3 vT, vP, vN; varying float vShade, vSeed, vK, vY;
float hash(float n){ return fract(sin(n*12.9898)*43758.5453); }
vec4 at(sampler2D s, int k){
  int row = gl_InstanceID / ${PER_ROW}, col = gl_InstanceID - row*${PER_ROW};
  return texelFetch(s, ivec2(col*${POINTS} + k, row), 0);
}
vec4 pick(int k){ return mix(at(uFrom,k), at(uTo,k), uMix); }
void main(){
  int k = int(position.y + .5);
  vec4 c = pick(k), a = pick(max(k-1,0)), b = pick(min(k+1,${POINTS - 1}));
  vec3 T = b.xyz - a.xyz;
  float len = length(T);
  T = len > 1e-6 ? T/len : vec3(0.,1.,0.);
  vSeed = hash(float(gl_InstanceID) + 1.);
  vK = position.y/float(${POINTS - 1});
  vec3 p = c.xyz;
  // rounded over the skull, a column below it
  vec3 n = normalize(vec3(p.x, max(p.y+.05, 0.)*.95 + .12, p.z+.05));
  vec4 mp = modelViewMatrix*vec4(p,1.);
  vT = normalize((modelViewMatrix*vec4(T,0.)).xyz);
  vec3 across = normalize(cross(vT, vec3(0.,0.,1.)) + 1e-5);
  float reach = distance(pick(0).xyz, pick(11).xyz);
  mp.xyz += across*position.x*uWidth*mix(.22,1.,smoothstep(.0,.09,reach))*(1.-.6*vK*vK)*(.75+.5*vSeed);
  vN = normalMatrix*n; vP = mp.xyz; vShade = c.w; vY = p.y;
  gl_Position = projectionMatrix*mp;
}`;

const hairFrag = /* glsl */ `
precision highp float;
uniform vec3 uLight; varying vec3 vT, vP, vN; varying float vShade, vSeed, vK, vY;
void main(){
  vec3 T = normalize(vT), V = normalize(-vP), N = normalize(vN);
  vec3 K = normalize(vec3(-.55,.75,.85)), G = normalize(uLight - vP);
  float tk = dot(T, normalize(K+V)), tg = dot(T, G);
  float kn = smoothstep(-.45,.95,dot(N,K)), gn = smoothstep(-.1,.9,dot(N,G));
  float edge = pow(1.-abs(dot(N,V)), 5.);
  float shine = pow(sqrt(max(0.,1.-tk*tk)), 46.), sheen = pow(sqrt(max(0.,1.-tk*tk)), 9.);
  vec3 base = mix(vec3(.012,.0065,.0036), vec3(.046,.024,.012), vSeed);
  float sh = vShade*vShade;
  vec3 c = base*(.22 + 1.5*kn*sqrt(max(0.,1.-pow(dot(T,K),2.))))*mix(.25,1.15,sh);
  c += (vec3(.30,.22,.16)*sheen*.055 + vec3(.72,.50,.33)*shine*.20*(.25+vSeed))*kn*sh;
  c += vec3(.50,1.,.03)*(pow(sqrt(max(0.,1.-tg*tg)),8.)*.10*gn*gn + edge*.95*smoothstep(-.35,.5,dot(N,G)))*mix(.12,1.,sh)*.5;
  c *= smoothstep(-2.45,-1.55,vY);
  gl_FragColor = vec4(pow(c, vec3(.4545)), 1.);
}`;

const skinVert = /* glsl */ `
attribute float aCover, aCoverTo; uniform float uMix;
varying vec3 vN, vP, vO, vH; varying float vCover;
void main(){ vH = normalMatrix*vec3(position.x, .35*position.y+.1, position.z); vec4 p = modelViewMatrix*vec4(position,1.); vP = p.xyz; vO = position; vN = normalMatrix*normal; vCover = mix(aCover, aCoverTo, uMix); gl_Position = projectionMatrix*p; }`;

const skinFrag = /* glsl */ `
precision highp float;
uniform vec3 uLight; uniform float uEye; uniform vec2 uIris; varying vec3 vN, vP, vO, vH; varying float vCover;
void main(){
  vec3 N = normalize(vN), V = normalize(-vP), K = normalize(vec3(-.55,.62,.85)), G = normalize(uLight-vP);
  float nk = dot(N,K);
  float wrap = max(0.,(nk+.25)/1.25);
  float hk = max(0.,dot(N,normalize(K+V)));
  float fr = pow(1.-max(0.,dot(N,V)), 3.);
  // a dark iris, so the face looks back at you
  float iris = uEye*(1.-smoothstep(.050,.058,distance(vec2(abs(vO.x),vO.y), uIris)));
  float pupil = uEye*(1.-smoothstep(.020,.026,distance(vec2(abs(vO.x),vO.y), uIris)));
  vec3 tone = mix(vec3(.132,.099,.080), vec3(.20,.20,.19), uEye);
  tone = mix(tone, vec3(.030,.014,.006), iris); tone = mix(tone, vec3(.004), pupil);
  vec3 c = tone*(pow(wrap,2.6)*1.25 + .035*max(0.,dot(N,vec3(.7,-.1,.7)))) + vec3(.17,.15,.135)*pow(hk,9.)*.40*(1.-uEye) + vec3(.6)*pow(hk,mix(60.,220.,uEye))*mix(.09,1.1,uEye);
  c = mix(c, vec3(.010,.008,.007)*(.4+wrap), vCover);
  // the light sits behind, so the front of the face stays out of it
  float reach = smoothstep(-.45,.3,dot(normalize(vH),G))*(1.-uEye);
  c += reach*vec3(.50,1.,.02)*(pow(max(0.,dot(N,G)),1.6)*.32 + fr*smoothstep(-.45,.5,dot(N,G))*1.4)*(1.-.5*vCover);
  // the bust falls away into the page
  c *= smoothstep(-1.95,-1.15,vO.y - .1*abs(vO.x))*(1.-smoothstep(.75,1.55,abs(vO.x)));
  gl_FragColor = vec4(pow(c, vec3(.4545)), 1.);
}`;

const strip = () => {
  const geo = new THREE.InstancedBufferGeometry();
  const v: number[] = [], index: number[] = [];
  for (let i = 0; i < POINTS; i++) v.push(-0.5, i, 0, 0.5, i, 0);
  for (let i = 0; i < POINTS - 1; i++) { const a = i * 2; index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  geo.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  geo.setIndex(index);
  return geo;
};

const makeTexture = (points: Float32Array, strands: number) => {
  const width = PER_ROW * POINTS, height = Math.ceil(strands / PER_ROW);
  const data = new Float32Array(width * height * 4);
  data.set(points);
  const t = new THREE.DataTexture(data, width, height, THREE.RGBAFormat, THREE.FloatType);
  t.needsUpdate = true;
  return t;
};

function Bust({ heads, look, turn, still, strands, onReady }: { heads: Heads; look: Look; turn: number; still: boolean; strands: number; onReady: () => void }) {
  const group = useRef<THREE.Group>(null);
  const { invalidate, viewport } = useThree();
  const mix = useRef(1);
  const shown = useRef<Person | null>(null);
  const cache = useRef(new Map<string, Growth>());
  const wanted = useRef("");

  const parts = useMemo(() => {
    const light = { value: new THREE.Vector3(3.2, 2.4, -7.6) };
    const blend = { value: 1 };
    const shapeOf = (who: "men" | "women") => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(heads[who].position, 3));
      g.setAttribute("aCover", new THREE.BufferAttribute(new Float32Array(heads.count), 1));
      g.setAttribute("aCoverTo", new THREE.BufferAttribute(new Float32Array(heads.count), 1));
      g.setIndex(new THREE.BufferAttribute(heads.index, 1));
      g.computeVertexNormals();
      g.addGroup(0, heads.eyeStart, 0);
      g.addGroup(heads.eyeStart, heads.index.length - heads.eyeStart, 1);
      return g;
    };
    const skin = (eye: number) => new THREE.ShaderMaterial({ vertexShader: skinVert, fragmentShader: skinFrag, uniforms: { uLight: light, uMix: blend, uEye: { value: eye }, uIris: IRIS } });
    const empty = makeTexture(new Float32Array(strands * POINTS * 4), strands);
    const hair = strip();
    hair.instanceCount = strands;
    const hairMat = new THREE.ShaderMaterial({
      vertexShader: hairVert, fragmentShader: hairFrag, side: THREE.DoubleSide,
      uniforms: { uLight: light, uMix: blend, uFrom: { value: empty }, uTo: { value: empty }, uWidth: { value: 0.0112 * Math.sqrt(32000 / strands) } },
    });
    return { light, blend, men: shapeOf("men"), women: shapeOf("women"), skins: [skin(0), skin(1)], hair, hairMat };
  }, [heads, strands]);
  const [mesh, setMesh] = useState<THREE.BufferGeometry | null>(null);

  // hair is grown off the main thread, then blended in
  useEffect(() => {
    const worker = new Worker(new URL("../lib/hair/worker.ts", import.meta.url), { type: "module" });
    const show = (key: string, g: Growth) => {
      const person = key.split("|")[0] as Person;
      const u = parts.hairMat.uniforms, geo = parts[person];
      const next = makeTexture(g.points, strands);
      const same = shown.current === person;
      const old = u.uFrom.value as THREE.Texture;
      u.uFrom.value = same ? u.uTo.value : next;
      if (old !== u.uFrom.value && old !== u.uTo.value) old.dispose();
      if (!same && u.uTo.value !== next) (u.uTo.value as THREE.Texture).dispose();
      u.uTo.value = next;
      const from = geo.getAttribute("aCover") as THREE.BufferAttribute, to = geo.getAttribute("aCoverTo") as THREE.BufferAttribute;
      from.copyArray(same ? to.array : g.cover); to.copyArray(g.cover);
      from.needsUpdate = to.needsUpdate = true;
      mix.current = same && !still ? 0 : 1;
      parts.blend.value = mix.current;
      if (!shown.current) onReady();
      shown.current = person;
      setMesh(geo);
      invalidate();
    };
    worker.onmessage = (e: MessageEvent<Growth & { key: string }>) => {
      cache.current.set(e.data.key, e.data);
      if (cache.current.size > 6) cache.current.delete(cache.current.keys().next().value!);
      if (e.data.key === wanted.current) show(e.data.key, e.data);
    };
    ask.current = (l: Look) => {
      const key = `${l.person}|${l.cut}|${l.texture}`;
      if (key === wanted.current) return;
      wanted.current = key;
      const hit = cache.current.get(key);
      if (hit) show(key, hit);
      else worker.postMessage({ key, person: l.person, cut: l.cut, texture: l.texture, field: heads[l.person].field, position: heads[l.person].position, strands });
    };
    return () => { wanted.current = ""; ask.current = () => {}; worker.terminate(); };
  }, [heads, parts, strands, still, invalidate, onReady]);
  const ask = useRef<(l: Look) => void>(() => {});
  useEffect(() => { ask.current(look); }, [look, parts, still]);
  useEffect(() => { invalidate(); }, [turn, invalidate]);

  useEffect(() => () => {
    [parts.men, parts.women, parts.hair, parts.hairMat, ...parts.skins].forEach((d) => d.dispose());
    (parts.hairMat.uniforms.uFrom.value as THREE.Texture).dispose();
    (parts.hairMat.uniforms.uTo.value as THREE.Texture).dispose();
  }, [parts]);

  // draws only while something is changing
  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.1);
    const goal = THREE.MathUtils.degToRad(turn);
    if (still) { g.rotation.y = goal; return; }
    mix.current = Math.min(1, mix.current + dt / 0.7);
    parts.blend.value = mix.current * mix.current * (3 - 2 * mix.current);
    g.rotation.y += (goal - g.rotation.y) * (1 - Math.exp(-dt * 9));
    if (mix.current < 1 || Math.abs(goal - g.rotation.y) > 0.0005) invalidate();
  });

  const women = look.person === "women";
  const scale = Math.min(women ? 0.98 : 1.1, viewport.width / 3.1);
  return (
    <group ref={group} rotation={[0.02, THREE.MathUtils.degToRad(START), 0]} scale={scale} position={[0, women ? 0.36 : 0.24, 0]}>
      {mesh && <mesh geometry={mesh} material={parts.skins} />}
      <mesh geometry={parts.hair} material={parts.hairMat} frustumCulled={false} />
    </group>
  );
}

export default function HeadScene({ look, turn, still, onReady, onError }: Props) {
  const [heads, setHeads] = useState<Heads | null>(null);
  const [strands] = useState(() => (window.innerWidth < 640 ? 15960 : 31920));

  useEffect(() => {
    let live = true;
    loadHeads("/media/heads.bin").then((h) => { if (live) setHeads(h); }).catch(onError);
    return () => { live = false; };
  }, [onError]);

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => { gl.outputColorSpace = THREE.LinearSRGBColorSpace; }}
      fallback={null}
      aria-hidden="true"
      style={{ touchAction: "pan-y" }}
    >
      {heads && <Bust heads={heads} look={look} turn={turn} still={still} strands={strands} onReady={onReady} />}
    </Canvas>
  );
}
