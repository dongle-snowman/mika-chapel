import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

export const CHARACTER_CATALOG = [
  {
    id: 'female_1',
    gender: 'female',
    label: '로즈 데일리',
    desc: '포니테일 · 로즈 룩',
    url: './assets/characters/female_1.glb',
    swatches: ['#e79bb6', '#3d4c66'],
    shoeColor: 0x6b3f35,
    palette: {
      Skin: { color: 0xffe4cc, roughness: 0.58, emissive: 0x4d2515, emissiveIntensity: 0.08 },
      Eyes: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Face: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Brows: { color: 0x8a5b3c, roughness: 0.65 },
      Hair: { color: 0x6b4228, roughness: 0.54 },
      Shirt: { color: 0xe79bb6, roughness: 0.64 },
      Pants: { color: 0x3d4c66, roughness: 0.68 },
      Belt: { color: 0xdab06e, roughness: 0.45, metalness: 0.18 },
      Shoes: { color: 0x6b3f35, roughness: 0.48 },
    },
  },
  {
    id: 'female_2',
    gender: 'female',
    label: '크림 롱코트',
    desc: '허니 단발 · 크림 코트',
    url: './assets/characters/female_2.glb',
    swatches: ['#eedcc8', '#9b455b'],
    shoeColor: 0x6e4736,
    palette: {
      Skin: { color: 0xffe4cc, roughness: 0.58, emissive: 0x4d2515, emissiveIntensity: 0.08 },
      Eyes: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Face: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Brows: { color: 0x8c623d, roughness: 0.65 },
      Hair: { color: 0xb07c4b, roughness: 0.54 },
      Main: { color: 0xeedcc8, roughness: 0.66 },
      Black: { color: 0x9b455b, roughness: 0.62 },
      Brown: { color: 0x4b3b36, roughness: 0.68 },
      Shoes: { color: 0x6e4736, roughness: 0.48 },
    },
  },
  {
    id: 'female_3',
    gender: 'female',
    label: '코코아 투피스',
    desc: '포니테일 · 단정한 정장',
    url: './assets/characters/female_3.glb',
    swatches: ['#7a5c54', '#d47a92'],
    shoeColor: 0x4a2e26,
    palette: {
      Skin: { color: 0xffe4cc, roughness: 0.58, emissive: 0x4d2515, emissiveIntensity: 0.08 },
      Eyes: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Face: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Brows: { color: 0x5c3c2a, roughness: 0.65 },
      Hair: { color: 0x4a2f21, roughness: 0.54 },
      Black: { color: 0x7a5c54, roughness: 0.64 },
      Shirt: { color: 0xfdf7f2, roughness: 0.56 },
      Details: { color: 0xd47a92, roughness: 0.46 },
      Belt: { color: 0xd4a373, roughness: 0.46, metalness: 0.16 },
      Shoes: { color: 0x4a2e26, roughness: 0.45 },
    },
  },
  {
    id: 'female_4',
    gender: 'female',
    label: '라벤더 웨이브',
    desc: '와인 단발 · 라벤더 룩',
    url: './assets/characters/female_4.glb',
    swatches: ['#c5b0e0', '#494460'],
    shoeColor: 0x5c3b46,
    palette: {
      Skin: { color: 0xffe4cc, roughness: 0.58, emissive: 0x4d2515, emissiveIntensity: 0.08 },
      Eyes: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Face: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Brows: { color: 0x733e44, roughness: 0.65 },
      Hair: { color: 0x8a4b52, roughness: 0.54 },
      Shirt: { color: 0xc5b0e0, roughness: 0.64 },
      Pants: { color: 0x494460, roughness: 0.68 },
      Belt: { color: 0xe0b589, roughness: 0.45, metalness: 0.18 },
      Shoes: { color: 0x5c3b46, roughness: 0.48 },
    },
  },
  {
    id: 'female_5',
    gender: 'female',
    label: '스카이 스카프',
    desc: '웨이브 · 스카프 룩',
    url: './assets/characters/female_5.glb',
    swatches: ['#a9cde6', '#c85a72'],
    shoeColor: 0x3f3344,
    palette: {
      Skin: { color: 0xffe4cc, roughness: 0.58, emissive: 0x4d2515, emissiveIntensity: 0.08 },
      Eyes: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Face: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Brows: { color: 0x4d342a, roughness: 0.65 },
      Hair: { color: 0x3a251d, roughness: 0.52 },
      Clothes: { color: 0xa9cde6, roughness: 0.62 },
      Band: { color: 0xc85a72, roughness: 0.48 },
      DarkClothes: { color: 0x2f3b52, roughness: 0.68 },
      Shoes: { color: 0x3f3344, roughness: 0.46 },
    },
  },
  {
    id: 'male_1',
    gender: 'male',
    label: '클래식 수트',
    desc: '네이비 정장 · 타이',
    url: './assets/characters/male_1.glb',
    swatches: ['#243347', '#9f1239'],
    shoeColor: 0x241c18,
    palette: {
      Skin: { color: 0xfeddc2, roughness: 0.6, emissive: 0x472312, emissiveIntensity: 0.07 },
      Eyes: { color: 0x1c1513, roughness: 0.24, metalness: 0.05 },
      Face: { color: 0x1c1513, roughness: 0.24, metalness: 0.05 },
      Brows: { color: 0x4a3122, roughness: 0.65 },
      Hair: { color: 0x3b2517, roughness: 0.58 },
      Black: { color: 0x243347, roughness: 0.64 },
      Shirt: { color: 0xf8fafc, roughness: 0.55 },
      Details: { color: 0x9f1239, roughness: 0.45 },
      Belt: { color: 0x5c3a21, roughness: 0.52 },
      Shoes: { color: 0x241c18, roughness: 0.42 },
    },
  },
  {
    id: 'male_2',
    gender: 'male',
    label: '카멜 롱코트',
    desc: '브라운 헤어 · 카멜 코트',
    url: './assets/characters/male_2.glb',
    swatches: ['#b8936b', '#323b48'],
    shoeColor: 0x3b261a,
    palette: {
      Skin: { color: 0xfeddc2, roughness: 0.6, emissive: 0x472312, emissiveIntensity: 0.07 },
      Eyes: { color: 0x1c1513, roughness: 0.24, metalness: 0.05 },
      Face: { color: 0x1c1513, roughness: 0.24, metalness: 0.05 },
      Brows: { color: 0x523927, roughness: 0.65 },
      Hair: { color: 0x4d3422, roughness: 0.58 },
      Main: { color: 0xb8936b, roughness: 0.66 },
      Black: { color: 0xf3eee6, roughness: 0.6 },
      Brown: { color: 0x323b48, roughness: 0.68 },
      Shoes: { color: 0x3b261a, roughness: 0.44 },
    },
  },
  {
    id: 'male_3',
    gender: 'male',
    label: '빈티지 셔츠',
    desc: '서스펜더 · 스카이 셔츠',
    url: './assets/characters/male_3.glb',
    swatches: ['#c4d8eb', '#7c4d32'],
    shoeColor: 0x2f221b,
    palette: {
      Skin: { color: 0xfeddc2, roughness: 0.6, emissive: 0x472312, emissiveIntensity: 0.07 },
      Eyes: { color: 0x1c1513, roughness: 0.24, metalness: 0.05 },
      Face: { color: 0x1c1513, roughness: 0.24, metalness: 0.05 },
      Brows: { color: 0x463022, roughness: 0.65 },
      Hair: { color: 0x3f2b1f, roughness: 0.58 },
      Shirt: { color: 0xc4d8eb, roughness: 0.58 },
      Detail: { color: 0x7c4d32, roughness: 0.52 },
      Pants: { color: 0x3b424d, roughness: 0.68 },
      Belt: { color: 0x5c3a21, roughness: 0.52 },
      Shoes: { color: 0x2f221b, roughness: 0.44 },
    },
  },
];

const CATALOG_MAP = new Map(CHARACTER_CATALOG.map((c) => [c.id, c]));

export function normalizeCharacterId(characterId, fallbackGender = 'female') {
  if (characterId && CATALOG_MAP.has(characterId)) return characterId;
  return fallbackGender === 'male' ? 'male_1' : 'female_1';
}

export function getCharacterSpec(characterId, fallbackGender = 'female') {
  return CATALOG_MAP.get(normalizeCharacterId(characterId, fallbackGender));
}

const MODEL_CACHE = {}; // id -> { scene }
const LOAD_PROMISES = {}; // id -> Promise
let sharedAnimations = null; // 6 animations loaded once from female_1.glb
const loader = new GLTFLoader();

// Shared textures & geometries
let sharedLaceTex = null;
let sharedVeilGeo = null;
let sharedShadowTex = null;

function getContactShadowTexture() {
  if (sharedShadowTex) return sharedShadowTex;
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 6, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(10, 12, 20, 0.48)');
  grad.addColorStop(0.55, 'rgba(10, 12, 20, 0.22)');
  grad.addColorStop(1, 'rgba(10, 12, 20, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  sharedShadowTex = tex;
  return tex;
}

function getLaceVeilTexture() {
  if (sharedLaceTex) return sharedLaceTex;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  // Sheer ivory tulle base
  ctx.fillStyle = 'rgba(255, 252, 246, 0.34)';
  ctx.fillRect(0, 0, size, size);

  // Delicate diagonal tulle mesh
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.26)';
  ctx.lineWidth = 1;
  const step = 16;
  for (let i = -size; i < size * 2; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + size, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i + size, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
  }

  // Floral lace medallions
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.86)';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.66)';
  ctx.lineWidth = 1.5;
  for (let y = 16; y < size - 24; y += 32) {
    for (let x = 16; x < size; x += 32) {
      const ox = (Math.floor(y / 32) % 2) * 16;
      const cx = (x + ox) % size;
      ctx.beginPath();
      ctx.arc(cx, y, 6.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, y, 2.0, 0, Math.PI * 2);
      ctx.fill();
      for (let p = 0; p < 6; p++) {
        const a = (p / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * 8.8, y + Math.sin(a) * 8.8, 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Scalloped lace hem along the bottom edge
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.fillStyle = 'rgba(255, 252, 248, 0.8)';
  ctx.lineWidth = 2.2;
  for (let x = 0; x < size; x += 24) {
    ctx.beginPath();
    ctx.arc(x + 12, size - 14, 11, 0, Math.PI);
    ctx.fill();
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(3, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  sharedLaceTex = tex;
  return tex;
}

/**
 * Builds a softly draped open-front mantilla chapel veil (미사보) fitted to the exact
 * Head bone inverseBindMatrix frame (hair crown top = y +1.023, hair back z = -0.757).
 */
function getMantillaVeilGeometry() {
  if (sharedVeilGeo) return sharedVeilGeo;

  const uSegs = 28;
  const vSegs = 18;
  const positions = [];
  const uvs = [];
  const indices = [];

  const thetaStart = 1.02;
  const thetaEnd = Math.PI * 2 - 1.02;

  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs;

    for (let iu = 0; iu <= uSegs; iu++) {
      const u = iu / uSegs;
      const theta = thetaStart + u * (thetaEnd - thetaStart);
      const backWeight = Math.sin(u * Math.PI);

      let rx, rz, y;
      if (v < 0.36) {
        const t = v / 0.36;
        const elev = (1 - t) * (Math.PI * 0.48);
        const c = Math.cos(elev);
        rx = 0.03 + c * 0.58;
        rz = 0.03 + c * (0.58 + backWeight * 0.14);
        y = 0.72 + Math.sin(elev) * 0.34;
      } else {
        const t = (v - 0.36) / 0.64;
        const gentleWave = Math.sin(u * Math.PI * 6) * 0.02 * t * backWeight;
        const drapeCurve = Math.sin(t * Math.PI * 0.65) * (0.04 + backWeight * 0.07);
        rx = 0.61 + drapeCurve + gentleWave;
        rz = 0.61 + backWeight * 0.16 + drapeCurve + gentleWave;
        const dropLength = 0.56 + backWeight * 0.48;
        y = 0.72 - t * dropLength;
      }

      const zShift = -0.04 - v * backWeight * 0.04;
      const x = Math.sin(theta) * rx;
      const z = Math.cos(theta) * rz + zShift;

      positions.push(x, y, z);
      uvs.push(u, 1 - v);
    }
  }

  for (let iv = 0; iv < vSegs; iv++) {
    for (let iu = 0; iu < uSegs; iu++) {
      const a = iv * (uSegs + 1) + iu;
      const b = a + 1;
      const c = a + (uSegs + 1);
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  sharedVeilGeo = geo;
  return geo;
}

function createNameTagTexture(text, isRemote = false) {
  const c = document.createElement('canvas');
  c.width = 360;
  c.height = 76;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);

  ctx.fillStyle = isRemote ? 'rgba(20, 34, 58, 0.78)' : 'rgba(15, 23, 42, 0.74)';
  ctx.beginPath();
  ctx.roundRect(14, 12, 332, 52, 26);
  ctx.fill();
  ctx.strokeStyle = isRemote ? 'rgba(147, 197, 253, 0.78)' : 'rgba(253, 230, 138, 0.68)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = isRemote ? '#dbeafe' : '#fde68a';
  ctx.font = 'bold 25px Pretendard, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`† ${text}`, c.width / 2, c.height / 2 + 1);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSpeechBubbleTexture(text) {
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = 96;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);

  ctx.fillStyle = 'rgba(255, 251, 235, 0.94)';
  ctx.beginPath();
  ctx.roundRect(14, 10, 452, 62, 31);
  ctx.fill();
  ctx.strokeStyle = 'rgba(217, 119, 6, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 251, 235, 0.94)';
  ctx.beginPath();
  ctx.moveTo(226, 70);
  ctx.lineTo(254, 70);
  ctx.lineTo(240, 86);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#1e293b';
  ctx.font = '600 26px Pretendard, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, c.width / 2, 42);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShoeMesh(gender, shoeColor) {
  const isFemale = gender === 'female';
  const shoeGroup = new THREE.Group();

  const upperMat = new THREE.MeshStandardMaterial({
    color: shoeColor ?? (isFemale ? 0x6b3f35 : 0x241c18),
    roughness: isFemale ? 0.45 : 0.36,
    metalness: 0.08,
  });
  const soleMat = new THREE.MeshStandardMaterial({
    color: isFemale ? 0xf7efe4 : 0x161210,
    roughness: 0.72,
  });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), upperMat);
  body.scale.set(0.95, 0.58, 1.48);
  body.position.set(0, 0.435, -0.135);
  body.castShadow = true;
  body.receiveShadow = true;
  shoeGroup.add(body);

  const toe = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), upperMat);
  toe.scale.set(0.98, 0.56, 1.05);
  toe.position.set(0, 0.455, -0.255);
  toe.castShadow = true;
  shoeGroup.add(toe);

  const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.152, 0.048, 16), soleMat);
  sole.scale.set(0.98, 1, 1.56);
  sole.position.set(0, 0.502, -0.14);
  sole.receiveShadow = true;
  shoeGroup.add(sole);

  if (isFemale) {
    const strapMat = new THREE.MeshStandardMaterial({ color: 0xf7efe4, roughness: 0.5 });
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.018, 8, 16, Math.PI), strapMat);
    strap.position.set(0, 0.42, -0.105);
    strap.rotation.x = Math.PI * 0.92;
    shoeGroup.add(strap);

    const buckle = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.3, metalness: 0.7 })
    );
    buckle.position.set(0, 0.365, -0.16);
    shoeGroup.add(buckle);
  }

  shoeGroup.rotation.x = 0.09;
  return shoeGroup;
}

/**
 * Loads a single character GLB on demand (and ensures shared animations from female_1.glb are ready).
 */
export async function ensureCharacterLoaded(characterId) {
  const id = normalizeCharacterId(characterId);
  const loads = [];

  // Always make sure female_1.glb is loaded once for the 6 shared animations
  if (!sharedAnimations) {
    loads.push(loadSingleGlb('female_1'));
  }
  if (id !== 'female_1' && !MODEL_CACHE[id]) {
    loads.push(loadSingleGlb(id));
  }
  if (loads.length > 0) {
    await Promise.all(loads);
  }
  return MODEL_CACHE[id];
}

function loadSingleGlb(id) {
  if (MODEL_CACHE[id]) return Promise.resolve(MODEL_CACHE[id]);
  if (LOAD_PROMISES[id]) return LOAD_PROMISES[id];

  const spec = getCharacterSpec(id);
  LOAD_PROMISES[id] = new Promise((resolve, reject) => {
    loader.load(
      spec.url,
      (gltf) => {
        MODEL_CACHE[id] = { scene: gltf.scene };
        if (gltf.animations && gltf.animations.length > 0 && !sharedAnimations) {
          sharedAnimations = gltf.animations;
        }
        resolve(MODEL_CACHE[id]);
      },
      undefined,
      (err) => {
        delete LOAD_PROMISES[id];
        reject(err);
      }
    );
  });
  return LOAD_PROMISES[id];
}

export async function preloadCharacterAssets(initialCharacterId = 'female_1') {
  await ensureCharacterLoaded(initialCharacterId);
  return MODEL_CACHE;
}

// Reusable scratch math objects (zero per-frame GC allocations)
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _vAim = new THREE.Vector3();
const _vD = new THREE.Vector3();
const _qParent = new THREE.Quaternion();
const _qChar = new THREE.Quaternion();
const _qLocalTarget = new THREE.Quaternion();
const _qDelta = new THREE.Quaternion();
const _qEuler = new THREE.Quaternion();
const _euler = new THREE.Euler();
const _upY = new THREE.Vector3(0, 1, 0);

function aimBoneTowardCharDir(bone, charRoot, desiredDirChar, weight) {
  if (!bone || !bone.parent || weight <= 0.001) return;

  bone.parent.getWorldQuaternion(_qParent);
  charRoot.getWorldQuaternion(_qChar);

  _vA.copy(desiredDirChar).normalize().applyQuaternion(_qChar);
  _qParent.invert();
  _vA.applyQuaternion(_qParent).normalize();

  _vB.copy(_upY).applyQuaternion(bone.quaternion).normalize();

  _qDelta.setFromUnitVectors(_vB, _vA);
  _qLocalTarget.copy(_qDelta).multiply(bone.quaternion).normalize();
  bone.quaternion.slerp(_qLocalTarget, weight);
  bone.updateMatrixWorld(true);
}

function aimBoneTowardCharPoint(bone, charRoot, targetPointChar, weight) {
  if (!bone || weight <= 0.001) return;
  bone.getWorldPosition(_vC);
  charRoot.worldToLocal(_vC);
  _vAim.copy(targetPointChar).sub(_vC);
  if (_vAim.lengthSq() < 0.00001) return;
  aimBoneTowardCharDir(bone, charRoot, _vAim, weight);
}

function applyLocalEulerOverlay(bone, rx, ry, rz, weight) {
  if (!bone || weight <= 0.001) return;
  _euler.set(rx, ry, rz, 'XYZ');
  _qEuler.setFromEuler(_euler);
  _qLocalTarget.copy(bone.quaternion).multiply(_qEuler);
  bone.quaternion.slerp(_qLocalTarget, weight);
  bone.updateMatrixWorld(true);
}

export class ChapelAvatar {
  constructor({ characterId, gender = 'female', hasVeil = true, name = 'meekaa', scale = 0.49, isRemote = false } = {}) {
    this.group = new THREE.Group();
    this.characterId = normalizeCharacterId(characterId, gender);
    this.gender = getCharacterSpec(this.characterId).gender;
    this.hasVeil = hasVeil;
    this.name = name;
    this.modelScale = scale;
    this.isRemote = isRemote;

    this.modelRoot = null;
    this.mixer = null;
    this.actions = {};
    this.activeClipName = null;
    this.bones = {};
    this.veilMesh = null;
    this._loadToken = 0;

    // Smooth action state values
    this.isPraying = false;
    this.prayBlend = 0;
    this.signCrossTimer = 0;
    this.candleTimer = 0;
    this.speechTimer = 0;
    this.speechDuration = 3.6;
    this.targetYaw = 0;
    this.hasInitYaw = false;

    // Ground contact shadow disc right under the shoes
    this.contactShadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.42, 24),
      new THREE.MeshBasicMaterial({
        map: getContactShadowTexture(),
        transparent: true,
        depthWrite: false,
      })
    );
    this.contactShadow.rotation.x = -Math.PI / 2;
    this.contactShadow.position.y = 0.008;
    this.group.add(this.contactShadow);

    // Golden floor prayer halo ring
    this.prayerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.42, 0.54, 36),
      new THREE.MeshBasicMaterial({
        color: 0xfde68a,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.prayerRing.rotation.x = -Math.PI / 2;
    this.prayerRing.position.y = 0.012;
    this.prayerRing.visible = false;
    this.group.add(this.prayerRing);

    // Floating name sprite positioned cleanly above veil
    this.nameSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createNameTagTexture(this.name, this.isRemote),
        transparent: true,
        depthWrite: false,
      })
    );
    this.nameSprite.scale.set(1.38, 0.29, 1);
    this.nameSprite.position.set(0, 1.98, 0);
    this.group.add(this.nameSprite);

    // Floating quiet greeting speech bubble
    this.speechSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
      })
    );
    this.speechSprite.scale.set(1.9, 0.38, 1);
    this.speechSprite.position.set(0, 2.36, 0);
    this.speechSprite.visible = false;
    this.group.add(this.speechSprite);

    this.rebuildModel();
  }

  getBone(name) {
    return this.bones[name] || this.bones[name.replace(/\./g, '')] || null;
  }

  rebuildModel() {
    const cached = MODEL_CACHE[this.characterId];
    if (!cached || !sharedAnimations) {
      // Lazy-load on demand if not cached yet
      const token = ++this._loadToken;
      ensureCharacterLoaded(this.characterId)
        .then(() => {
          if (this._loadToken === token) this.rebuildModel();
        })
        .catch((err) => console.warn(`[ChapelAvatar] Failed to load ${this.characterId}:`, err));
      return;
    }

    if (this.modelRoot) {
      if (this.mixer) this.mixer.stopAllAction();
      this.group.remove(this.modelRoot);
      this.modelRoot = null;
      this.mixer = null;
      this.actions = {};
      this.bones = {};
      this.veilMesh = null;
      this.activeClipName = null;
    }

    const spec = getCharacterSpec(this.characterId);
    this.gender = spec.gender;

    const cloned = SkeletonUtils.clone(cached.scene);
    cloned.scale.setScalar(this.modelScale);
    cloned.position.y = 0.032;

    const palette = spec.palette;
    cloned.traverse((obj) => {
      if (obj.isBone) {
        this.bones[obj.name] = obj;
      }
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.frustumCulled = false;

        const srcMat = obj.material;
        const mat = srcMat.clone();
        const cfg = palette[srcMat.name];
        if (cfg) {
          mat.color.setHex(cfg.color);
          if (cfg.roughness !== undefined) mat.roughness = cfg.roughness;
          if (cfg.metalness !== undefined) mat.metalness = cfg.metalness;
          if (cfg.emissive !== undefined) {
            mat.emissive.setHex(cfg.emissive);
            mat.emissiveIntensity = cfg.emissiveIntensity ?? 0.08;
          }
        }
        obj.material = mat;
      }
    });

    // Attach delicate facial charm & draped lace chapel veil to Head bone
    const headBone = this.getBone('Head');
    if (headBone) {
      const blushMat = new THREE.MeshBasicMaterial({
        color: 0xfb7185,
        transparent: true,
        opacity: this.gender === 'female' ? 0.44 : 0.2,
        depthWrite: false,
      });
      const blushGeo = new THREE.CircleGeometry(0.088, 18);
      [-0.3, 0.3].forEach((bx) => {
        const blush = new THREE.Mesh(blushGeo, blushMat);
        blush.position.set(bx, 0.255, 0.485);
        blush.scale.set(1.25, 0.78, 1);
        blush.rotation.y = bx > 0 ? 0.44 : -0.44;
        headBone.add(blush);
      });

      const sparkleMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const bigSparkle = new THREE.SphereGeometry(0.025, 8, 8);
      const smallSparkle = new THREE.SphereGeometry(0.013, 6, 6);
      [-0.244, 0.244].forEach((ex) => {
        const dot1 = new THREE.Mesh(bigSparkle, sparkleMat);
        dot1.position.set(ex + 0.016, 0.452, 0.502);
        dot1.scale.set(1, 1, 0.5);
        const dot2 = new THREE.Mesh(smallSparkle, sparkleMat);
        dot2.position.set(ex - 0.016, 0.378, 0.496);
        dot2.scale.set(1, 1, 0.5);
        headBone.add(dot1, dot2);
      });

      const smileGeo = new THREE.TorusGeometry(0.072, 0.011, 6, 14, Math.PI * 0.75);
      const smileMat = new THREE.MeshBasicMaterial({
        color: this.gender === 'female' ? 0xc06c78 : 0x7c4f44,
      });
      const smile = new THREE.Mesh(smileGeo, smileMat);
      smile.position.set(0, 0.215, 0.502);
      smile.rotation.z = Math.PI * 1.125;
      headBone.add(smile);

      if (this.gender === 'female') {
        const veilMat = new THREE.MeshStandardMaterial({
          map: getLaceVeilTexture(),
          color: 0xffffff,
          transparent: true,
          opacity: 0.9,
          roughness: 0.82,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        this.veilMesh = new THREE.Mesh(getMantillaVeilGeometry(), veilMat);
        this.veilMesh.renderOrder = 2;
        this.veilMesh.visible = this.hasVeil;
        headBone.add(this.veilMesh);
      }
    }

    // Attach sculpted 3D shoes matching this character's palette
    const lowerLegL = this.getBone('LowerLeg.L');
    const lowerLegR = this.getBone('LowerLeg.R');
    if (lowerLegL) {
      const shoeL = createShoeMesh(this.gender, spec.shoeColor);
      shoeL.position.x = -0.008;
      lowerLegL.add(shoeL);
    }
    if (lowerLegR) {
      const shoeR = createShoeMesh(this.gender, spec.shoeColor);
      shoeR.position.x = 0.008;
      lowerLegR.add(shoeR);
    }

    // Bind shared animations onto this character's identical 23-bone rig
    this.mixer = new THREE.AnimationMixer(cloned);
    for (const clip of sharedAnimations) {
      const action = this.mixer.clipAction(clip);
      if (clip.name === 'Idle') {
        action.timeScale = 0.85;
      } else if (clip.name === 'Walk') {
        action.timeScale = 1.15;
      } else if (clip.name === 'SitDown' || clip.name === 'StandUp' || clip.name === 'PickUp') {
        action.setLoop(THREE.LoopOnce, 1);
        action.clampWhenFinished = true;
      }
      this.actions[clip.name] = action;
    }

    if (this.actions['Idle']) {
      this.actions['Idle'].play();
      this.activeClipName = 'Idle';
    }

    this.modelRoot = cloned;
    this.group.add(cloned);
  }

  fadeToClip(clipName, fadeDuration = 0.24) {
    if (this.activeClipName === clipName) return;
    const next = this.actions[clipName];
    if (!next) return;
    const prev = this.activeClipName ? this.actions[this.activeClipName] : null;
    next.reset().setEffectiveWeight(1).play();
    if (prev && prev !== next) {
      prev.crossFadeTo(next, fadeDuration, true);
    }
    this.activeClipName = clipName;
  }

  async setCharacter(characterId, fallbackGender = 'female') {
    const nextId = normalizeCharacterId(characterId, fallbackGender);
    if (this.characterId === nextId && this.modelRoot) return;
    const token = ++this._loadToken;
    await ensureCharacterLoaded(nextId);
    if (this._loadToken === token) {
      this.characterId = nextId;
      this.gender = getCharacterSpec(nextId).gender;
      this.rebuildModel();
    }
  }

  setGender(gender) {
    const targetId = gender === 'male' ? 'male_1' : 'female_1';
    this.setCharacter(targetId, gender);
  }

  setVeil(hasVeil) {
    this.hasVeil = hasVeil;
    if (this.veilMesh) {
      this.veilMesh.visible = this.gender === 'female' && this.hasVeil;
    }
  }

  setName(name) {
    if (this.name === name) return;
    this.name = name;
    if (this.nameSprite) {
      if (this.nameSprite.material.map) this.nameSprite.material.map.dispose();
      this.nameSprite.material.map = createNameTagTexture(this.name, this.isRemote);
      this.nameSprite.material.needsUpdate = true;
    }
  }

  showSpeechBubble(text, duration = 3.6) {
    if (!text || !this.speechSprite) return;
    if (this.speechSprite.material.map) this.speechSprite.material.map.dispose();
    this.speechSprite.material.map = createSpeechBubbleTexture(text);
    this.speechSprite.material.needsUpdate = true;
    this.speechDuration = duration;
    this.speechTimer = duration;
    this.speechSprite.visible = true;
  }

  setPraying(praying) {
    this.isPraying = Boolean(praying);
  }

  triggerSignOfCross() {
    this.signCrossTimer = 2.2;
  }

  triggerCandleAction() {
    this.candleTimer = 1.25;
  }

  setFacingYaw(yaw, immediate = false) {
    this.targetYaw = yaw;
    if (immediate || !this.hasInitYaw) {
      this.group.rotation.y = yaw;
      this.hasInitYaw = true;
    }
  }

  getActionState() {
    if (this.isPraying) return 'pray';
    if (this.signCrossTimer > 0) return 'signCross';
    if (this.candleTimer > 0) return 'candle';
    if (this.activeClipName === 'Walk') return 'walk';
    return 'idle';
  }

  update(dt, elapsed, { isMoving = false, moveStrength = 1 } = {}) {
    if (!this.modelRoot || !this.mixer) return;

    if (this.hasInitYaw) {
      let diff = this.targetYaw - this.group.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.group.rotation.y += diff * (1 - Math.exp(-12 * dt));
    }

    const targetPray = this.isPraying ? 1 : 0;
    const blendRate = this.isPraying ? 4.2 : 5.2;
    this.prayBlend = THREE.MathUtils.lerp(this.prayBlend, targetPray, 1 - Math.exp(-blendRate * dt));
    if (Math.abs(this.prayBlend - targetPray) < 0.002) this.prayBlend = targetPray;

    if (isMoving && !this.isPraying) {
      this.fadeToClip('Walk', 0.2);
      if (this.actions['Walk']) {
        this.actions['Walk'].timeScale = 0.7 + 0.65 * THREE.MathUtils.clamp(moveStrength, 0.2, 1.2);
      }
    } else {
      this.fadeToClip('Idle', 0.28);
    }

    this.mixer.update(dt);
    this.group.updateMatrixWorld(true);

    const bodyBone = this.getBone('Body');
    const torsoBone = this.getBone('Torso');
    const headBone = this.getBone('Head');
    const upperArmL = this.getBone('UpperArm.L');
    const lowerArmL = this.getBone('LowerArm.L');
    const upperArmR = this.getBone('UpperArm.R');
    const lowerArmR = this.getBone('LowerArm.R');
    const upperLegL = this.getBone('UpperLeg.L');
    const lowerLegL = this.getBone('LowerLeg.L');
    const upperLegR = this.getBone('UpperLeg.R');
    const lowerLegR = this.getBone('LowerLeg.R');

    const baseFootLift = 0.032;
    if (this.prayBlend > 0.002) {
      const w = this.prayBlend * this.prayBlend * (3 - 2 * this.prayBlend);
      this.modelRoot.position.y = THREE.MathUtils.lerp(baseFootLift, -0.095, w);
      if (bodyBone) {
        bodyBone.position.y = THREE.MathUtils.lerp(bodyBone.position.y, 0.49, w);
        bodyBone.updateMatrixWorld(true);
      }

      aimBoneTowardCharDir(upperLegL, this.modelRoot, _vD.set(0.05, -0.98, 0.14), w);
      aimBoneTowardCharDir(upperLegR, this.modelRoot, _vD.set(-0.05, -0.98, 0.14), w);
      aimBoneTowardCharDir(lowerLegL, this.modelRoot, _vD.set(0.04, -0.1, -0.99), w);
      aimBoneTowardCharDir(lowerLegR, this.modelRoot, _vD.set(-0.04, -0.1, -0.99), w);

      const breathe = Math.sin(elapsed * 1.9) * 0.025 * w;
      applyLocalEulerOverlay(torsoBone, 0.14 + breathe, 0, 0, w);
      applyLocalEulerOverlay(headBone, 0.34 + breathe * 0.8, 0, 0, w);

      aimBoneTowardCharDir(upperArmL, this.modelRoot, _vD.set(0.22, -0.7, 0.68), w);
      aimBoneTowardCharPoint(lowerArmL, this.modelRoot, _vD.set(0.04, 1.36, 0.68), w);

      if (this.signCrossTimer <= 0) {
        aimBoneTowardCharDir(upperArmR, this.modelRoot, _vD.set(-0.22, -0.7, 0.68), w);
        aimBoneTowardCharPoint(lowerArmR, this.modelRoot, _vD.set(-0.04, 1.36, 0.68), w);
      }
    } else {
      this.modelRoot.position.y = baseFootLift;
    }

    const shScale = THREE.MathUtils.lerp(1.0, 1.18, this.prayBlend);
    this.contactShadow.scale.set(shScale, shScale, 1);

    if (this.signCrossTimer > 0) {
      this.signCrossTimer = Math.max(0, this.signCrossTimer - dt);
      const total = 2.2;
      const p = (total - this.signCrossTimer) / total;

      const env = p < 0.12 ? p / 0.12 : p > 0.86 ? (1 - p) / 0.14 : 1;
      const w = THREE.MathUtils.clamp(env, 0, 1);
      const yOff = -this.prayBlend * 0.48;

      const pts = [
        [0.0, 2.86 + yOff, 0.68],
        [0.0, 1.66 + yOff, 0.68],
        [0.44, 1.92 + yOff, 0.62],
        [-0.44, 1.92 + yOff, 0.62],
        [0.0, 1.78 + yOff, 0.66],
      ];
      const segF = THREE.MathUtils.clamp(p * (pts.length - 1), 0, pts.length - 1.0001);
      const idx = Math.floor(segF);
      const localT = segF - idx;
      const st = localT * localT * (3 - 2 * localT);
      const a = pts[idx];
      const b = pts[idx + 1];
      const tx = THREE.MathUtils.lerp(a[0], b[0], st);
      const ty = THREE.MathUtils.lerp(a[1], b[1], st);
      const tz = THREE.MathUtils.lerp(a[2], b[2], st);

      const liftY = THREE.MathUtils.clamp((ty - (1.85 + yOff)) * 0.78, -0.45, 0.65);
      aimBoneTowardCharDir(upperArmR, this.modelRoot, _vD.set(-0.34 + tx * 0.28, -0.15 + liftY, 0.88), w);
      aimBoneTowardCharPoint(lowerArmR, this.modelRoot, _vD.set(tx, ty, tz), w);
      applyLocalEulerOverlay(headBone, 0.12, 0, 0, w * (1 - this.prayBlend * 0.6));
    }

    if (this.candleTimer > 0 && this.signCrossTimer <= 0) {
      this.candleTimer = Math.max(0, this.candleTimer - dt);
      const p = (1.25 - this.candleTimer) / 1.25;
      const w = Math.sin(p * Math.PI);
      const yOff = -this.prayBlend * 0.42;

      applyLocalEulerOverlay(torsoBone, 0.16, 0, 0, w * (1 - this.prayBlend * 0.5));
      applyLocalEulerOverlay(headBone, 0.18, 0, 0, w * (1 - this.prayBlend * 0.5));
      aimBoneTowardCharDir(upperArmR, this.modelRoot, _vD.set(-0.18, -0.18, 0.96), w);
      aimBoneTowardCharPoint(lowerArmR, this.modelRoot, _vD.set(-0.08, 1.98 + yOff, 1.08), w);
    }

    if (this.veilMesh && this.veilMesh.visible) {
      const sway = isMoving ? Math.sin(elapsed * 8) * 0.035 : Math.sin(elapsed * 1.6) * 0.01;
      this.veilMesh.rotation.z = sway;
    }

    this.nameSprite.position.y = THREE.MathUtils.lerp(1.98, 1.62, this.prayBlend);

    if (this.speechTimer > 0) {
      this.speechTimer = Math.max(0, this.speechTimer - dt);
      const elapsedSpeech = this.speechDuration - this.speechTimer;
      const fadeIn = Math.min(1, elapsedSpeech / 0.22);
      const fadeOut = Math.min(1, this.speechTimer / 0.45);
      this.speechSprite.material.opacity = fadeIn * fadeOut;
      this.speechSprite.position.y = this.nameSprite.position.y + 0.37 + Math.sin(elapsed * 2.5) * 0.015;
      if (this.speechTimer <= 0) {
        this.speechSprite.visible = false;
      }
    }

    if (this.prayBlend > 0.02) {
      this.prayerRing.visible = true;
      this.prayerRing.material.opacity = 0.65 * this.prayBlend;
      const ps = 1 + Math.sin(elapsed * 3.2) * 0.06;
      this.prayerRing.scale.set(ps, ps, 1);
    } else {
      this.prayerRing.visible = false;
    }
  }

  dispose() {
    this._loadToken++;
    if (this.mixer) this.mixer.stopAllAction();
    if (this.nameSprite && this.nameSprite.material.map) {
      this.nameSprite.material.map.dispose();
    }
    if (this.speechSprite && this.speechSprite.material.map) {
      this.speechSprite.material.map.dispose();
    }
    this.group.traverse((obj) => {
      if (obj.isMesh && obj.material && obj.geometry !== sharedVeilGeo) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }
}
