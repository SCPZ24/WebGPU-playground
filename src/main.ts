import { mat4 } from 'wgpu-matrix';
import { OrbitCamera } from './core/camera';
import { initGPU } from './core/gpu';
import { createCube, createSphere } from './geometry/primitives';
import {
  computePositionsAABB,
  parseGlb,
  type ParsedGlbScene,
} from './loaders/glbParser';
import { ToonRenderer } from './renderer/toonRenderer';
import { createSceneNode } from './scene/sceneGraph';

/**
 * 程序化生成高对比度棋盘格 ImageBitmap（512x512），
 * 用于离线验证纹理 UV 采样方向、Mipmap 抗远景闪烁与卡通光照叠加。
 */
async function createCheckerboardBitmap(size = 512, tiles = 16): Promise<ImageBitmap> {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('无法创建 2D Canvas 上下文生成棋盘格贴图。');
  }

  const tileSize = size / tiles;
  for (let y = 0; y < tiles; y++) {
    for (let x = 0; x < tiles; x++) {
      const isEven = (x + y) % 2 === 0;
      if (isEven) {
        ctx.fillStyle = '#f8fafc';
      } else {
        // 用柔和双色区分上下/左右象限，便于直观检查 UV 方向是否正确
        ctx.fillStyle = y < tiles / 2 ? '#ef7d64' : '#3b5284';
      }
      ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);
    }
  }

  // 在格子边缘绘制细微网格线，拉远时更容易观察 Mipmap 开启前后的摩尔纹差异
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= tiles; i++) {
    const pos = i * tileSize;
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(size, pos);
    ctx.stroke();
  }

  return createImageBitmap(canvas);
}

/**
 * 构造离线内置测试场景（ParsedGlbScene）：
 * - Node 0（ParentSphere）：中心大球，绑定程序化棋盘格贴图（验证纹理采样 + Mipmap）
 * - Node 1（ChildOrbitCube）：作为 Node 0 的子节点，无贴图材质（验证 1x1 纯白回退纹理 + 父子矩阵级联）
 */
async function createBuiltinTestScene(): Promise<ParsedGlbScene> {
  const checkerBitmap = await createCheckerboardBitmap(512, 16);

  const sphereGeo = createSphere(0.95, 48, 28);
  const sphereAABB = computePositionsAABB(sphereGeo.positions);

  const cubeGeo = createCube(0.62);
  const cubeAABB = computePositionsAABB(cubeGeo.positions);

  const childLocalMatrix = new Float32Array(16);
  mat4.translation([1.85, 0.25, 0], childLocalMatrix);

  const rootTransform = new Float32Array(16);
  mat4.identity(rootTransform);

  return {
    name: '内置测试场景（棋盘格父球 + 绕行子方块）',
    images: [checkerBitmap],
    materials: [
      {
        name: 'CheckerboardMaterial',
        baseColorFactor: [1.0, 1.0, 1.0, 1.0],
        baseColorTextureIndex: 0,
      },
      {
        name: 'UntexturedSkyBlueMaterial',
        baseColorFactor: [0.46, 0.78, 0.96, 1.0],
        baseColorTextureIndex: undefined, // 无贴图：用于验证 1x1 白色回退纹理
      },
    ],
    meshes: [
      {
        name: 'ParentSphereMesh',
        primitives: [
          {
            vertices: sphereGeo.vertices,
            indices: sphereGeo.indices,
            vertexCount: sphereGeo.vertexCount,
            indexCount: sphereGeo.indexCount,
            materialIndex: 0,
            aabbMin: sphereAABB.min,
            aabbMax: sphereAABB.max,
          },
        ],
      },
      {
        name: 'ChildCubeMesh',
        primitives: [
          {
            vertices: cubeGeo.vertices,
            indices: cubeGeo.indices,
            vertexCount: cubeGeo.vertexCount,
            indexCount: cubeGeo.indexCount,
            materialIndex: 1,
            aabbMin: cubeAABB.min,
            aabbMax: cubeAABB.max,
          },
        ],
      },
    ],
    nodes: [
      createSceneNode('ParentSphere', {
        children: [1],
        meshIndex: 0,
      }),
      createSceneNode('ChildOrbitCube', {
        localMatrix: childLocalMatrix,
        meshIndex: 1,
      }),
    ],
    rootNodeIndices: [0],
    rootTransform,
  };
}

async function bootstrap(): Promise<void> {
  const canvas = document.querySelector<HTMLCanvasElement>('#webgpu-canvas');
  const statusEl = document.querySelector<HTMLDivElement>('#hud-status');
  const pickBtn = document.querySelector<HTMLButtonElement>('#btn-pick-glb');
  const builtinBtn = document.querySelector<HTMLButtonElement>('#btn-builtin-scene');
  const fileInput = document.querySelector<HTMLInputElement>('#glb-file-input');
  const dropOverlay = document.querySelector<HTMLDivElement>('#drop-overlay');

  if (!canvas || !statusEl || !pickBtn || !builtinBtn || !fileInput || !dropOverlay) {
    throw new Error('页面 HUD 或 Canvas DOM 元素缺失。');
  }

  const setStatus = (text: string, level: 'info' | 'warn' | 'error' = 'info'): void => {
    statusEl.textContent = text;
    statusEl.className = level === 'info' ? 'status' : `status ${level}`;
  };

  const gpu = await initGPU(canvas);
  const camera = new OrbitCamera(canvas, {
    distance: 4.5,
    yaw: 0.45,
    pitch: 0.3,
  });
  const renderer = new ToonRenderer(gpu);

  let isBuiltinScene = false;
  let renderErrorLogged = false;

  const activateScene = (scene: ParsedGlbScene, builtin: boolean): void => {
    isBuiltinScene = builtin;
    renderErrorLogged = false;
    try {
      renderer.loadScene(scene);
      const texCount = scene.images.filter(Boolean).length;
      setStatus(
        `已加载：${scene.name}（${scene.nodes.length} 节点 / ${scene.meshes.length} 网格 / ${texCount} 贴图）`,
        'info',
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      const isTodo = msg.includes('TODO');
      setStatus(msg, isTodo ? 'warn' : 'error');
      console.warn(msg);
    }
  };

  const loadBuiltin = async (): Promise<void> => {
    setStatus('正在生成内置测试场景...', 'info');
    const scene = await createBuiltinTestScene();
    activateScene(scene, true);
  };

  const loadGlbFile = async (file: File): Promise<void> => {
    if (!file.name.toLowerCase().endsWith('.glb')) {
      setStatus('请选择后缀为 .glb 的 glTF 2.0 二进制模型文件。', 'warn');
      return;
    }
    try {
      setStatus(`正在解析 ${file.name}...`, 'info');
      const buffer = await file.arrayBuffer();
      const scene = await parseGlb(buffer, file.name);
      activateScene(scene, false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setStatus(`加载 .glb 失败：${msg}`, 'error');
      console.error(err);
    }
  };

  // HUD 按钮事件
  pickBtn.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) {
      void loadGlbFile(file);
      fileInput.value = '';
    }
  });
  builtinBtn.addEventListener('click', () => {
    void loadBuiltin();
  });

  // 全屏拖拽加载 .glb 文件
  let dragCounter = 0;
  window.addEventListener('dragenter', (event) => {
    event.preventDefault();
    dragCounter++;
    dropOverlay.classList.add('visible');
  });
  window.addEventListener('dragover', (event) => {
    event.preventDefault();
  });
  window.addEventListener('dragleave', (event) => {
    event.preventDefault();
    dragCounter = Math.max(0, dragCounter - 1);
    if (dragCounter === 0) {
      dropOverlay.classList.remove('visible');
    }
  });
  window.addEventListener('drop', (event) => {
    event.preventDefault();
    dragCounter = 0;
    dropOverlay.classList.remove('visible');
    const file = event.dataTransfer?.files?.[0];
    if (file) {
      void loadGlbFile(file);
    }
  });

  // 启动时默认加载离线内置测试场景
  await loadBuiltin();

  // 主渲染循环
  function frame(timestampMs: number): void {
    const t = timestampMs * 0.001;
    const scene = renderer.getCurrentScene();

    // 仅在内置测试场景下驱动父子节点动画，直观验证 updateWorldMatrices 级联变换
    if (isBuiltinScene && scene && scene.nodes.length >= 2) {
      const parentSphere = scene.nodes[0];
      const childCube = scene.nodes[1];

      // 父节点绕 Y 轴缓慢自转
      mat4.rotationY(t * 0.55, parentSphere.localMatrix);

      // 子节点仅在父节点局部坐标 (1.85, sin, 0) 处自转，公转运动完全由父节点 worldMatrix 级联带动！
      mat4.identity(childCube.localMatrix);
      mat4.translate(childCube.localMatrix, [1.85, Math.sin(t * 1.6) * 0.3, 0], childCube.localMatrix);
      mat4.rotateY(childCube.localMatrix, t * 1.2, childCube.localMatrix);
      mat4.rotateX(childCube.localMatrix, t * 0.8, childCube.localMatrix);
    }

    try {
      renderer.render(camera);
    } catch (err: unknown) {
      if (!renderErrorLogged) {
        renderErrorLogged = true;
        const msg = err instanceof Error ? err.message : String(err);
        setStatus(msg, msg.includes('TODO') ? 'warn' : 'error');
        console.warn(msg);
      }
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

bootstrap().catch((err: unknown) => {
  console.error(err);
  const msg = err instanceof Error ? err.message : String(err);
  const banner = document.createElement('div');
  banner.style.cssText =
    'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;color:#f87171;background:#141620;font-size:15px;text-align:center;z-index:100;';
  banner.textContent = `WebGPU 初始化失败：${msg}`;
  document.body.appendChild(banner);
});
