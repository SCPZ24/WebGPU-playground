import { mat4, vec3 } from 'wgpu-matrix';

export interface OrbitCameraOptions {
  fovY?: number;
  near?: number;
  far?: number;
  distance?: number;
  minDistance?: number;
  maxDistance?: number;
  yaw?: number;
  pitch?: number;
  target?: [number, number, number];
  rotateSpeed?: number;
  zoomSpeed?: number;
}

/**
 * 基于球坐标与 wgpu-matrix 的轨道相机（OrbitCamera）
 * - 左键拖拽绕目标点旋转（限制俯仰角避免万向节死锁）
 * - 滚轮平滑缩放视距
 * - 透视矩阵使用 wgpu-matrix 的 mat4.perspective，原生适配 WebGPU [0, 1] NDC 深度范围
 */
export class OrbitCamera {
  private readonly domElement: HTMLElement;

  private fovY: number;
  private near: number;
  private far: number;

  private distance: number;
  private minDistance: number;
  private maxDistance: number;

  private yaw: number;
  private pitch: number;
  private readonly maxPitch = Math.PI * 0.5 - 0.01;

  private rotateSpeed: number;
  private zoomSpeed: number;

  private readonly target = new Float32Array([0, 0, 0]);
  private readonly up = new Float32Array([0, 1, 0]);
  private readonly eyePosition = new Float32Array(3);
  private readonly viewMatrix = new Float32Array(16);
  private readonly projMatrix = new Float32Array(16);
  private readonly viewProjMatrix = new Float32Array(16);

  private isDragging = false;
  private activePointerId: number | null = null;
  private lastX = 0;
  private lastY = 0;

  constructor(domElement: HTMLElement, options: OrbitCameraOptions = {}) {
    this.domElement = domElement;

    this.fovY = options.fovY ?? (45 * Math.PI) / 180;
    this.near = options.near ?? 0.1;
    this.far = options.far ?? 100.0;

    this.distance = options.distance ?? 4.2;
    this.minDistance = options.minDistance ?? 1.5;
    this.maxDistance = options.maxDistance ?? 25.0;

    this.yaw = options.yaw ?? 0.45;
    this.pitch = options.pitch ?? 0.3;

    this.rotateSpeed = options.rotateSpeed ?? 0.006;
    this.zoomSpeed = options.zoomSpeed ?? 0.0012;

    if (options.target) {
      vec3.set(options.target[0], options.target[1], options.target[2], this.target);
    }

    this.updateEyePosition();
    this.bindEvents();
  }

  private bindEvents(): void {
    this.domElement.addEventListener('pointerdown', this.onPointerDown);
    this.domElement.addEventListener('pointermove', this.onPointerMove);
    this.domElement.addEventListener('pointerup', this.onPointerUp);
    this.domElement.addEventListener('pointercancel', this.onPointerUp);
    this.domElement.addEventListener('wheel', this.onWheel, { passive: false });
  }

  private onPointerDown = (event: PointerEvent): void => {
    // 仅响应鼠标左键（button === 0）
    if (event.button !== 0) {
      return;
    }
    this.isDragging = true;
    this.activePointerId = event.pointerId;
    this.lastX = event.clientX;
    this.lastY = event.clientY;
    this.domElement.setPointerCapture(event.pointerId);
  };

  private onPointerMove = (event: PointerEvent): void => {
    if (!this.isDragging || event.pointerId !== this.activePointerId) {
      return;
    }

    const dx = event.clientX - this.lastX;
    const dy = event.clientY - this.lastY;
    this.lastX = event.clientX;
    this.lastY = event.clientY;

    this.yaw -= dx * this.rotateSpeed;
    this.pitch += dy * this.rotateSpeed;

    // 限制俯仰角在 (-89.4°, +89.4°) 范围内，防止与上方向向量共线导致万向节死锁
    this.pitch = Math.max(-this.maxPitch, Math.min(this.maxPitch, this.pitch));

    this.updateEyePosition();
  };

  private onPointerUp = (event: PointerEvent): void => {
    if (event.pointerId !== this.activePointerId) {
      return;
    }
    this.isDragging = false;
    this.activePointerId = null;
    if (this.domElement.hasPointerCapture(event.pointerId)) {
      this.domElement.releasePointerCapture(event.pointerId);
    }
  };

  private onWheel = (event: WheelEvent): void => {
    event.preventDefault();
    const zoomFactor = Math.exp(event.deltaY * this.zoomSpeed);
    this.distance = Math.max(
      this.minDistance,
      Math.min(this.maxDistance, this.distance * zoomFactor),
    );
    this.updateEyePosition();
  };

  private updateEyePosition(): void {
    const cosPitch = Math.cos(this.pitch);
    const x = this.target[0] + this.distance * cosPitch * Math.sin(this.yaw);
    const y = this.target[1] + this.distance * Math.sin(this.pitch);
    const z = this.target[2] + this.distance * cosPitch * Math.cos(this.yaw);
    vec3.set(x, y, z, this.eyePosition);
  }

  /**
   * 获取当前相机的世界空间坐标
   */
  getPosition(): Float32Array<ArrayBuffer> {
    return this.eyePosition;
  }

  /**
   * 计算并返回投影视图复合矩阵 VP = Projection * View
   */
  getViewProjectionMatrix(aspect: number): Float32Array<ArrayBuffer> {
    mat4.lookAt(this.eyePosition, this.target, this.up, this.viewMatrix);
    mat4.perspective(this.fovY, aspect, this.near, this.far, this.projMatrix);
    mat4.multiply(this.projMatrix, this.viewMatrix, this.viewProjMatrix);
    return this.viewProjMatrix;
  }

  destroy(): void {
    this.domElement.removeEventListener('pointerdown', this.onPointerDown);
    this.domElement.removeEventListener('pointermove', this.onPointerMove);
    this.domElement.removeEventListener('pointerup', this.onPointerUp);
    this.domElement.removeEventListener('pointercancel', this.onPointerUp);
    this.domElement.removeEventListener('wheel', this.onWheel);
  }
}
