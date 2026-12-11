import { mat4, vec3 } from 'wgpu-matrix';
import { interleaveVertexAttributes } from '../geometry/primitives';
import { createSceneNode, type SceneNode } from '../scene/sceneGraph';

const GLB_MAGIC = 0x46546c67; // 'glTF'
const GLB_CHUNK_JSON = 0x4e4f534a; // 'JSON'
const GLB_CHUNK_BIN = 0x004e4942; // 'BIN\0'

const COMPONENT_BYTE_SIZE: Record<number, number> = {
  5120: 1, // BYTE
  5121: 1, // UNSIGNED_BYTE
  5122: 2, // SHORT
  5123: 2, // UNSIGNED_SHORT
  5125: 4, // UNSIGNED_INT
  5126: 4, // FLOAT
};

const ACCESSOR_TYPE_COMPONENTS: Record<string, number> = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16,
};

interface GltfBufferView {
  buffer: number;
  byteOffset?: number;
  byteLength: number;
  byteStride?: number;
}

interface GltfAccessor {
  bufferView?: number;
  byteOffset?: number;
  componentType: number;
  normalized?: boolean;
  count: number;
  type: string;
}

interface GltfPrimitive {
  attributes: Record<string, number>;
  indices?: number;
  material?: number;
  mode?: number;
}

interface GltfMesh {
  name?: string;
  primitives: GltfPrimitive[];
}

interface GltfNode {
  name?: string;
  children?: number[];
  mesh?: number;
  matrix?: number[];
  translation?: [number, number, number];
  rotation?: [number, number, number, number];
  scale?: [number, number, number];
}

interface GltfMaterial {
  name?: string;
  pbrMetallicRoughness?: {
    baseColorFactor?: [number, number, number, number];
    baseColorTexture?: {
      index: number;
      texCoord?: number;
    };
  };
}

interface GltfTexture {
  source?: number;
  sampler?: number;
}

interface GltfImage {
  name?: string;
  bufferView?: number;
  mimeType?: string;
  uri?: string;
}

interface GltfSceneDef {
  name?: string;
  nodes?: number[];
}

interface GltfJson {
  scene?: number;
  scenes?: GltfSceneDef[];
  nodes?: GltfNode[];
  meshes?: GltfMesh[];
  materials?: GltfMaterial[];
  textures?: GltfTexture[];
  images?: GltfImage[];
  accessors?: GltfAccessor[];
  bufferViews?: GltfBufferView[];
}

export interface ParsedPrimitive {
  /** 与 Step 1 一致的交错顶点缓冲：position(3) + normal(3) + uv(2)，stride = 32 bytes */
  vertices: Float32Array<ArrayBuffer>;
  /** 统一转换为 Uint32Array 的三角形索引 */
  indices: Uint32Array<ArrayBuffer>;
  vertexCount: number;
  indexCount: number;
  /** 对应 ParsedGlbScene.materials 的索引（无材质时为 undefined） */
  materialIndex?: number;
  /** 局部空间包围盒最小/最大角点，用于快速计算整场景归一化矩阵 */
  aabbMin: [number, number, number];
  aabbMax: [number, number, number];
}

export interface ParsedMesh {
  name: string;
  primitives: ParsedPrimitive[];
}

export interface ParsedMaterial {
  name: string;
  /** 材质基础固有色系数，默认 [1, 1, 1, 1] */
  baseColorFactor: [number, number, number, number];
  /** 已解析过 glTF texture -> source 间接索引，直接指向 ParsedGlbScene.images 的下标 */
  baseColorTextureIndex?: number;
}

export interface ParsedGlbScene {
  name: string;
  nodes: SceneNode[];
  rootNodeIndices: number[];
  meshes: ParsedMesh[];
  materials: ParsedMaterial[];
  images: (ImageBitmap | null)[];
  /** 将整个模型自动居中至原点并等比缩放到直径约 2.0 单位的根节点归一化变换矩阵 */
  rootTransform: Float32Array<ArrayBuffer>;
}

/**
 * 读取单个标量分量值（支持 normalized 整型归一化）
 */
function readComponent(
  view: DataView,
  byteOffset: number,
  componentType: number,
  normalized: boolean,
): number {
  switch (componentType) {
    case 5120: {
      const v = view.getInt8(byteOffset);
      return normalized ? Math.max(v / 127, -1) : v;
    }
    case 5121: {
      const v = view.getUint8(byteOffset);
      return normalized ? v / 255 : v;
    }
    case 5122: {
      const v = view.getInt16(byteOffset, true);
      return normalized ? Math.max(v / 32767, -1) : v;
    }
    case 5123: {
      const v = view.getUint16(byteOffset, true);
      return normalized ? v / 65535 : v;
    }
    case 5125:
      return view.getUint32(byteOffset, true);
    case 5126:
      return view.getFloat32(byteOffset, true);
    default:
      throw new Error(`不支持的 glTF componentType: ${componentType}`);
  }
}

/**
 * 读取浮点属性 Accessor（如 POSITION / NORMAL / TEXCOORD_0）为紧凑 Float32Array
 */
function readFloatAccessor(
  gltf: GltfJson,
  binChunk: Uint8Array,
  accessorIndex: number,
): Float32Array<ArrayBuffer> {
  const accessor = gltf.accessors?.[accessorIndex];
  if (!accessor || accessor.bufferView === undefined) {
    throw new Error(`无效的 Accessor 索引: ${accessorIndex}`);
  }

  const bufferView = gltf.bufferViews?.[accessor.bufferView];
  if (!bufferView) {
    throw new Error(`无效的 BufferView 索引: ${accessor.bufferView}`);
  }

  const numComponents = ACCESSOR_TYPE_COMPONENTS[accessor.type];
  const compSize = COMPONENT_BYTE_SIZE[accessor.componentType];
  if (!numComponents || !compSize) {
    throw new Error(`不支持的 Accessor 类型: ${accessor.type} / ${accessor.componentType}`);
  }

  const elementSize = numComponents * compSize;
  const stride = bufferView.byteStride && bufferView.byteStride > 0 ? bufferView.byteStride : elementSize;
  const baseOffset = (bufferView.byteOffset ?? 0) + (accessor.byteOffset ?? 0);
  const view = new DataView(binChunk.buffer, binChunk.byteOffset, binChunk.byteLength);
  const normalized = Boolean(accessor.normalized);

  const out = new Float32Array(accessor.count * numComponents);
  for (let i = 0; i < accessor.count; i++) {
    const elemOffset = baseOffset + i * stride;
    const outBase = i * numComponents;
    for (let c = 0; c < numComponents; c++) {
      out[outBase + c] = readComponent(view, elemOffset + c * compSize, accessor.componentType, normalized);
    }
  }
  return out;
}

/**
 * 读取索引 Accessor 并统一转为 Uint32Array（自动兼容 Uint8 / Uint16 / Uint32）
 */
function readIndicesAccessor(
  gltf: GltfJson,
  binChunk: Uint8Array,
  accessorIndex: number,
): Uint32Array<ArrayBuffer> {
  const accessor = gltf.accessors?.[accessorIndex];
  if (!accessor || accessor.bufferView === undefined) {
    throw new Error(`无效的索引 Accessor: ${accessorIndex}`);
  }

  const bufferView = gltf.bufferViews?.[accessor.bufferView];
  if (!bufferView) {
    throw new Error(`无效的索引 BufferView: ${accessor.bufferView}`);
  }

  const compSize = COMPONENT_BYTE_SIZE[accessor.componentType];
  const stride = bufferView.byteStride && bufferView.byteStride > 0 ? bufferView.byteStride : compSize;
  const baseOffset = (bufferView.byteOffset ?? 0) + (accessor.byteOffset ?? 0);
  const view = new DataView(binChunk.buffer, binChunk.byteOffset, binChunk.byteLength);

  const out = new Uint32Array(accessor.count);
  for (let i = 0; i < accessor.count; i++) {
    const offset = baseOffset + i * stride;
    if (accessor.componentType === 5121) {
      out[i] = view.getUint8(offset);
    } else if (accessor.componentType === 5123) {
      out[i] = view.getUint16(offset, true);
    } else if (accessor.componentType === 5125) {
      out[i] = view.getUint32(offset, true);
    } else {
      throw new Error(`不支持的索引 componentType: ${accessor.componentType}`);
    }
  }
  return out;
}

/**
 * 当模型 Primitive 缺失 NORMAL 属性时，根据三角形绕序自动计算平滑/面法线兜底
 */
function computeFallbackNormals(
  positions: Float32Array<ArrayBuffer>,
  indices: Uint32Array<ArrayBuffer>,
): Float32Array<ArrayBuffer> {
  const normals = new Float32Array(positions.length);
  const a = vec3.create();
  const b = vec3.create();
  const c = vec3.create();
  const ab = vec3.create();
  const ac = vec3.create();
  const faceNormal = vec3.create();

  for (let i = 0; i + 2 < indices.length; i += 3) {
    const i0 = indices[i + 0] * 3;
    const i1 = indices[i + 1] * 3;
    const i2 = indices[i + 2] * 3;

    vec3.set(positions[i0], positions[i0 + 1], positions[i0 + 2], a);
    vec3.set(positions[i1], positions[i1 + 1], positions[i1 + 2], b);
    vec3.set(positions[i2], positions[i2 + 1], positions[i2 + 2], c);

    vec3.subtract(b, a, ab);
    vec3.subtract(c, a, ac);
    vec3.cross(ab, ac, faceNormal);

    normals[i0] += faceNormal[0];
    normals[i0 + 1] += faceNormal[1];
    normals[i0 + 2] += faceNormal[2];

    normals[i1] += faceNormal[0];
    normals[i1 + 1] += faceNormal[1];
    normals[i1 + 2] += faceNormal[2];

    normals[i2] += faceNormal[0];
    normals[i2 + 1] += faceNormal[1];
    normals[i2 + 2] += faceNormal[2];
  }

  for (let i = 0; i < normals.length; i += 3) {
    const len = Math.hypot(normals[i], normals[i + 1], normals[i + 2]);
    if (len > 1e-6) {
      normals[i] /= len;
      normals[i + 1] /= len;
      normals[i + 2] /= len;
    } else {
      normals[i] = 0;
      normals[i + 1] = 1;
      normals[i + 2] = 0;
    }
  }

  return normals;
}

/**
 * 计算单组顶点位置的局部 AABB 包围盒
 */
export function computePositionsAABB(
  positions: Float32Array<ArrayBuffer>,
): { min: [number, number, number]; max: [number, number, number] } {
  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxZ = -Infinity;

  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i];
    const y = positions[i + 1];
    const z = positions[i + 2];
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (z < minZ) minZ = z;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
    if (z > maxZ) maxZ = z;
  }

  if (!Number.isFinite(minX)) {
    return { min: [-0.5, -0.5, -0.5], max: [0.5, 0.5, 0.5] };
  }

  return {
    min: [minX, minY, minZ],
    max: [maxX, maxY, maxZ],
  };
}

/**
 * 计算整个场景的世界空间 AABB 包围盒，并返回居中且缩放至目标直径（默认 2.0 单位）的根节点归一化矩阵
 */
export function computeSceneNormalizationMatrix(
  nodes: SceneNode[],
  rootNodeIndices: number[],
  meshes: ParsedMesh[],
  targetDiameter = 2.0,
): Float32Array<ArrayBuffer> {
  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxZ = -Infinity;

  const expandCorner = (worldMat: Float32Array<ArrayBuffer>, x: number, y: number, z: number): void => {
    const wx = worldMat[0] * x + worldMat[4] * y + worldMat[8] * z + worldMat[12];
    const wy = worldMat[1] * x + worldMat[5] * y + worldMat[9] * z + worldMat[13];
    const wz = worldMat[2] * x + worldMat[6] * y + worldMat[10] * z + worldMat[14];
    if (wx < minX) minX = wx;
    if (wy < minY) minY = wy;
    if (wz < minZ) minZ = wz;
    if (wx > maxX) maxX = wx;
    if (wy > maxY) maxY = wy;
    if (wz > maxZ) maxZ = wz;
  };

  // 使用临时栈矩阵估算初始静态包围盒（不修改 SceneNode.worldMatrix，保留给作业 2）
  const visit = (nodeIndex: number, parentMat: Float32Array<ArrayBuffer> | null): void => {
    const node = nodes[nodeIndex];
    if (!node) return;

    const currentMat = new Float32Array(16);
    if (parentMat) {
      mat4.multiply(parentMat, node.localMatrix, currentMat);
    } else {
      mat4.copy(node.localMatrix, currentMat);
    }

    if (node.meshIndex !== undefined) {
      const mesh = meshes[node.meshIndex];
      if (mesh) {
        for (const prim of mesh.primitives) {
          const [lx0, ly0, lz0] = prim.aabbMin;
          const [lx1, ly1, lz1] = prim.aabbMax;
          expandCorner(currentMat, lx0, ly0, lz0);
          expandCorner(currentMat, lx1, ly0, lz0);
          expandCorner(currentMat, lx0, ly1, lz0);
          expandCorner(currentMat, lx1, ly1, lz0);
          expandCorner(currentMat, lx0, ly0, lz1);
          expandCorner(currentMat, lx1, ly0, lz1);
          expandCorner(currentMat, lx0, ly1, lz1);
          expandCorner(currentMat, lx1, ly1, lz1);
        }
      }
    }

    for (const childIndex of node.children) {
      visit(childIndex, currentMat);
    }
  };

  for (const rootIndex of rootNodeIndices) {
    visit(rootIndex, null);
  }

  const rootTransform = new Float32Array(16);
  if (!Number.isFinite(minX)) {
    mat4.identity(rootTransform);
    return rootTransform;
  }

  const centerX = (minX + maxX) * 0.5;
  const centerY = (minY + maxY) * 0.5;
  const centerZ = (minZ + maxZ) * 0.5;
  const diameter = Math.hypot(maxX - minX, maxY - minY, maxZ - minZ);
  const scale = diameter > 1e-5 ? targetDiameter / diameter : 1.0;

  // 先平移至原点居中，再统一缩放到目标直径：M = S(scale) * T(-center)
  mat4.uniformScaling(scale, rootTransform);
  mat4.translate(rootTransform, [-centerX, -centerY, -centerZ], rootTransform);
  return rootTransform;
}

/**
 * 纯原生 TypeScript glTF 2.0 `.glb` 二进制解析器
 * 解包 Header / JSON Chunk / BIN Chunk，输出节点树、交错顶点网格、材质与 ImageBitmap 贴图。
 */
export async function parseGlb(arrayBuffer: ArrayBuffer, fileName = 'model.glb'): Promise<ParsedGlbScene> {
  if (arrayBuffer.byteLength < 12) {
    throw new Error('无效的 .glb 文件：文件头长度不足 12 字节。');
  }

  const headerView = new DataView(arrayBuffer, 0, 12);
  const magic = headerView.getUint32(0, true);
  const version = headerView.getUint32(4, true);
  const totalLength = headerView.getUint32(8, true);

  if (magic !== GLB_MAGIC) {
    throw new Error('无效的 .glb 文件：Magic Number 不是 glTF。');
  }
  if (version !== 2) {
    throw new Error(`仅支持 glTF 2.0，当前文件版本为 ${version}。`);
  }

  let jsonChunkBytes: Uint8Array | null = null;
  let binChunkBytes = new Uint8Array(0);

  let offset = 12;
  const end = Math.min(totalLength, arrayBuffer.byteLength);
  while (offset + 8 <= end) {
    const chunkView = new DataView(arrayBuffer, offset, 8);
    const chunkLength = chunkView.getUint32(0, true);
    const chunkType = chunkView.getUint32(4, true);
    const dataOffset = offset + 8;

    if (dataOffset + chunkLength > end) {
      throw new Error('.glb Chunk 越界，文件可能已损坏。');
    }

    if (chunkType === GLB_CHUNK_JSON) {
      jsonChunkBytes = new Uint8Array(arrayBuffer, dataOffset, chunkLength);
    } else if (chunkType === GLB_CHUNK_BIN) {
      binChunkBytes = new Uint8Array(arrayBuffer, dataOffset, chunkLength);
    }

    offset = dataOffset + chunkLength;
  }

  if (!jsonChunkBytes) {
    throw new Error('.glb 文件缺少必需的 JSON Chunk。');
  }

  const gltf = JSON.parse(new TextDecoder('utf-8').decode(jsonChunkBytes)) as GltfJson;

  // 1. 解码内嵌图片为 ImageBitmap
  const images: (ImageBitmap | null)[] = [];
  for (const imgDef of gltf.images ?? []) {
    if (imgDef.bufferView !== undefined) {
      const bv = gltf.bufferViews?.[imgDef.bufferView];
      if (!bv) {
        images.push(null);
        continue;
      }
      const byteOffset = bv.byteOffset ?? 0;
      const imgSlice = binChunkBytes.slice(byteOffset, byteOffset + bv.byteLength);
      const blob = new Blob([imgSlice], { type: imgDef.mimeType ?? 'image/png' });
      images.push(await createImageBitmap(blob));
    } else if (imgDef.uri?.startsWith('data:')) {
      const response = await fetch(imgDef.uri);
      const blob = await response.blob();
      images.push(await createImageBitmap(blob));
    } else {
      images.push(null);
    }
  }

  // 2. 提取材质信息（解析 texture -> image source 索引）
  const materials: ParsedMaterial[] = (gltf.materials ?? []).map((matDef, index) => {
    const pbr = matDef.pbrMetallicRoughness;
    const baseColorFactor: [number, number, number, number] = pbr?.baseColorFactor
      ? [
          pbr.baseColorFactor[0],
          pbr.baseColorFactor[1],
          pbr.baseColorFactor[2],
          pbr.baseColorFactor[3],
        ]
      : [1, 1, 1, 1];

    const texIndex = pbr?.baseColorTexture?.index;
    const baseColorTextureIndex =
      texIndex !== undefined ? gltf.textures?.[texIndex]?.source : undefined;

    return {
      name: matDef.name ?? `Material_${index}`,
      baseColorFactor,
      baseColorTextureIndex,
    };
  });

  // 3. 提取所有 Mesh 与 Primitive（打包为 32B 交错顶点 + Uint32 索引）
  const meshes: ParsedMesh[] = (gltf.meshes ?? []).map((meshDef, meshIdx) => {
    const primitives: ParsedPrimitive[] = [];

    for (const primDef of meshDef.primitives) {
      // 跳过非三角形图元（mode 缺失默认为 4 = TRIANGLES）
      if (primDef.mode !== undefined && primDef.mode !== 4) {
        continue;
      }
      const posAccIdx = primDef.attributes.POSITION;
      if (posAccIdx === undefined) {
        continue;
      }

      const positions = readFloatAccessor(gltf, binChunkBytes, posAccIdx);
      const vertexCount = positions.length / 3;

      let indices: Uint32Array<ArrayBuffer>;
      if (primDef.indices !== undefined) {
        indices = readIndicesAccessor(gltf, binChunkBytes, primDef.indices);
      } else {
        indices = new Uint32Array(vertexCount);
        for (let i = 0; i < vertexCount; i++) {
          indices[i] = i;
        }
      }

      const normals =
        primDef.attributes.NORMAL !== undefined
          ? readFloatAccessor(gltf, binChunkBytes, primDef.attributes.NORMAL)
          : computeFallbackNormals(positions, indices);

      const uvs =
        primDef.attributes.TEXCOORD_0 !== undefined
          ? readFloatAccessor(gltf, binChunkBytes, primDef.attributes.TEXCOORD_0)
          : new Float32Array(vertexCount * 2);

      const vertices = interleaveVertexAttributes(positions, normals, uvs);
      const { min, max } = computePositionsAABB(positions);

      primitives.push({
        vertices,
        indices,
        vertexCount,
        indexCount: indices.length,
        materialIndex: primDef.material,
        aabbMin: min,
        aabbMax: max,
      });
    }

    return {
      name: meshDef.name ?? `Mesh_${meshIdx}`,
      primitives,
    };
  });

  // 4. 构建场景图节点树
  const nodes: SceneNode[] = (gltf.nodes ?? []).map((nodeDef, nodeIdx) => {
    const localMatrix = new Float32Array(16);
    if (nodeDef.matrix && nodeDef.matrix.length === 16) {
      localMatrix.set(nodeDef.matrix);
    } else {
      mat4.identity(localMatrix);
      if (nodeDef.translation) {
        mat4.translate(localMatrix, nodeDef.translation, localMatrix);
      }
      if (nodeDef.rotation) {
        const rotMat = mat4.fromQuat(nodeDef.rotation);
        mat4.multiply(localMatrix, rotMat, localMatrix);
      }
      if (nodeDef.scale) {
        mat4.scale(localMatrix, nodeDef.scale, localMatrix);
      }
    }

    return createSceneNode(nodeDef.name ?? `Node_${nodeIdx}`, {
      children: nodeDef.children ? [...nodeDef.children] : [],
      localMatrix,
      meshIndex: nodeDef.mesh,
    });
  });

  // 5. 确定根节点索引列表
  const defaultSceneIdx = gltf.scene ?? 0;
  let rootNodeIndices: number[] = gltf.scenes?.[defaultSceneIdx]?.nodes
    ? [...gltf.scenes[defaultSceneIdx].nodes!]
    : [];

  if (rootNodeIndices.length === 0 && nodes.length > 0) {
    const childSet = new Set<number>();
    for (const n of nodes) {
      for (const c of n.children) {
        childSet.add(c);
      }
    }
    rootNodeIndices = nodes.map((_, idx) => idx).filter((idx) => !childSet.has(idx));
  }

  // 6. 计算整场景归一化变换矩阵
  const rootTransform = computeSceneNormalizationMatrix(nodes, rootNodeIndices, meshes, 2.0);

  return {
    name: fileName,
    nodes,
    rootNodeIndices,
    meshes,
    materials,
    images,
    rootTransform,
  };
}
