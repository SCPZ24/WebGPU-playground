import { mat4 } from 'wgpu-matrix';
import { OrbitCamera } from './core/camera';
import { initGPU } from './core/gpu';
import { createCube, createSphere } from './geometry/primitives';
import { ToonRenderer } from './renderer/toonRenderer';

type SceneMode = 'sphere' | 'cube' | 'both';

async function bootstrap(): Promise<void> {
  const canvas = document.querySelector<HTMLCanvasElement>('#webgpu-canvas');
  if (!canvas) {
    throw new Error('页面中未找到 #webgpu-canvas 元素。');
  }

  const gpu = await initGPU(canvas);
  const camera = new OrbitCamera(canvas, {
    distance: 4.2,
    yaw: 0.45,
    pitch: 0.28,
  });
  const renderer = new ToonRenderer(gpu);

  // 默认展示 UV Sphere（暖色亮部 + 冷紫暗部的经典日系赛璐璐配色）
  const sphereMesh = renderer.addMesh(
    createSphere(1.0, 40, 24),
    {
      baseColor: [0.95, 0.56, 0.46, 1.0],
      shadowColor: [0.40, 0.22, 0.36, 1.0],
    },
    true,
  );

  // 预创建 Cube（清透天蓝亮部 + 靛蓝暗部，可通过左上角按钮切换或开启双物体遮挡验证）
  const cubeMesh = renderer.addMesh(
    createCube(1.4),
    {
      baseColor: [0.46, 0.78, 0.96, 1.0],
      shadowColor: [0.18, 0.30, 0.56, 1.0],
    },
    false,
  );

  let sceneMode: SceneMode = 'sphere';

  // 绑定左上角 HUD 几何体切换控件
  const buttons = document.querySelectorAll<HTMLButtonElement>('#hud button[data-scene]');
  const applySceneMode = (mode: SceneMode): void => {
    sceneMode = mode;
    sphereMesh.visible = mode === 'sphere' || mode === 'both';
    cubeMesh.visible = mode === 'cube' || mode === 'both';

    buttons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.scene === mode);
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.scene as SceneMode | undefined;
      if (mode) {
        applySceneMode(mode);
      }
    });
  });

  // 主渲染循环：驱动几何体随时间缓慢自转，验证光照交界线与深度遮挡
  function frame(timestampMs: number): void {
    const t = timestampMs * 0.001;

    if (sceneMode === 'sphere') {
      mat4.identity(sphereMesh.modelMatrix);
      mat4.rotateY(sphereMesh.modelMatrix, t * 0.55, sphereMesh.modelMatrix);
      mat4.rotateX(sphereMesh.modelMatrix, t * 0.25, sphereMesh.modelMatrix);
    } else if (sceneMode === 'cube') {
      mat4.identity(cubeMesh.modelMatrix);
      mat4.rotateY(cubeMesh.modelMatrix, t * 0.65, cubeMesh.modelMatrix);
      mat4.rotateX(cubeMesh.modelMatrix, t * 0.38, cubeMesh.modelMatrix);
    } else {
      // 双物体模式：中心球体自转 + 卫星立方体绕轨道公转并自转，直观验证 depth24plus 前后遮挡
      mat4.identity(sphereMesh.modelMatrix);
      mat4.rotateY(sphereMesh.modelMatrix, t * 0.5, sphereMesh.modelMatrix);

      const orbitRadius = 1.9;
      const orbitAngle = t * 0.85;
      mat4.identity(cubeMesh.modelMatrix);
      mat4.translate(
        cubeMesh.modelMatrix,
        [Math.cos(orbitAngle) * orbitRadius, Math.sin(t * 1.4) * 0.35, Math.sin(orbitAngle) * orbitRadius],
        cubeMesh.modelMatrix,
      );
      mat4.rotateY(cubeMesh.modelMatrix, t * 1.1, cubeMesh.modelMatrix);
      mat4.rotateX(cubeMesh.modelMatrix, t * 0.7, cubeMesh.modelMatrix);
      mat4.uniformScale(cubeMesh.modelMatrix, 0.42, cubeMesh.modelMatrix);
    }

    renderer.render(camera);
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
