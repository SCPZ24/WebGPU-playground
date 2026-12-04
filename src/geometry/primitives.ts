/**
 * 单个顶点的浮点数数量：position (3) + normal (3) + uv (2) = 8 floats
 */
export const VERTEX_FLOAT_COUNT = 8;

/**
 * 交错顶点布局字节步长：8 * 4 Bytes = 32 Bytes
 */
export const VERTEX_STRIDE = VERTEX_FLOAT_COUNT * Float32Array.BYTES_PER_ELEMENT;

export interface GeometryData {
  /** 交错布局顶点数据：[px, py, pz, nx, ny, nz, u, v]，单顶点 32 Bytes */
  vertices: Float32Array<ArrayBuffer>;
  /** 独立顶点位置属性（vec3f，供阶段二 .glb 加载器或阶段三法线外扩描边扩展复用） */
  positions: Float32Array<ArrayBuffer>;
  /** 独立顶点法线属性（vec3f） */
  normals: Float32Array<ArrayBuffer>;
  /** 独立 UV 坐标属性（vec2f） */
  uvs: Float32Array<ArrayBuffer>;
  /** Uint32 索引数据（严格逆时针 CCW 正面绕序） */
  indices: Uint32Array<ArrayBuffer>;
  vertexCount: number;
  indexCount: number;
}

/**
 * 将独立的 position / normal / uv 数组打包为单条交错（Interleaved）Float32Array
 * 内存布局（32 Bytes / vertex）：
 * - [0..12)  position: float32x3 (@location(0))
 * - [12..24) normal:   float32x3 (@location(1))
 * - [24..32) uv:       float32x2 (@location(2))
 */
export function interleaveVertexAttributes(
  positions: Float32Array<ArrayBuffer>,
  normals: Float32Array<ArrayBuffer>,
  uvs: Float32Array<ArrayBuffer>,
): Float32Array<ArrayBuffer> {
  const vertexCount = positions.length / 3;
  const interleaved = new Float32Array(vertexCount * VERTEX_FLOAT_COUNT);

  for (let i = 0; i < vertexCount; i++) {
    const base = i * VERTEX_FLOAT_COUNT;
    const pIdx = i * 3;
    const uvIdx = i * 2;

    interleaved[base + 0] = positions[pIdx + 0];
    interleaved[base + 1] = positions[pIdx + 1];
    interleaved[base + 2] = positions[pIdx + 2];

    interleaved[base + 3] = normals[pIdx + 0];
    interleaved[base + 4] = normals[pIdx + 1];
    interleaved[base + 5] = normals[pIdx + 2];

    interleaved[base + 6] = uvs[uvIdx + 0];
    interleaved[base + 7] = uvs[uvIdx + 1];
  }

  return interleaved;
}

/**
 * 生成程序化 UV 球体（右手坐标系，外部观察逆时针 CCW 绕序）
 * @param radius 球体半径，默认 1.0
 * @param widthSegments 经度分段数，默认 36
 * @param heightSegments 纬度分段数，默认 20
 */
export function createSphere(
  radius = 1.0,
  widthSegments = 36,
  heightSegments = 20,
): GeometryData {
  const wSeg = Math.max(3, Math.floor(widthSegments));
  const hSeg = Math.max(2, Math.floor(heightSegments));

  const vertexCount = (wSeg + 1) * (hSeg + 1);
  const positions = new Float32Array(vertexCount * 3);
  const normals = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const indexList: number[] = [];

  let vCursor = 0;
  for (let iy = 0; iy <= hSeg; iy++) {
    const v = iy / hSeg;
    const theta = v * Math.PI; // [0, π]：北极 (+Y) -> 南极 (-Y)
    const sinTheta = Math.sin(theta);
    const cosTheta = Math.cos(theta);

    for (let ix = 0; ix <= wSeg; ix++) {
      const u = ix / wSeg;
      const phi = u * Math.PI * 2; // [0, 2π]：从 +Z 出发沿 +Y 轴逆时针环绕 (+Z -> +X -> -Z -> -X)

      const nx = sinTheta * Math.sin(phi);
      const ny = cosTheta;
      const nz = sinTheta * Math.cos(phi);

      const pIdx = vCursor * 3;
      positions[pIdx + 0] = radius * nx;
      positions[pIdx + 1] = radius * ny;
      positions[pIdx + 2] = radius * nz;

      normals[pIdx + 0] = nx;
      normals[pIdx + 1] = ny;
      normals[pIdx + 2] = nz;

      const uvIdx = vCursor * 2;
      uvs[uvIdx + 0] = u;
      uvs[uvIdx + 1] = v;

      vCursor++;
    }
  }

  const rowStride = wSeg + 1;
  for (let iy = 0; iy < hSeg; iy++) {
    for (let ix = 0; ix < wSeg; ix++) {
      const a = iy * rowStride + ix;
      const b = a + 1;
      const c = (iy + 1) * rowStride + ix;
      const d = c + 1;

      // 从球体外部观察：a(左上), b(右上), c(左下), d(右下)
      // 逆时针（CCW）三角形：(a, c, b) 与 (b, c, d)，跳过南北极退化零面积三角形
      if (iy !== 0) {
        indexList.push(a, c, b);
      }
      if (iy !== hSeg - 1) {
        indexList.push(b, c, d);
      }
    }
  }

  const indices = new Uint32Array(indexList);
  const vertices = interleaveVertexAttributes(positions, normals, uvs);

  return {
    vertices,
    positions,
    normals,
    uvs,
    indices,
    vertexCount,
    indexCount: indices.length,
  };
}

/**
 * 生成程序化立方体（每面独立硬边法线，外部观察逆时针 CCW 绕序）
 * @param size 立方体边长，默认 1.5
 */
export function createCube(size = 1.5): GeometryData {
  const h = size * 0.5;

  // 每个面按从外部正视该面时的 [左上 v0, 左下 v1, 右下 v2, 右上 v3] 排列，满足 (v1-v0)×(v2-v0) 指向外法线（CCW）
  const faces: {
    normal: [number, number, number];
    corners: [
      [number, number, number],
      [number, number, number],
      [number, number, number],
      [number, number, number],
    ];
  }[] = [
    // Front (+Z)
    {
      normal: [0, 0, 1],
      corners: [
        [-h, +h, +h],
        [-h, -h, +h],
        [+h, -h, +h],
        [+h, +h, +h],
      ],
    },
    // Back (-Z)
    {
      normal: [0, 0, -1],
      corners: [
        [+h, +h, -h],
        [+h, -h, -h],
        [-h, -h, -h],
        [-h, +h, -h],
      ],
    },
    // Right (+X)
    {
      normal: [1, 0, 0],
      corners: [
        [+h, +h, +h],
        [+h, -h, +h],
        [+h, -h, -h],
        [+h, +h, -h],
      ],
    },
    // Left (-X)
    {
      normal: [-1, 0, 0],
      corners: [
        [-h, +h, -h],
        [-h, -h, -h],
        [-h, -h, +h],
        [-h, +h, +h],
      ],
    },
    // Top (+Y)
    {
      normal: [0, 1, 0],
      corners: [
        [-h, +h, -h],
        [-h, +h, +h],
        [+h, +h, +h],
        [+h, +h, -h],
      ],
    },
    // Bottom (-Y)
    {
      normal: [0, -1, 0],
      corners: [
        [-h, -h, +h],
        [-h, -h, -h],
        [+h, -h, -h],
        [+h, -h, +h],
      ],
    },
  ];

  const vertexCount = faces.length * 4;
  const positions = new Float32Array(vertexCount * 3);
  const normals = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const indices = new Uint32Array(faces.length * 6);

  const faceUVs: [number, number][] = [
    [0, 0],
    [0, 1],
    [1, 1],
    [1, 0],
  ];

  for (let f = 0; f < faces.length; f++) {
    const face = faces[f];
    const baseVertex = f * 4;

    for (let c = 0; c < 4; c++) {
      const vIdx = baseVertex + c;
      const pIdx = vIdx * 3;
      const uvIdx = vIdx * 2;

      positions[pIdx + 0] = face.corners[c][0];
      positions[pIdx + 1] = face.corners[c][1];
      positions[pIdx + 2] = face.corners[c][2];

      normals[pIdx + 0] = face.normal[0];
      normals[pIdx + 1] = face.normal[1];
      normals[pIdx + 2] = face.normal[2];

      uvs[uvIdx + 0] = faceUVs[c][0];
      uvs[uvIdx + 1] = faceUVs[c][1];
    }

    // 逆时针（CCW）双三角形索引：(0, 1, 2) 与 (0, 2, 3)
    const iIdx = f * 6;
    indices[iIdx + 0] = baseVertex + 0;
    indices[iIdx + 1] = baseVertex + 1;
    indices[iIdx + 2] = baseVertex + 2;
    indices[iIdx + 3] = baseVertex + 0;
    indices[iIdx + 4] = baseVertex + 2;
    indices[iIdx + 5] = baseVertex + 3;
  }

  const vertices = interleaveVertexAttributes(positions, normals, uvs);

  return {
    vertices,
    positions,
    normals,
    uvs,
    indices,
    vertexCount,
    indexCount: indices.length,
  };
}
