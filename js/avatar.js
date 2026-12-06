import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

export const HAIR_COLORS = [
  { id: 'chestnut', label: '밤색', hex: '#6b4228', color: 0x6b4228, browColor: 0x7d5135 },
  { id: 'espresso', label: '다크브라운', hex: '#3a251c', color: 0x3a251c, browColor: 0x4c3326 },
  { id: 'honey', label: '허니브라운', hex: '#b07c4b', color: 0xb07c4b, browColor: 0x8f643e },
  { id: 'wine', label: '로즈와인', hex: '#8a4b52', color: 0x8a4b52, browColor: 0x733e44 },
  { id: 'black', label: '내추럴블랙', hex: '#232024', color: 0x232024, browColor: 0x353138 },
  { id: 'ash', label: '소프트애쉬', hex: '#7a757e', color: 0x7a757e, browColor: 0x615d66 },
];

export const HAIR_CATALOG = [
  { id: 'hair_f1', group: 'female', label: '가르마 포니테일', desc: '단정한 묶음머리', url: './assets/hair/hair_f1.glb' },
  { id: 'hair_f2', group: 'female', label: '웨이브 단발', desc: '풍성한 사이드 단발', url: './assets/hair/hair_f2.glb' },
  { id: 'hair_f3', group: 'female', label: '사이드 롱포니', desc: '앞머리 · 긴 포니테일', url: './assets/hair/hair_f3.glb' },
  { id: 'hair_f4', group: 'female', label: '내추럴 롱헤어', desc: '풍성한 긴 머리', url: './assets/hair/hair_f4.glb' },
  { id: 'hair_f5', group: 'female', label: '세련된 보브컷', desc: '산뜻한 미디엄 보브', url: './assets/hair/hair_f5.glb' },
  { id: 'hair_m1', group: 'male', label: '댄디 가르마', desc: '부드러운 가르마 컷', url: './assets/hair/hair_m1.glb' },
  { id: 'hair_m2', group: 'male', label: '깔끔한 숏컷', desc: '단정한 짧은 머리', url: './assets/hair/hair_m2.glb' },
  { id: 'hair_m3', group: 'male', label: '레이어드 미디엄', desc: '감성적인 장발 컷', url: './assets/hair/hair_m3.glb' },
];

export const CHARACTER_CATALOG = [
  {
    id: 'female_1',
    gender: 'female',
    label: '로즈 데일리',
    desc: '로즈 블라우스 · 플리츠',
    defaultHairId: 'hair_f4',
    defaultHairColorId: 'espresso',
    defaultSkirtStyle: 'pleated',
    defaultSkirtColorId: 'rose',
    url: './assets/characters/female_1.glb',
    swatches: ['#e79bb6', '#3d4c66'],
    shoeColor: 0x6b3f35,
    palette: {
      Skin: { color: 0xffe4cc, roughness: 0.58, emissive: 0x4d2515, emissiveIntensity: 0.08 },
      Eyes: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Face: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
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
    desc: '크림 코트 · 와인 이너',
    defaultHairId: 'hair_f2',
    defaultHairColorId: 'honey',
    defaultSkirtStyle: 'aline',
    defaultSkirtColorId: 'wine',
    url: './assets/characters/female_2.glb',
    swatches: ['#eedcc8', '#9b455b'],
    shoeColor: 0x6e4736,
    palette: {
      Skin: { color: 0xffe4cc, roughness: 0.58, emissive: 0x4d2515, emissiveIntensity: 0.08 },
      Eyes: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Face: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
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
    desc: '단정한 코코아 정장',
    defaultHairId: 'hair_f1',
    defaultHairColorId: 'espresso',
    defaultSkirtStyle: 'aline',
    defaultSkirtColorId: 'cocoa',
    url: './assets/characters/female_3.glb',
    swatches: ['#7a5c54', '#d47a92'],
    shoeColor: 0x4a2e26,
    palette: {
      Skin: { color: 0xffe4cc, roughness: 0.58, emissive: 0x4d2515, emissiveIntensity: 0.08 },
      Eyes: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Face: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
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
    desc: '파스텔 라벤더 룩',
    defaultHairId: 'hair_f2',
    defaultHairColorId: 'espresso',
    defaultSkirtStyle: 'pleated',
    defaultSkirtColorId: 'cream',
    url: './assets/characters/female_4.glb',
    swatches: ['#c5b0e0', '#494460'],
    shoeColor: 0x5c3b46,
    palette: {
      Skin: { color: 0xffe4cc, roughness: 0.58, emissive: 0x4d2515, emissiveIntensity: 0.08 },
      Eyes: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Face: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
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
    desc: '스카프 · 더블 블라우스',
    defaultHairId: 'hair_f5',
    defaultHairColorId: 'espresso',
    defaultSkirtStyle: 'long',
    defaultSkirtColorId: 'navy',
    url: './assets/characters/female_5.glb',
    swatches: ['#a9cde6', '#c85a72'],
    shoeColor: 0x3f3344,
    palette: {
      Skin: { color: 0xffe4cc, roughness: 0.58, emissive: 0x4d2515, emissiveIntensity: 0.08 },
      Eyes: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
      Face: { color: 0x1e1513, roughness: 0.22, metalness: 0.06 },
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
    defaultHairId: 'hair_m1',
    defaultHairColorId: 'espresso',
    url: './assets/characters/male_1.glb',
    swatches: ['#243347', '#9f1239'],
    shoeColor: 0x241c18,
    palette: {
      Skin: { color: 0xfeddc2, roughness: 0.6, emissive: 0x472312, emissiveIntensity: 0.07 },
      Eyes: { color: 0x1c1513, roughness: 0.24, metalness: 0.05 },
      Face: { color: 0x1c1513, roughness: 0.24, metalness: 0.05 },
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
    desc: '카멜 코트 · 아이보리',
    defaultHairId: 'hair_m1',
    defaultHairColorId: 'chestnut',
    url: './assets/characters/male_2.glb',
    swatches: ['#b8936b', '#323b48'],
    shoeColor: 0x3b261a,
    palette: {
      Skin: { color: 0xfeddc2, roughness: 0.6, emissive: 0x472312, emissiveIntensity: 0.07 },
      Eyes: { color: 0x1c1513, roughness: 0.24, metalness: 0.05 },
      Face: { color: 0x1c1513, roughness: 0.24, metalness: 0.05 },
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
    defaultHairId: 'hair_m2',
    defaultHairColorId: 'espresso',
    url: './assets/characters/male_3.glb',
    swatches: ['#c4d8eb', '#7c4d32'],
    shoeColor: 0x2f221b,
    palette: {
      Skin: { color: 0xfeddc2, roughness: 0.6, emissive: 0x472312, emissiveIntensity: 0.07 },
      Eyes: { color: 0x1c1513, roughness: 0.24, metalness: 0.05 },
      Face: { color: 0x1c1513, roughness: 0.24, metalness: 0.05 },
      Shirt: { color: 0xc4d8eb, roughness: 0.58 },
      Detail: { color: 0x7c4d32, roughness: 0.52 },
      Pants: { color: 0x3b424d, roughness: 0.68 },
      Belt: { color: 0x5c3a21, roughness: 0.52 },
      Shoes: { color: 0x2f221b, roughness: 0.44 },
    },
  },
];

const CATALOG_MAP = new Map(CHARACTER_CATALOG.map((c) => [c.id, c]));
const HAIR_MAP = new Map(HAIR_CATALOG.map((h) => [h.id, h]));
const HAIR_COLOR_MAP = new Map(HAIR_COLORS.map((c) => [c.id, c]));

export function normalizeCharacterId(characterId, fallbackGender = 'female') {
  if (characterId && CATALOG_MAP.has(characterId)) return characterId;
  return fallbackGender === 'male' ? 'male_1' : 'female_1';
}

export function getCharacterSpec(characterId, fallbackGender = 'female') {
  return CATALOG_MAP.get(normalizeCharacterId(characterId, fallbackGender));
}

export function normalizeHairId(hairId, characterId = 'female_1', fallbackGender = 'female') {
  if (hairId && HAIR_MAP.has(hairId)) return hairId;
  return getCharacterSpec(characterId, fallbackGender).defaultHairId;
}

export function getHairSpec(hairId, characterId = 'female_1', fallbackGender = 'female') {
  return HAIR_MAP.get(normalizeHairId(hairId, characterId, fallbackGender));
}

export function normalizeHairColorId(hairColorId, characterId = 'female_1', fallbackGender = 'female') {
  if (hairColorId && HAIR_COLOR_MAP.has(hairColorId)) return hairColorId;
  return getCharacterSpec(characterId, fallbackGender).defaultHairColorId;
}

export function getHairColorSpec(hairColorId, characterId = 'female_1', fallbackGender = 'female') {
  return HAIR_COLOR_MAP.get(normalizeHairColorId(hairColorId, characterId, fallbackGender));
}

const MODEL_CACHE = {}; // outfitId -> { scene }
const LOAD_PROMISES = {}; // outfitId -> Promise
const HAIR_CACHE = {}; // hairId -> { scene }
const HAIR_LOAD_PROMISES = {}; // hairId -> Promise
let sharedAnimations = null;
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

export function getLaceVeilTexture() {
  if (sharedLaceTex) return sharedLaceTex;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = 'rgba(255, 252, 246, 0.34)';
  ctx.fillRect(0, 0, size, size);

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

export function getMantillaVeilGeometry() {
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
        rx = 0.03 + c * 0.59;
        rz = 0.03 + c * (0.59 + backWeight * 0.14);
        y = 0.72 + Math.sin(elev) * 0.35;
      } else {
        const t = (v - 0.36) / 0.64;
        const gentleWave = Math.sin(u * Math.PI * 6) * 0.02 * t * backWeight;
        const drapeCurve = Math.sin(t * Math.PI * 0.65) * (0.04 + backWeight * 0.07);
        rx = 0.62 + drapeCurve + gentleWave;
        rz = 0.62 + backWeight * 0.16 + drapeCurve + gentleWave;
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
  ctx.fillText(text, c.width / 2, 42, 420);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const EYE_COLORS = [
  { id: 'choco', label: '초코 브라운', top: '#2b1810', mid: '#5c3320', glow: '#b8764c' },
  { id: 'amber', label: '허니 앰버', top: '#3a2210', mid: '#8c5326', glow: '#e0a960' },
  { id: 'rose', label: '로즈 브라운', top: '#331922', mid: '#7d3f52', glow: '#d88aa0' },
  { id: 'navy', label: '딥 네이비', top: '#131d33', mid: '#2b4778', glow: '#7aa5e8' },
  { id: 'olive', label: '소프트 올리브', top: '#1e2b1d', mid: '#476644', glow: '#98bf8c' },
];

export const SKIRT_STYLES = [
  { id: 'pleated', label: '플리츠 스커트' },
  { id: 'aline', label: 'A라인 원피스' },
  { id: 'long', label: '로맨틱 롱스커트' },
  { id: 'none', label: '바지 (치마 없음)' },
];

export const LEG_STYLES = [
  { id: 'skin', label: '살구빛 다리' },
  { id: 'white', label: '화이트 스타킹' },
  { id: 'black', label: '블랙 스타킹' },
  { id: 'default', label: '원복 하의' },
];

export const SKIRT_COLORS = [
  { id: 'rose', label: '로즈 핑크', hex: '#d989a4', color: 0xd989a4, trim: 0xfde8ef },
  { id: 'cream', label: '크림 아이보리', hex: '#efe3d2', color: 0xefe3d2, trim: 0xd8c3a5 },
  { id: 'lavender', label: '라벤더', hex: '#b69fd6', color: 0xb69fd6, trim: 0xefe7fa },
  { id: 'sky', label: '스카이 블루', hex: '#8fb9db', color: 0x8fb9db, trim: 0xe6f2fc },
  { id: 'cocoa', label: '코코아 베이지', hex: '#9e7b6b', color: 0x9e7b6b, trim: 0xf2e4dc },
  { id: 'navy', label: '클래식 네이비', hex: '#344461', color: 0x344461, trim: 0xdab06e },
  { id: 'wine', label: '와인 버건디', hex: '#8c354c', color: 0x8c354c, trim: 0xf7dce3 },
];

export function normalizeSkirtStyle(skirtStyle, characterId = 'female_1', fallbackGender = 'female') {
  const spec = getCharacterSpec(characterId, fallbackGender);
  if (spec.gender !== 'female') return 'none';
  if (skirtStyle && SKIRT_STYLES.some((s) => s.id === skirtStyle)) return skirtStyle;
  return spec.defaultSkirtStyle || 'pleated';
}

export function normalizeSkirtColorId(skirtColorId, characterId = 'female_1', fallbackGender = 'female') {
  if (skirtColorId && SKIRT_COLORS.some((c) => c.id === skirtColorId)) return skirtColorId;
  return getCharacterSpec(characterId, fallbackGender).defaultSkirtColorId || 'rose';
}

export function normalizeLegStyle(legStyle) {
  if (legStyle && LEG_STYLES.some((l) => l.id === legStyle)) return legStyle;
  return 'skin';
}

// Approved Candidate A production cute-face defaults
export const DEFAULT_FACE_OPTIONS = {
  eyeScale: 1.12,
  eyeAspect: 1.34,
  eyeSpacing: 1.06,
  eyeY: -0.1,
  browY: 0.025,
  mouthY: -0.06,
  mouthScale: 1.31,
  blushOpacity: 0.75,
  eyeColorId: 'choco',
  mouthStyle: 'smile',
  forceClosedEyes: false,
  faceWidth: 1.0,
  chinTaper: 0.0,
  headScale: 1.0,
};

export const FACE_SHAPE_PRESETS = [
  { id: 'round', label: '기본 둥근형', faceWidth: 1.0, chinTaper: 0.0, headScale: 1.0 },
  { id: 'egg', label: '갸름한 계란형', faceWidth: 0.93, chinTaper: 0.48, headScale: 0.98 },
  { id: 'vline', label: '쁘띠 V라인', faceWidth: 0.85, chinTaper: 0.9, headScale: 0.92 },
  { id: 'baby', label: '아기 볼살형', faceWidth: 1.04, chinTaper: 0.22, headScale: 1.04 },
];

function applyFaceShapeTransform(hx, hy, hz, faceWidth, chinTaper) {
  let x = hx * faceWidth;
  let y = hy;
  let z = hz;

  if (chinTaper > 0.001 && hy < 0.46) {
    const tLow = THREE.MathUtils.clamp((0.46 - hy) / 0.5, 0, 1);
    const tCurve = tLow * tLow;
    const frontCenter = THREE.MathUtils.clamp(1 - Math.abs(hx) / 0.46, 0, 1);
    // Smoothly taper lower jaw inward into a delicate oval / sharp V-line chin (clamped safely against inversion)
    x *= Math.max(0.24, 1 - chinTaper * 0.42 * tCurve);
    z *= Math.max(0.45, 1 - chinTaper * 0.24 * tCurve * (1 - 0.55 * frontCenter));
    if (hz > 0) {
      y -= chinTaper * 0.036 * tCurve * frontCenter;
    }
  }
  return [x, y, z];
}

function createCurvedFaceGeometry(faceWidth = 1.0, chinTaper = 0.0) {
  const uSegs = 28;
  const vSegs = 18;
  const positions = [];
  const uvs = [];
  const indices = [];

  const halfW = 0.43;
  const yMin = 0.02;
  const yMax = 0.78;
  const yMid = (yMin + yMax) * 0.5;
  const yHalf = (yMax - yMin) * 0.5;

  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs;
    const y0 = yMin + v * (yMax - yMin);
    const yn = (y0 - yMid) / yHalf;
    for (let iu = 0; iu <= uSegs; iu++) {
      const u = iu / uSegs;
      const x0 = (u - 0.5) * 2 * halfW;
      const xn = Math.min(1, Math.abs(x0) / 0.39);
      const z0 = 0.509 - 0.104 * Math.pow(xn, 2.35) - 0.018 * yn * yn;
      const [sx, sy, sz] = applyFaceShapeTransform(x0, y0, z0, faceWidth, chinTaper);
      positions.push(sx, sy, sz);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < vSegs; iv++) {
    for (let iu = 0; iu < uSegs; iu++) {
      const a = iv * (uSegs + 1) + iu;
      const b = a + 1;
      const c = a + (uSegs + 1);
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function updateCurvedFaceGeometryPositions(geo, faceWidth, chinTaper) {
  const posAttr = geo.attributes.position;
  const uSegs = 28;
  const vSegs = 18;
  const halfW = 0.43;
  const yMin = 0.02;
  const yMax = 0.78;
  const yMid = (yMin + yMax) * 0.5;
  const yHalf = (yMax - yMin) * 0.5;

  let idx = 0;
  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs;
    const y0 = yMin + v * (yMax - yMin);
    const yn = (y0 - yMid) / yHalf;
    for (let iu = 0; iu <= uSegs; iu++) {
      const u = iu / uSegs;
      const x0 = (u - 0.5) * 2 * halfW;
      const xn = Math.min(1, Math.abs(x0) / 0.39);
      const z0 = 0.509 - 0.104 * Math.pow(xn, 2.35) - 0.018 * yn * yn;
      const [sx, sy, sz] = applyFaceShapeTransform(x0, y0, z0, faceWidth, chinTaper);
      posAttr.setXYZ(idx++, sx, sy, sz);
    }
  }
  posAttr.needsUpdate = true;
  geo.computeVertexNormals();
}

function drawCuteFaceCanvas(canvas, opts, browHex, eyesClosed = false, isFemale = true) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const eyeSpec = EYE_COLORS.find((e) => e.id === opts.eyeColorId) || EYE_COLORS[0];
  const eyeScale = opts.eyeScale ?? 1.0;
  const eyeAspect = THREE.MathUtils.clamp(opts.eyeAspect ?? 1.0, 0.55, 1.65);
  const aspectSqrt = Math.sqrt(eyeAspect);
  const spacing = opts.eyeSpacing ?? 1.0;
  const eyeYOff = (opts.eyeY ?? 0) * H;
  const browYOff = (opts.browY ?? 0) * H;
  const blushOp = opts.blushOpacity ?? 0.65;
  const mouthStyle = opts.mouthStyle || 'smile';

  const cx = W * 0.5;
  const eyeDx = W * 0.2 * spacing;
  const eyeY = H * 0.53 - eyeYOff;
  // Area-preserving aspect ratio: eyeAspect < 1 = rounder/taller, > 1 = wider almond eyes
  const rx = W * 0.082 * eyeScale * aspectSqrt * (isFemale ? 1.0 : 0.88);
  const ry = (H * 0.109 * eyeScale * (isFemale ? 1.0 : 0.86)) / aspectSqrt;

  // 1) Soft watercolor peachy-rose cheek blush
  if (blushOp > 0.01) {
    [-1, 1].forEach((side) => {
      const bx = cx + side * (eyeDx + rx * 0.25);
      const by = eyeY + ry * 1.18;
      const br = W * 0.105;
      const grad = ctx.createRadialGradient(bx, by, br * 0.1, bx, by, br);
      const baseA = blushOp * (isFemale ? 0.56 : 0.28);
      grad.addColorStop(0, `rgba(255, 138, 158, ${baseA.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(255, 160, 174, ${(baseA * 0.48).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(255, 160, 174, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(bx, by, br, br * 0.64, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tiny delicate warm blush highlights
      if (isFemale && blushOp > 0.25) {
        ctx.strokeStyle = `rgba(255, 224, 230, ${(blushOp * 0.45).toFixed(3)})`;
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        for (let k = -1; k <= 1; k += 2) {
          ctx.beginPath();
          ctx.moveTo(bx + k * 14 - 5, by + 6);
          ctx.lineTo(bx + k * 14 + 5, by - 6);
          ctx.stroke();
        }
      }
    });
  }

  // 2) Expressive Anime / Cozy-Chibi Eyes (open OR peaceful closed crescent)
  [-1, 1].forEach((side) => {
    const ex = cx + side * eyeDx;
    if (eyesClosed) {
      // Serene curved closed lash arc for blinking & praying
      ctx.strokeStyle = '#2d1c18';
      ctx.lineWidth = isFemale ? 10 : 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ex - rx * 0.88, eyeY + ry * 0.05);
      ctx.quadraticCurveTo(ex, eyeY + ry * 0.55, ex + rx * 0.88, eyeY + ry * 0.05);
      ctx.stroke();

      if (isFemale) {
        // Gentle outer corner lash flick
        ctx.lineWidth = 6.5;
        ctx.beginPath();
        ctx.moveTo(ex + side * rx * 0.78, eyeY + ry * 0.14);
        ctx.lineTo(ex + side * rx * 1.08, eyeY - ry * 0.05);
        ctx.stroke();
      }
      return;
    }

    // Soft white sclera with gentle top lid shadow
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(ex, eyeY, rx * 0.96, ry * 0.98, 0, 0, Math.PI * 2);
    const scGrad = ctx.createLinearGradient(ex, eyeY - ry, ex, eyeY + ry);
    scGrad.addColorStop(0, '#eadfd9');
    scGrad.addColorStop(0.26, '#fffdfb');
    scGrad.addColorStop(1, '#fffaf6');
    ctx.fillStyle = scGrad;
    ctx.fill();
    ctx.clip();

    // Rich vertical gradient iris
    const irx = rx * 0.77;
    const iry = ry * 0.88;
    const irisGrad = ctx.createLinearGradient(ex, eyeY - iry, ex, eyeY + iry);
    irisGrad.addColorStop(0, eyeSpec.top);
    irisGrad.addColorStop(0.55, eyeSpec.mid);
    irisGrad.addColorStop(1, eyeSpec.glow);
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.ellipse(ex - side * rx * 0.03, eyeY + ry * 0.04, irx, iry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Warm glowing lower crescent inside iris
    ctx.fillStyle = 'rgba(255, 240, 210, 0.42)';
    ctx.beginPath();
    ctx.ellipse(ex - side * rx * 0.03, eyeY + ry * 0.46, irx * 0.65, iry * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft dark center pupil
    ctx.fillStyle = 'rgba(20, 12, 12, 0.75)';
    ctx.beginPath();
    ctx.ellipse(ex - side * rx * 0.03, eyeY + ry * 0.03, irx * 0.42, iry * 0.46, 0, 0, Math.PI * 2);
    ctx.fill();

    // Luminous anime catchlight sparkles
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex - rx * 0.3, eyeY - ry * 0.34, rx * 0.25, ry * 0.22, -0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.beginPath();
    ctx.arc(ex + rx * 0.28, eyeY + ry * 0.34, rx * 0.11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Curved dark upper lash line
    ctx.strokeStyle = '#251714';
    ctx.lineWidth = isFemale ? 12.5 : 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - rx * 0.92, eyeY - ry * 0.12);
    ctx.quadraticCurveTo(ex, eyeY - ry * 1.18, ex + rx * 0.92, eyeY - ry * 0.12);
    ctx.stroke();

    // Cute winged outer eyelashes (female)
    if (isFemale) {
      ctx.lineWidth = 7.5;
      ctx.beginPath();
      ctx.moveTo(ex + side * rx * 0.82, eyeY - ry * 0.26);
      ctx.quadraticCurveTo(ex + side * rx * 1.12, eyeY - ry * 0.42, ex + side * rx * 1.24, eyeY - ry * 0.58);
      ctx.stroke();

      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(ex + side * rx * 0.9, eyeY - ry * 0.04);
      ctx.lineTo(ex + side * rx * 1.16, eyeY - ry * 0.18);
      ctx.stroke();
    }

    // Subtle delicate lower lid curve
    ctx.strokeStyle = 'rgba(92, 56, 48, 0.36)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(ex - rx * 0.56, eyeY + ry * 0.92);
    ctx.quadraticCurveTo(ex, eyeY + ry * 1.08, ex + rx * 0.56, eyeY + ry * 0.92);
    ctx.stroke();
  });

  // 3) Thin, Graceful Arched Eyebrows (color-matched to hair!)
  ctx.strokeStyle = browHex;
  ctx.lineWidth = isFemale ? 7.5 : 10.5;
  ctx.lineCap = 'round';
  [-1, 1].forEach((side) => {
    const bx = cx + side * eyeDx;
    const by = eyeY - ry * 1.44 - browYOff;
    ctx.beginPath();
    ctx.moveTo(bx - side * rx * 0.72, by + (isFemale ? 8 : 4));
    ctx.quadraticCurveTo(bx + side * rx * 0.05, by - (isFemale ? 18 : 10), bx + side * rx * 0.78, by + (isFemale ? 12 : 6));
    ctx.stroke();
  });

  // 4) Delicate Tiny Nose Shadow
  const noseY = eyeY + ry * 0.88;
  ctx.fillStyle = 'rgba(204, 134, 112, 0.42)';
  ctx.beginPath();
  ctx.ellipse(cx, noseY, 7, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // 5) Sweet Expressive Mouth (with tunable vertical position & scale)
  const mouthYOff = (opts.mouthY ?? 0) * H;
  const ms = opts.mouthScale ?? 1.0;
  const mouthY = eyeY + ry * 1.56 - mouthYOff;
  ctx.lineCap = 'round';
  if (mouthStyle === 'happy') {
    ctx.fillStyle = '#e87d8a';
    ctx.strokeStyle = '#a84b59';
    ctx.lineWidth = 5 * ms;
    ctx.beginPath();
    ctx.moveTo(cx - 34 * ms, mouthY - 6 * ms);
    ctx.quadraticCurveTo(cx, mouthY + 38 * ms, cx + 34 * ms, mouthY - 6 * ms);
    ctx.quadraticCurveTo(cx, mouthY - 2 * ms, cx - 34 * ms, mouthY - 6 * ms);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f8a5b0';
    ctx.beginPath();
    ctx.ellipse(cx, mouthY + 12 * ms, 16 * ms, 7 * ms, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (mouthStyle === 'shy') {
    ctx.strokeStyle = '#b85c6b';
    ctx.lineWidth = 6 * ms;
    ctx.beginPath();
    ctx.moveTo(cx - 22 * ms, mouthY - 2 * ms);
    ctx.quadraticCurveTo(cx, mouthY + 13 * ms, cx + 22 * ms, mouthY - 2 * ms);
    ctx.stroke();
  } else {
    // Classic warm gentle smile
    ctx.strokeStyle = '#b85766';
    ctx.lineWidth = 6.5 * ms;
    ctx.beginPath();
    ctx.moveTo(cx - 32 * ms, mouthY - 5 * ms);
    ctx.quadraticCurveTo(cx, mouthY + 21 * ms, cx + 32 * ms, mouthY - 5 * ms);
    ctx.stroke();
    // Subtle lower lip tint
    ctx.fillStyle = 'rgba(235, 130, 145, 0.34)';
    ctx.beginPath();
    ctx.ellipse(cx, mouthY + 12 * ms, 15 * ms, 5 * ms, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function createSkirtGroup(skirtStyle, skirtColorId) {
  if (!skirtStyle || skirtStyle === 'none') return null;
  const colorSpec = SKIRT_COLORS.find((c) => c.id === skirtColorId) || SKIRT_COLORS[0];

  const group = new THREE.Group();
  const isPleated = skirtStyle === 'pleated';
  const isLong = skirtStyle === 'long';

  const topY = isPleated ? 0.24 : 0.25;
  const botY = isLong ? -0.68 : isPleated ? -0.37 : -0.47;
  const topRx = 0.415;
  const topRz = 0.30;
  const botRx = isLong ? 0.65 : isPleated ? 0.59 : 0.62;
  const botRz = isLong ? 0.51 : isPleated ? 0.46 : 0.48;
  const pleatCount = isPleated ? 18 : isLong ? 10 : 8;
  const pleatDepth = isPleated ? 0.044 : isLong ? 0.024 : 0.018;

  const rSegs = isPleated ? 72 : 48;
  const hSegs = 12;
  const positions = [];
  const indices = [];

  for (let ih = 0; ih <= hSegs; ih++) {
    const t = ih / hSegs;
    const easeFlare = Math.pow(t, isPleated ? 0.92 : 1.08);
    const y = THREE.MathUtils.lerp(topY, botY, t);
    const rx = THREE.MathUtils.lerp(topRx, botRx, easeFlare);
    const rz = THREE.MathUtils.lerp(topRz, botRz, easeFlare);
    const pAmp = pleatDepth * Math.pow(t, 0.85);

    for (let ir = 0; ir <= rSegs; ir++) {
      const theta = (ir / rSegs) * Math.PI * 2;
      const wave = Math.sin(theta * pleatCount) * pAmp;
      const x = Math.sin(theta) * (rx + wave);
      const z = Math.cos(theta) * (rz + wave) - 0.022;
      positions.push(x, y, z);
    }
  }

  for (let ih = 0; ih < hSegs; ih++) {
    for (let ir = 0; ir < rSegs; ir++) {
      const a = ih * (rSegs + 1) + ir;
      const b = a + 1;
      const c = a + (rSegs + 1);
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const fabricMat = new THREE.MeshStandardMaterial({
    color: colorSpec.color,
    roughness: 0.66,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });
  const skirtMesh = new THREE.Mesh(geo, fabricMat);
  skirtMesh.castShadow = true;
  skirtMesh.receiveShadow = true;
  group.add(skirtMesh);

  // Waistband ribbon + cute front bow (wraps cleanly above hips)
  const trimMat = new THREE.MeshStandardMaterial({
    color: colorSpec.trim,
    roughness: 0.5,
    metalness: 0.08,
  });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.095, 32), trimMat);
  band.scale.set(topRx + 0.015, 1, topRz + 0.015);
  band.position.set(0, topY - 0.015, -0.022);
  group.add(band);

  // Small decorative ribbon bow on front waist
  const bowCenter = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), trimMat);
  bowCenter.position.set(0, topY - 0.015, topRz + 0.002);
  group.add(bowCenter);
  [-1, 1].forEach((side) => {
    const loop = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), trimMat);
    loop.scale.set(1.25, 0.68, 0.45);
    loop.position.set(side * 0.068, topY - 0.015, topRz - 0.004);
    loop.rotation.z = side * -0.18;
    group.add(loop);
  });

  // Delicate underskirt petticoat trim positioned cleanly below outer hem (zero Z-fighting)
  if (!isPleated) {
    const petticoat = new THREE.Mesh(
      new THREE.CylinderGeometry(1, 1.03, 0.045, 40, 1, true),
      new THREE.MeshStandardMaterial({
        color: colorSpec.trim,
        roughness: 0.6,
        side: THREE.DoubleSide,
      })
    );
    petticoat.scale.set(botRx - 0.028, 1, botRz - 0.028);
    petticoat.position.set(0, botY - 0.016, -0.022);
    group.add(petticoat);
  }

  return group;
}

// Ankle pivot Y offset in LowerLeg local space (LowerLeg origin = knee, ankle ≈ +0.435)
const ANKLE_LOCAL_Y = 0.435;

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

  // Geometry positioned relative to ankle pivot (0, ANKLE_LOCAL_Y, 0)
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), upperMat);
  body.scale.set(0.95, 0.58, 1.48);
  body.position.set(0, 0.0, -0.135);
  body.castShadow = true;
  body.receiveShadow = true;
  shoeGroup.add(body);

  const toe = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), upperMat);
  toe.scale.set(0.98, 0.56, 1.05);
  toe.position.set(0, 0.02, -0.255);
  toe.castShadow = true;
  shoeGroup.add(toe);

  const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.152, 0.048, 16), soleMat);
  sole.scale.set(0.98, 1, 1.56);
  sole.position.set(0, 0.067, -0.14);
  sole.receiveShadow = true;
  shoeGroup.add(sole);

  if (isFemale) {
    const strapMat = new THREE.MeshStandardMaterial({ color: 0xf7efe4, roughness: 0.5 });
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.018, 8, 16, Math.PI), strapMat);
    strap.position.set(0, -0.015, -0.105);
    strap.rotation.x = Math.PI * 0.92;
    shoeGroup.add(strap);

    const buckle = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.3, metalness: 0.7 })
    );
    buckle.position.set(0, -0.07, -0.16);
    shoeGroup.add(buckle);
  }

  return shoeGroup;
}

function loadSingleOutfitGlb(id) {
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

export function ensureHairLoaded(hairId) {
  const id = normalizeHairId(hairId);
  if (HAIR_CACHE[id]) return Promise.resolve(HAIR_CACHE[id]);
  if (HAIR_LOAD_PROMISES[id]) return HAIR_LOAD_PROMISES[id];

  const spec = HAIR_MAP.get(id);
  HAIR_LOAD_PROMISES[id] = new Promise((resolve, reject) => {
    loader.load(
      spec.url,
      (gltf) => {
        HAIR_CACHE[id] = { scene: gltf.scene };
        resolve(HAIR_CACHE[id]);
      },
      undefined,
      (err) => {
        delete HAIR_LOAD_PROMISES[id];
        reject(err);
      }
    );
  });
  return HAIR_LOAD_PROMISES[id];
}

export async function ensureCharacterLoaded(characterId) {
  const id = normalizeCharacterId(characterId);
  const loads = [];
  if (!sharedAnimations) loads.push(loadSingleOutfitGlb('female_1'));
  if (id !== 'female_1' && !MODEL_CACHE[id]) loads.push(loadSingleOutfitGlb(id));
  if (loads.length > 0) await Promise.all(loads);
  return MODEL_CACHE[id];
}

export async function preloadCharacterAssets(initialCharacterId = 'female_1', initialHairId = null) {
  const charId = normalizeCharacterId(initialCharacterId);
  const hairId = normalizeHairId(initialHairId, charId);
  await Promise.all([ensureCharacterLoaded(charId), ensureHairLoaded(hairId)]);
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
const _negZ = new THREE.Vector3(0, 0, -1);
const _qBoneWorld = new THREE.Quaternion();
const _qModelInv = new THREE.Quaternion();
const _vShinY = new THREE.Vector3();
const _vShoeToe = new THREE.Vector3();
const _vFootWorldPos = new THREE.Vector3();
const _qFootWorld = new THREE.Quaternion();
const _qFootParentInv = new THREE.Quaternion();
const _vFootLocalPos = new THREE.Vector3();
const _qFootLocal = new THREE.Quaternion();
// Exact basis rotation from shoeGroup local space to Foot.L/R bone space:
// Foot +X = -shoeX, Foot +Y (forward) = -shoeZ, Foot +Z (up) = -shoeY (det = +1)
const _qShoeToFoot = new THREE.Quaternion().setFromRotationMatrix(
  new THREE.Matrix4().makeBasis(
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(0, 0, -1),
    new THREE.Vector3(0, -1, 0)
  )
);

function syncFootBoneToShoe(footBone, shoeGroup, weight) {
  if (!footBone || !footBone.parent || !shoeGroup || weight <= 0.001) return;
  shoeGroup.updateMatrixWorld(true);
  // Foot bone origin sits at (0, +0.092, +0.006) in shoeGroup local space
  _vFootWorldPos.set(0, 0.092, 0.006).applyMatrix4(shoeGroup.matrixWorld);
  _vFootLocalPos.copy(_vFootWorldPos);
  footBone.parent.worldToLocal(_vFootLocalPos);

  shoeGroup.getWorldQuaternion(_qFootWorld).multiply(_qShoeToFoot);
  footBone.parent.getWorldQuaternion(_qFootParentInv).invert();
  _qFootLocal.copy(_qFootParentInv).multiply(_qFootWorld).normalize();

  footBone.position.lerp(_vFootLocalPos, weight);
  footBone.quaternion.slerp(_qFootLocal, weight);
  footBone.updateMatrixWorld(true);
}

function computeLevelAnklePitch(lowerLegBone, modelRoot) {
  if (!lowerLegBone || !modelRoot) return 0;
  lowerLegBone.getWorldQuaternion(_qBoneWorld);
  modelRoot.getWorldQuaternion(_qModelInv).invert();
  _qBoneWorld.premultiply(_qModelInv);

  _vShinY.copy(_upY).applyQuaternion(_qBoneWorld);
  _vShoeToe.copy(_negZ).applyQuaternion(_qBoneWorld);

  if (_vShinY.y >= -0.25) return 0;
  return THREE.MathUtils.clamp(Math.atan2(_vShoeToe.y, -_vShinY.y), -0.65, 0.65);
}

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
  constructor({
    characterId,
    hairId,
    hairColorId,
    gender = 'female',
    hasVeil = true,
    name = 'meekaa',
    scale = 0.49,
    isRemote = false,
    faceStyle = 'cute', // Candidate A cute face is now production default
    faceOptions = null,
    skirtStyle = null,
    skirtColorId = null,
    legStyle = 'skin',
    showNameTag = true,
  } = {}) {
    this.group = new THREE.Group();
    this.characterId = normalizeCharacterId(characterId, gender);
    this.gender = getCharacterSpec(this.characterId).gender;
    this.hairId = normalizeHairId(hairId, this.characterId, this.gender);
    this.hairColorId = normalizeHairColorId(hairColorId, this.characterId, this.gender);
    this.hasVeil = hasVeil;
    this.name = name;
    this.modelScale = scale;
    this.isRemote = isRemote;
    this.faceStyle = faceStyle;
    this.faceOptions = { ...DEFAULT_FACE_OPTIONS, ...(faceOptions || {}) };
    this.skirtStyle = normalizeSkirtStyle(skirtStyle, this.characterId, this.gender);
    this.skirtColorId = normalizeSkirtColorId(skirtColorId, this.characterId, this.gender);
    this.legStyle = normalizeLegStyle(legStyle);
    this.showNameTag = showNameTag;

    this.modelRoot = null;
    this.mixer = null;
    this.actions = {};
    this.activeClipName = null;
    this.bones = {};
    this.veilMesh = null;
    this.shoeL = null;
    this.shoeR = null;
    this.hairGroup = null;
    this.hairMaterial = null;
    this.browsMaterial = null;
    this.origEyesMeshes = [];
    this.origBrowsMeshes = [];
    this.classicFaceGroup = null;
    this.cuteFaceMesh = null;
    this.cuteFaceCanvas = null;
    this.cuteFaceTex = null;
    this._lastEyesClosed = null;
    this.blinkTimer = 2.6;
    this.isBlinking = false;
    this.skirtGroup = null;
    this.pantsMaterials = [];
    this.beltMeshes = [];
    this.skinHeadDeform = null;
    this._loadToken = 0;
    this._hairToken = 0;

    // Smooth action state values
    this.isPraying = false;
    this.prayBlend = 0;
    this.isStandingPrayer = false;
    this.standingPrayBlend = 0;
    this.standBlend = 1;
    this.signCrossTimer = 0;
    this.signCrossDuration = 4.4;
    this.signCrossAmenShown = false;
    this.holyWaterDipTimer = 0;
    this.candleTimer = 0;
    this.speechTimer = 0;
    this.speechDuration = 3.6;
    this.targetYaw = 0;
    this.hasInitYaw = false;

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

    // Golden Cross Gleam (appears cleanly during Sign of the Cross)
    this.crossGleam = new THREE.Group();
    const gleamMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const gleamV = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.34, 0.015), gleamMat);
    const gleamH = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.015), gleamMat);
    gleamH.position.y = 0.055;
    const gleamHalo = new THREE.Mesh(
      new THREE.RingGeometry(0.08, 0.22, 24),
      new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    gleamHalo.position.y = 0.03;
    this.crossGleamMat = gleamMat;
    this.crossGleamHaloMat = gleamHalo.material;
    this.crossGleam.add(gleamV, gleamH, gleamHalo);
    this.crossGleam.position.set(0, 1.05, 0.44);
    this.crossGleam.visible = false;
    this.group.add(this.crossGleam);

    this.nameSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createNameTagTexture(this.name, this.isRemote),
        transparent: true,
        depthWrite: false,
      })
    );
    this.nameSprite.scale.set(1.38, 0.29, 1);
    this.nameSprite.position.set(0, 1.98, 0);
    this.nameSprite.visible = this.showNameTag;
    this.group.add(this.nameSprite);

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

  _mountHairMesh() {
    const headBone = this.getBone('Head');
    if (!headBone) return;

    if (this.hairGroup) {
      headBone.remove(this.hairGroup);
      this.hairGroup.traverse((o) => {
        if (o.isMesh && o.material) o.material.dispose();
      });
      this.hairGroup = null;
      this.hairMaterial = null;
    }

    const cachedHair = HAIR_CACHE[this.hairId];
    if (!cachedHair) {
      const token = ++this._hairToken;
      ensureHairLoaded(this.hairId)
        .then(() => {
          if (this._hairToken === token) this._mountHairMesh();
        })
        .catch((err) => console.warn(`[ChapelAvatar] Failed to load hair ${this.hairId}:`, err));
      return;
    }

    const colorSpec = getHairColorSpec(this.hairColorId, this.characterId, this.gender);
    const hairClone = cachedHair.scene.clone(true);
    const mat = new THREE.MeshStandardMaterial({
      color: colorSpec.color,
      roughness: 0.55,
      metalness: 0.04,
    });
    hairClone.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
        o.material = mat;
      }
    });

    this.hairMaterial = mat;
    this.hairGroup = hairClone;
    headBone.add(hairClone);
    this._syncHairAndBrowColors();
    this._applyFaceShape();
  }

  _syncHairAndBrowColors() {
    const colorSpec = getHairColorSpec(this.hairColorId, this.characterId, this.gender);
    if (this.hairMaterial) {
      this.hairMaterial.color.setHex(colorSpec.color);
    }
    if (this.browsMaterial) {
      this.browsMaterial.color.setHex(colorSpec.browColor);
    }
    if (this.faceStyle === 'cute') {
      this._redrawCuteFace(true);
    }
  }

  _redrawCuteFace(force = false) {
    if (!this.cuteFaceCanvas || !this.cuteFaceTex) return;
    const eyesClosed = Boolean(
      this.faceOptions.forceClosedEyes ||
        this.isBlinking ||
        this.prayBlend > 0.35 ||
        this.standingPrayBlend > 0.45 ||
        this.signCrossInAmen
    );
    if (!force && this._lastEyesClosed === eyesClosed) return;
    this._lastEyesClosed = eyesClosed;
    const colorSpec = getHairColorSpec(this.hairColorId, this.characterId, this.gender);
    const browHex = '#' + colorSpec.browColor.toString(16).padStart(6, '0');
    drawCuteFaceCanvas(this.cuteFaceCanvas, this.faceOptions, browHex, eyesClosed, this.gender === 'female');
    this.cuteFaceTex.needsUpdate = true;
  }

  _applyFaceStyleVisibility() {
    const useCute = this.faceStyle === 'cute';
    this.origEyesMeshes.forEach((m) => (m.visible = !useCute));
    this.origBrowsMeshes.forEach((m) => (m.visible = !useCute));
    if (this.classicFaceGroup) this.classicFaceGroup.visible = !useCute;
    if (this.cuteFaceMesh) {
      this.cuteFaceMesh.visible = useCute;
      if (useCute) this._redrawCuteFace(true);
    }
  }

  _applyLegTint() {
    const spec = getCharacterSpec(this.characterId);
    const useTint = this.gender === 'female' && this.skirtStyle !== 'none' && this.legStyle !== 'default';
    for (const entry of this.pantsMaterials) {
      if (useTint) {
        if (this.legStyle === 'skin') {
          entry.mat.color.setHex(0xffe4cc);
          entry.mat.roughness = 0.58;
        } else if (this.legStyle === 'white') {
          entry.mat.color.setHex(0xf8f3eb);
          entry.mat.roughness = 0.65;
        } else if (this.legStyle === 'black') {
          entry.mat.color.setHex(0x2b2730);
          entry.mat.roughness = 0.72;
        }
      } else {
        const cfg = spec.palette[entry.origName];
        if (cfg) {
          entry.mat.color.setHex(cfg.color);
          if (cfg.roughness !== undefined) entry.mat.roughness = cfg.roughness;
        }
      }
    }
  }

  _mountSkirtMesh() {
    const hipsBone = this.getBone('Hips');
    if (!hipsBone) return;
    if (this.skirtGroup) {
      hipsBone.remove(this.skirtGroup);
      this.skirtGroup.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose();
          if (o.material) o.material.dispose();
        }
      });
      this.skirtGroup = null;
    }
    const hasSkirt = this.gender === 'female' && this.skirtStyle && this.skirtStyle !== 'none';
    this.beltMeshes.forEach((m) => (m.visible = !hasSkirt));
    if (hasSkirt) {
      const sg = createSkirtGroup(this.skirtStyle, this.skirtColorId);
      if (sg) {
        hipsBone.add(sg);
        this.skirtGroup = sg;
      }
    }
    this._applyLegTint();
  }

  _initHeadDeform(skinMesh) {
    if (!skinMesh || !skinMesh.isSkinnedMesh || !skinMesh.skeleton) return;
    const bones = skinMesh.skeleton.bones;
    const headIdx = bones.findIndex((b) => b.name === 'Head');
    if (headIdx < 0) return;

    // Clone geometry so deforming vertices never mutates the cached GLB template
    const geo = skinMesh.geometry.clone();
    skinMesh.geometry = geo;
    const posAttr = geo.attributes.position;
    const skinIdx = geo.attributes.skinIndex;
    const skinWgt = geo.attributes.skinWeight;
    const headIBM = skinMesh.skeleton.boneInverses[headIdx].clone();
    const headIBMInv = headIBM.clone().invert();

    const headVerts = [];
    const tmp = new THREE.Vector3();
    for (let i = 0; i < posAttr.count; i++) {
      let hw = 0;
      for (let k = 0; k < 4; k++) {
        if (skinIdx.getComponent(i, k) === headIdx) {
          hw += skinWgt.getComponent(i, k);
        }
      }
      if (hw > 0.5) {
        tmp.fromBufferAttribute(posAttr, i).applyMatrix4(headIBM);
        headVerts.push({ i, hx: tmp.x, hy: tmp.y, hz: tmp.z });
      }
    }

    this.skinHeadDeform = { geo, posAttr, headIBMInv, headVerts };
  }

  _applyFaceShape() {
    const useCute = this.faceStyle === 'cute';
    const faceWidth = useCute ? this.faceOptions.faceWidth ?? 1.0 : 1.0;
    const chinTaper = useCute ? this.faceOptions.chinTaper ?? 0.0 : 0.0;
    const headScale = useCute ? this.faceOptions.headScale ?? 1.0 : 1.0;

    if (this.skinHeadDeform) {
      const { geo, posAttr, headIBMInv, headVerts } = this.skinHeadDeform;
      const tmp = new THREE.Vector3();
      for (let n = 0; n < headVerts.length; n++) {
        const v = headVerts[n];
        const [sx, sy, sz] = applyFaceShapeTransform(v.hx, v.hy, v.hz, faceWidth, chinTaper);
        tmp.set(sx, sy, sz).applyMatrix4(headIBMInv);
        posAttr.setXYZ(v.i, tmp.x, tmp.y, tmp.z);
      }
      posAttr.needsUpdate = true;
      geo.computeVertexNormals();
    }

    if (this.cuteFaceMesh && this.cuteFaceMesh.geometry) {
      updateCurvedFaceGeometryPositions(this.cuteFaceMesh.geometry, faceWidth, chinTaper);
    }

    const headBone = this.getBone('Head');
    if (headBone) {
      headBone.scale.setScalar(headScale);
    }
    if (this.hairGroup) {
      this.hairGroup.scale.set(THREE.MathUtils.lerp(1, faceWidth, 0.85), 1, 1);
    }
    if (this.veilMesh) {
      this.veilMesh.scale.set(THREE.MathUtils.lerp(1, faceWidth, 0.8), 1, 1);
    }
  }

  setFaceStyle(style, options = null) {
    this.faceStyle = style === 'cute' ? 'cute' : 'classic';
    if (options) this.faceOptions = { ...this.faceOptions, ...options };
    this._applyFaceStyleVisibility();
    this._applyFaceShape();
  }

  setFaceOptions(partial) {
    const shapeChanged =
      partial.faceWidth !== undefined || partial.chinTaper !== undefined || partial.headScale !== undefined;
    this.faceOptions = { ...this.faceOptions, ...partial };
    if (shapeChanged) this._applyFaceShape();
    if (this.faceStyle === 'cute') this._redrawCuteFace(true);
  }

  setSkirt({ skirtStyle, skirtColorId, legStyle } = {}) {
    if (skirtStyle !== undefined) this.skirtStyle = skirtStyle;
    if (skirtColorId !== undefined) this.skirtColorId = skirtColorId;
    if (legStyle !== undefined) this.legStyle = legStyle;
    this._mountSkirtMesh();
  }

  rebuildModel() {
    const cached = MODEL_CACHE[this.characterId];
    if (!cached || !sharedAnimations) {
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
      this.shoeL = null;
      this.shoeR = null;
      this.hairGroup = null;
      this.hairMaterial = null;
      this.browsMaterial = null;
      this.origEyesMeshes = [];
      this.origBrowsMeshes = [];
      this.classicFaceGroup = null;
      this.cuteFaceMesh = null;
      if (this.cuteFaceTex) {
        this.cuteFaceTex.dispose();
        this.cuteFaceTex = null;
      }
      this.cuteFaceCanvas = null;
      this._lastEyesClosed = null;
      this.skirtGroup = null;
      this.pantsMaterials = [];
      this.beltMeshes = [];
      this.skinHeadDeform = null;
      this.activeClipName = null;
    }

    const spec = getCharacterSpec(this.characterId);
    const colorSpec = getHairColorSpec(this.hairColorId, this.characterId, spec.gender);
    this.gender = spec.gender;

    const cloned = SkeletonUtils.clone(cached.scene);
    cloned.scale.setScalar(this.modelScale);
    cloned.position.y = 0.02;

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
        if (srcMat.name === 'Brows') {
          mat.color.setHex(colorSpec.browColor);
          mat.roughness = 0.65;
          this.browsMaterial = mat;
          this.origBrowsMeshes.push(obj);
        } else {
          if (srcMat.name === 'Eyes' || srcMat.name === 'Face') {
            this.origEyesMeshes.push(obj);
          }
          if (srcMat.name === 'Pants' || srcMat.name === 'DarkClothes' || srcMat.name === 'Brown') {
            this.pantsMaterials.push({ mat, origName: srcMat.name });
          }
          if (srcMat.name === 'Belt') {
            this.beltMeshes.push(obj);
          }
          if (srcMat.name === 'Skin' && obj.isSkinnedMesh) {
            this._initHeadDeform(obj);
          }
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
        }
        obj.material = mat;
      }
    });

    // Attach facial charm, curved cute-face V2 overlay, modular hair mesh, and draped lace veil to Head bone
    const headBone = this.getBone('Head');
    if (headBone) {
      const classicGroup = new THREE.Group();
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
        classicGroup.add(blush);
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
        classicGroup.add(dot1, dot2);
      });

      const smileGeo = new THREE.TorusGeometry(0.072, 0.011, 6, 14, Math.PI * 0.75);
      const smileMat = new THREE.MeshBasicMaterial({
        color: this.gender === 'female' ? 0xc06c78 : 0x7c4f44,
      });
      const smile = new THREE.Mesh(smileGeo, smileMat);
      smile.position.set(0, 0.215, 0.502);
      smile.rotation.z = Math.PI * 1.125;
      classicGroup.add(smile);
      headBone.add(classicGroup);
      this.classicFaceGroup = classicGroup;

      // High-res curved Cute Face V2 overlay (transparent, blinks & closes eyes during prayer)
      const faceCanvas = document.createElement('canvas');
      faceCanvas.width = 768;
      faceCanvas.height = 640;
      const faceTex = new THREE.CanvasTexture(faceCanvas);
      faceTex.colorSpace = THREE.SRGBColorSpace;
      const faceMat = new THREE.MeshBasicMaterial({
        map: faceTex,
        transparent: true,
        depthWrite: false,
      });
      const faceMesh = new THREE.Mesh(
        createCurvedFaceGeometry(this.faceOptions.faceWidth ?? 1.0, this.faceOptions.chinTaper ?? 0.0),
        faceMat
      );
      faceMesh.renderOrder = 1;
      headBone.add(faceMesh);
      this.cuteFaceCanvas = faceCanvas;
      this.cuteFaceTex = faceTex;
      this.cuteFaceMesh = faceMesh;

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

    // Attach sculpted 3D shoes pivoted at the ankle for ground-leveling
    const lowerLegL = this.getBone('LowerLeg.L');
    const lowerLegR = this.getBone('LowerLeg.R');
    if (lowerLegL) {
      const shoeL = createShoeMesh(this.gender, spec.shoeColor);
      shoeL.position.set(-0.008, ANKLE_LOCAL_Y, 0);
      lowerLegL.add(shoeL);
      this.shoeL = shoeL;
    }
    if (lowerLegR) {
      const shoeR = createShoeMesh(this.gender, spec.shoeColor);
      shoeR.position.set(0.008, ANKLE_LOCAL_Y, 0);
      lowerLegR.add(shoeR);
      this.shoeR = shoeR;
    }

    // Bind shared 6 animations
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
    this._mountHairMesh();
    this._applyFaceStyleVisibility();
    this._applyFaceShape();
    this._mountSkirtMesh();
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

  async setAppearance({ characterId, hairId, hairColorId, skirtStyle, skirtColorId, legStyle, gender } = {}) {
    const nextCharId = characterId !== undefined ? normalizeCharacterId(characterId, gender || this.gender) : this.characterId;
    const nextGender = getCharacterSpec(nextCharId).gender;
    const nextHairId = hairId !== undefined ? normalizeHairId(hairId, nextCharId, nextGender) : this.hairId;
    const nextHairColorId =
      hairColorId !== undefined ? normalizeHairColorId(hairColorId, nextCharId, nextGender) : this.hairColorId;
    const nextSkirtStyle =
      skirtStyle !== undefined ? normalizeSkirtStyle(skirtStyle, nextCharId, nextGender) : this.skirtStyle;
    const nextSkirtColorId =
      skirtColorId !== undefined ? normalizeSkirtColorId(skirtColorId, nextCharId, nextGender) : this.skirtColorId;
    const nextLegStyle = legStyle !== undefined ? normalizeLegStyle(legStyle) : this.legStyle;

    const outfitChanged = nextCharId !== this.characterId || !this.modelRoot;
    const hairChanged = nextHairId !== this.hairId || !this.hairGroup;
    const colorChanged = nextHairColorId !== this.hairColorId;
    const skirtChanged =
      nextSkirtStyle !== this.skirtStyle ||
      nextSkirtColorId !== this.skirtColorId ||
      nextLegStyle !== this.legStyle;

    if (!outfitChanged && !hairChanged && !colorChanged && !skirtChanged) return;

    const loads = [];
    if (outfitChanged) loads.push(ensureCharacterLoaded(nextCharId));
    if (hairChanged) loads.push(ensureHairLoaded(nextHairId));

    const token = ++this._loadToken;
    if (loads.length > 0) await Promise.all(loads);
    if (this._loadToken !== token) return;

    this.characterId = nextCharId;
    this.gender = nextGender;
    this.hairId = nextHairId;
    this.hairColorId = nextHairColorId;
    this.skirtStyle = nextSkirtStyle;
    this.skirtColorId = nextSkirtColorId;
    this.legStyle = nextLegStyle;

    if (outfitChanged) {
      this.rebuildModel();
    } else {
      if (hairChanged) this._mountHairMesh();
      else if (colorChanged) this._syncHairAndBrowColors();
      if (skirtChanged) this._mountSkirtMesh();
    }
  }

  async setCharacter(characterId, fallbackGender = 'female') {
    await this.setAppearance({ characterId, gender: fallbackGender });
  }

  async setHair(hairId) {
    await this.setAppearance({ hairId });
  }

  setHairColor(hairColorId) {
    this.hairColorId = normalizeHairColorId(hairColorId, this.characterId, this.gender);
    this._syncHairAndBrowColors();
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

  showSpeechBubble(text, duration = 4.2) {
    if (!text || !this.speechSprite) return;
    const clean = String(text).trim();
    if (!clean) return;
    const display = clean.length > 26 ? clean.slice(0, 25) + '…' : clean;
    if (this.speechSprite.material.map) this.speechSprite.material.map.dispose();
    this.speechSprite.material.map = createSpeechBubbleTexture(display);
    this.speechSprite.material.needsUpdate = true;
    this.speechDuration = duration;
    this.speechTimer = duration;
    this.speechSprite.visible = true;
  }

  setPraying(praying) {
    this.isPraying = Boolean(praying);
  }

  setStandingPrayer(active) {
    this.isStandingPrayer = Boolean(active);
  }

  triggerHolyWaterDip() {
    this.holyWaterDipTimer = 0.72;
  }

  triggerSignOfCross() {
    this.signCrossTimer = this.signCrossDuration;
    this.signCrossAmenShown = false;
    this.showSpeechBubble('✝️ 성부와 성자와 성령의 이름으로', 2.25);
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
    if (this.faceStyle === 'cute') {
      const hb = this.getBone('Head');
      if (hb) hb.scale.setScalar(this.faceOptions.headScale ?? 1.0);
    }
    this.group.updateMatrixWorld(true);

    const hipsBone = this.getBone('Hips');
    // GLTFLoader deduplicates duplicate mesh/bone name "Body" (e.g. Body_1), so resolve reliably via Hips.parent
    const bodyBone =
      hipsBone && hipsBone.parent && hipsBone.parent.isBone ? hipsBone.parent : this.getBone('Body');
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
    const footBoneL = this.getBone('Foot.L');
    const footBoneR = this.getBone('Foot.R');

    const targetStand = !isMoving && !this.isPraying ? 1 : 0;
    this.standBlend = THREE.MathUtils.lerp(this.standBlend, targetStand, 1 - Math.exp(-8 * dt));
    if (Math.abs(this.standBlend - targetStand) < 0.002) this.standBlend = targetStand;

    const targetStandPray = this.isStandingPrayer && !this.isPraying && !isMoving ? 1 : 0;
    this.standingPrayBlend = THREE.MathUtils.lerp(
      this.standingPrayBlend,
      targetStandPray,
      1 - Math.exp(-5.5 * dt)
    );
    if (Math.abs(this.standingPrayBlend - targetStandPray) < 0.002) {
      this.standingPrayBlend = targetStandPray;
    }

    const baseFootLift = 0.02;
    this.modelRoot.position.y = baseFootLift;

    // 1) Serene upright standing posture (straighten Quaternius crouched Idle knees so feet stay flat)
    const uprightW = this.standBlend * (1 - this.prayBlend);
    if (uprightW > 0.002) {
      aimBoneTowardCharDir(upperLegL, this.modelRoot, _vD.set(0.03, -0.999, 0.02), uprightW * 0.9);
      aimBoneTowardCharDir(upperLegR, this.modelRoot, _vD.set(-0.03, -0.999, 0.02), uprightW * 0.9);
      aimBoneTowardCharDir(lowerLegL, this.modelRoot, _vD.set(0.02, -0.999, -0.02), uprightW * 0.95);
      aimBoneTowardCharDir(lowerLegR, this.modelRoot, _vD.set(-0.02, -0.999, -0.02), uprightW * 0.95);
    }

    // 2) Deep, reverent kneeling prayer posture (knees resting on top of floor, deep ~138° fold)
    if (this.prayBlend > 0.002) {
      const w = this.prayBlend * this.prayBlend * (3 - 2 * this.prayBlend);
      if (bodyBone) {
        bodyBone.position.y = THREE.MathUtils.lerp(bodyBone.position.y, 0.45, w);
        bodyBone.position.z = THREE.MathUtils.lerp(bodyBone.position.z, -0.05, w);
        bodyBone.updateMatrixWorld(true);
      }

      // Thighs angled forward-down (~42°), shins folded sharply back (~138° knee bend) resting along carpet
      aimBoneTowardCharDir(upperLegL, this.modelRoot, _vD.set(0.05, -0.74, 0.67), w);
      aimBoneTowardCharDir(upperLegR, this.modelRoot, _vD.set(-0.05, -0.74, 0.67), w);
      aimBoneTowardCharDir(lowerLegL, this.modelRoot, _vD.set(0.04, 0.08, -0.996), w);
      aimBoneTowardCharDir(lowerLegR, this.modelRoot, _vD.set(-0.04, 0.08, -0.996), w);

      const breathe = Math.sin(elapsed * 1.9) * 0.022 * w;
      applyLocalEulerOverlay(torsoBone, 0.18 + breathe, 0, 0, w);
      applyLocalEulerOverlay(headBone, 0.36 + breathe * 0.8, 0, 0, w);

      // Clasped hands centered at lowered chest level
      if (this.signCrossTimer <= 0) {
        aimBoneTowardCharDir(upperArmL, this.modelRoot, _vD.set(0.24, -0.68, 0.69), w);
        aimBoneTowardCharPoint(lowerArmL, this.modelRoot, _vD.set(0.035, 1.15, 0.62), w);
        aimBoneTowardCharDir(upperArmR, this.modelRoot, _vD.set(-0.24, -0.68, 0.69), w);
        aimBoneTowardCharPoint(lowerArmR, this.modelRoot, _vD.set(-0.035, 1.15, 0.62), w);
      }
    }

    // 3) Dynamic ankle leveling: dead-flat soles when standing, natural plantar-flexion when kneeling
    const kneelFlex = 0.85;
    const kneelW = this.prayBlend * this.prayBlend * (3 - 2 * this.prayBlend);
    const levelStrength = THREE.MathUtils.lerp(0.55, 1.0, this.standBlend);
    if (this.shoeL && lowerLegL) {
      const flatL = computeLevelAnklePitch(lowerLegL, this.modelRoot) * levelStrength;
      this.shoeL.rotation.x = THREE.MathUtils.lerp(flatL, kneelFlex, kneelW);
    }
    if (this.shoeR && lowerLegR) {
      const flatR = computeLevelAnklePitch(lowerLegR, this.modelRoot) * levelStrength;
      this.shoeR.rotation.x = THREE.MathUtils.lerp(flatR, kneelFlex, kneelW);
    }

    // Sync sibling IK Foot.L / Foot.R bones to the leveled/kneeling shoes so skinned ankles never stretch
    const footSyncW = Math.max(uprightW, kneelW);
    if (footSyncW > 0.002) {
      syncFootBoneToShoe(footBoneL, this.shoeL, footSyncW);
      syncFootBoneToShoe(footBoneR, this.shoeR, footSyncW);
    }

    const shScale = THREE.MathUtils.lerp(1.0, 1.24, this.prayBlend);
    this.contactShadow.scale.set(shScale, shScale, 1);

    // 4) Full Liturgical Sign of the Cross (성부와 성자와 성령의 이름으로 -> 아멘 합장 기도)
    let signAmenGlow = 0;
    this.signCrossInAmen = false;
    if (this.signCrossTimer > 0) {
      this.signCrossTimer = Math.max(0, this.signCrossTimer - dt);
      const elapsedCross = this.signCrossDuration - this.signCrossTimer;
      const crossPhaseEnd = 2.2;
      const yOff = -this.prayBlend * 0.47;

      if (elapsedCross < crossPhaseEnd) {
        // Phase 1: Right hand traces Forehead -> Chest -> Left Shoulder (+X) -> Right Shoulder (-X)
        const p = elapsedCross / crossPhaseEnd;
        const env = p < 0.1 ? p / 0.1 : 1;
        const w = THREE.MathUtils.clamp(env, 0, 1);

        const pts = [
          [0.0, 2.68 + yOff, 0.64], // 성부와 (이마)
          [0.0, 1.66 + yOff, 0.64], // 성자와 (가슴)
          [0.42, 1.9 + yOff, 0.6], // 성령의 (왼쪽 어깨)
          [-0.42, 1.9 + yOff, 0.6], // 이름으로 (오른쪽 어깨)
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

        const liftY = THREE.MathUtils.clamp((ty - (1.82 + yOff)) * 0.78, -0.42, 0.68);
        aimBoneTowardCharDir(upperArmR, this.modelRoot, _vD.set(-0.32 + tx * 0.28, -0.14 + liftY, 0.88), w);
        aimBoneTowardCharPoint(lowerArmR, this.modelRoot, _vD.set(tx, ty, tz), w);

        // Left hand rests reverently over lower chest while tracing the cross
        const leftRestW = w * 0.85;
        aimBoneTowardCharDir(upperArmL, this.modelRoot, _vD.set(0.24, -0.76, 0.6), leftRestW);
        aimBoneTowardCharPoint(lowerArmL, this.modelRoot, _vD.set(0.08, 1.54 + yOff, 0.56), leftRestW);

        applyLocalEulerOverlay(headBone, 0.14, 0, 0, w * (1 - this.prayBlend * 0.6));
      } else {
        // Phase 2: "아멘" — Both hands clasp together at chest + reverent bow & golden aura + closed eyes
        this.signCrossInAmen = true;
        if (!this.signCrossAmenShown) {
          this.signCrossAmenShown = true;
          this.showSpeechBubble('🙏 아멘', 2.2);
        }
        const amenDur = this.signCrossDuration - crossPhaseEnd; // 2.2s
        const p2 = THREE.MathUtils.clamp((elapsedCross - crossPhaseEnd) / amenDur, 0, 1);
        const blendIn = THREE.MathUtils.clamp(p2 / 0.18, 0, 1);
        const blendOut = this.isPraying ? 1 : THREE.MathUtils.clamp((1 - p2) / 0.22, 0, 1);
        const w = Math.min(blendIn, blendOut);
        const smoothW = w * w * (3 - 2 * w);
        signAmenGlow = smoothW;

        const claspY = 1.62 + yOff;
        // Transition right arm smoothly from right shoulder into clasped chest hands
        const rStart = THREE.MathUtils.clamp(p2 / 0.22, 0, 1);
        const rEase = rStart * rStart * (3 - 2 * rStart);
        const rxTarget = THREE.MathUtils.lerp(-0.36, -0.035, rEase);
        const ryTarget = THREE.MathUtils.lerp(1.86 + yOff, claspY, rEase);

        aimBoneTowardCharDir(upperArmL, this.modelRoot, _vD.set(0.24, -0.68, 0.69), smoothW);
        aimBoneTowardCharPoint(lowerArmL, this.modelRoot, _vD.set(0.035, claspY, 0.64), smoothW);
        aimBoneTowardCharDir(upperArmR, this.modelRoot, _vD.set(-0.24, -0.68, 0.69), smoothW);
        aimBoneTowardCharPoint(lowerArmR, this.modelRoot, _vD.set(rxTarget, ryTarget, 0.64), smoothW);

        const bowRemain = 1 - this.prayBlend * 0.7;
        applyLocalEulerOverlay(torsoBone, 0.16, 0, 0, smoothW * bowRemain);
        applyLocalEulerOverlay(headBone, 0.34, 0, 0, smoothW * bowRemain);
      }
    }

    // 4b) Standing clasped-hands prayer (e.g. Peace Prayer while standing)
    if (this.standingPrayBlend > 0.002 && this.signCrossTimer <= 0 && this.candleTimer <= 0 && this.holyWaterDipTimer <= 0) {
      const sw = this.standingPrayBlend * this.standingPrayBlend * (3 - 2 * this.standingPrayBlend);
      const breathe = Math.sin(elapsed * 1.9) * 0.02 * sw;
      applyLocalEulerOverlay(torsoBone, 0.12 + breathe, 0, 0, sw);
      applyLocalEulerOverlay(headBone, 0.28 + breathe * 0.8, 0, 0, sw);
      aimBoneTowardCharDir(upperArmL, this.modelRoot, _vD.set(0.24, -0.68, 0.69), sw);
      aimBoneTowardCharPoint(lowerArmL, this.modelRoot, _vD.set(0.035, 1.62, 0.64), sw);
      aimBoneTowardCharDir(upperArmR, this.modelRoot, _vD.set(-0.24, -0.68, 0.69), sw);
      aimBoneTowardCharPoint(lowerArmR, this.modelRoot, _vD.set(-0.035, 1.62, 0.64), sw);
    }

    // 4c) Holy water hand-dip gesture (reaching down-forward into font bowl)
    if (this.holyWaterDipTimer > 0 && this.signCrossTimer <= 0) {
      this.holyWaterDipTimer = Math.max(0, this.holyWaterDipTimer - dt);
      const p = (0.72 - this.holyWaterDipTimer) / 0.72;
      const w = Math.sin(p * Math.PI);
      applyLocalEulerOverlay(torsoBone, 0.14, 0, 0, w);
      applyLocalEulerOverlay(headBone, 0.2, 0, 0, w);
      aimBoneTowardCharDir(upperArmR, this.modelRoot, _vD.set(-0.16, -0.36, 0.92), w);
      aimBoneTowardCharPoint(lowerArmR, this.modelRoot, _vD.set(-0.06, 1.68, 1.05), w);
    }

    // Animate Golden Cross Gleam during Sign of the Cross
    if (this.crossGleam) {
      if (this.signCrossTimer > 0) {
        const elapsedCross = this.signCrossDuration - this.signCrossTimer;
        const pTotal = elapsedCross / this.signCrossDuration;
        const fade = pTotal < 0.12 ? pTotal / 0.12 : pTotal > 0.78 ? (1 - pTotal) / 0.22 : 1;
        const pulse = 0.85 + Math.sin(elapsed * 8) * 0.15;
        this.crossGleam.visible = true;
        this.crossGleam.position.set(0, THREE.MathUtils.lerp(1.06, 0.82, this.prayBlend) + Math.sin(elapsed * 3) * 0.02, 0.44);
        const s = 0.75 + Math.min(1, pTotal * 2.2) * 0.4;
        this.crossGleam.scale.setScalar(s);
        this.crossGleamMat.opacity = Math.max(0, fade * 0.85 * pulse);
        this.crossGleamHaloMat.opacity = Math.max(0, fade * 0.42 * pulse);
      } else {
        this.crossGleam.visible = false;
      }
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

    // Natural eye blinking & peaceful closed-eye prayer for Cute Face V2
    if (this.faceStyle === 'cute') {
      this.blinkTimer -= dt;
      if (!this.isBlinking && this.blinkTimer <= 0) {
        this.isBlinking = true;
        this.blinkTimer = 0.13;
      } else if (this.isBlinking && this.blinkTimer <= 0) {
        this.isBlinking = false;
        this.blinkTimer = 2.6 + Math.random() * 2.4;
      }
      this._redrawCuteFace(false);
    }

    // Graceful skirt sway while walking & forward drape while kneeling
    if (this.skirtGroup) {
      const kW = this.prayBlend * this.prayBlend * (3 - 2 * this.prayBlend);
      const walkSway = isMoving && !this.isPraying ? Math.sin(elapsed * 8.2) * 0.045 : Math.sin(elapsed * 1.5) * 0.008;
      this.skirtGroup.rotation.z = walkSway * (1 - kW);
      this.skirtGroup.rotation.x = THREE.MathUtils.lerp(0, -0.34, kW);
      this.skirtGroup.position.z = THREE.MathUtils.lerp(0, 0.08, kW);
      this.skirtGroup.scale.set(
        THREE.MathUtils.lerp(1, 1.05, kW),
        THREE.MathUtils.lerp(1, 0.92, kW),
        THREE.MathUtils.lerp(1, 1.24, kW)
      );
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

    const ringIntensity = Math.max(this.prayBlend, signAmenGlow * 0.85, this.standingPrayBlend * 0.78);
    if (ringIntensity > 0.02) {
      this.prayerRing.visible = true;
      this.prayerRing.material.opacity = 0.65 * ringIntensity;
      const ps = 1 + Math.sin(elapsed * 3.2) * 0.06;
      this.prayerRing.scale.set(ps, ps, 1);
    } else {
      this.prayerRing.visible = false;
    }
  }

  dispose() {
    this._loadToken++;
    this._hairToken++;
    if (this.mixer) this.mixer.stopAllAction();
    if (this.nameSprite && this.nameSprite.material.map) {
      this.nameSprite.material.map.dispose();
    }
    if (this.speechSprite && this.speechSprite.material.map) {
      this.speechSprite.material.map.dispose();
    }
    if (this.cuteFaceTex) {
      this.cuteFaceTex.dispose();
      this.cuteFaceTex = null;
    }
    this.group.traverse((obj) => {
      if (obj.isMesh && obj.material && obj.geometry !== sharedVeilGeo) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }
}
