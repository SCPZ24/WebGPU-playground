export const DEPTH_FORMAT: GPUTextureFormat = 'depth24plus';

/**
 * 核心 WebGPU 上下文管理器
 * 负责 Adapter/Device/CanvasContext 初始化、ResizeObserver 自适应 DPR 缩放，
 * 以及随画布尺寸变化自动销毁并重建 depth24plus 深度纹理。
 */
export class GPUCore {
  readonly canvas: HTMLCanvasElement;
  readonly adapter: GPUAdapter;
  readonly device: GPUDevice;
  readonly context: GPUCanvasContext;
  readonly format: GPUTextureFormat;
  readonly depthFormat: GPUTextureFormat = DEPTH_FORMAT;

  private depthTexture!: GPUTexture;
  private depthTextureView!: GPUTextureView;
  private resizeObserver: ResizeObserver;

  constructor(
    canvas: HTMLCanvasElement,
    adapter: GPUAdapter,
    device: GPUDevice,
    context: GPUCanvasContext,
    format: GPUTextureFormat,
  ) {
    this.canvas = canvas;
    this.adapter = adapter;
    this.device = device;
    this.context = context;
    this.format = format;

    // 首次同步初始化画布物理像素尺寸与深度缓冲，确保第 0 帧即可安全渲染
    this.updateCanvasAndDepthSize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || window.innerHeight);

    this.resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const box = entry.contentBoxSize?.[0];
        const cssWidth = box ? box.inlineSize : this.canvas.clientWidth;
        const cssHeight = box ? box.blockSize : this.canvas.clientHeight;
        this.updateCanvasAndDepthSize(cssWidth, cssHeight);
      }
    });
    this.resizeObserver.observe(this.canvas);
  }

  /**
   * 根据 CSS 尺寸与 devicePixelRatio 计算物理分辨率，并在尺寸变化时重建深度纹理
   */
  private updateCanvasAndDepthSize(cssWidth: number, cssHeight: number): void {
    const dpr = window.devicePixelRatio || 1;
    const maxDim = this.device.limits.maxTextureDimension2D;

    const width = Math.max(1, Math.min(Math.round(cssWidth * dpr), maxDim));
    const height = Math.max(1, Math.min(Math.round(cssHeight * dpr), maxDim));

    if (this.depthTexture && this.canvas.width === width && this.canvas.height === height) {
      return;
    }

    this.canvas.width = width;
    this.canvas.height = height;

    // 销毁旧的深度纹理，防止窗口缩放产生显存泄漏
    if (this.depthTexture) {
      this.depthTexture.destroy();
    }

    this.depthTexture = this.device.createTexture({
      label: 'Main Depth Texture (depth24plus)',
      size: [width, height],
      format: this.depthFormat,
      usage: GPUTextureUsage.RENDER_ATTACHMENT,
    });
    this.depthTextureView = this.depthTexture.createView({
      label: 'Main Depth Texture View',
    });
  }

  getDepthTexture(): GPUTexture {
    return this.depthTexture;
  }

  getDepthTextureView(): GPUTextureView {
    return this.depthTextureView;
  }

  getAspect(): number {
    return this.canvas.width / Math.max(1, this.canvas.height);
  }

  destroy(): void {
    this.resizeObserver.disconnect();
    this.depthTexture?.destroy();
  }
}

/**
 * 异步初始化 WebGPU 核心环境
 */
export async function initGPU(canvas: HTMLCanvasElement): Promise<GPUCore> {
  if (!navigator.gpu) {
    throw new Error('当前浏览器不支持 WebGPU，请使用最新版 Chrome / Edge 或开启 WebGPU 的 Safari。');
  }

  const adapter = await navigator.gpu.requestAdapter({
    powerPreference: 'high-performance',
  });
  if (!adapter) {
    throw new Error('无法请求 GPUAdapter，请检查硬件加速与驱动支持。');
  }

  const device = await adapter.requestDevice();
  device.lost.then((info) => {
    console.error(`WebGPU Device lost: ${info.message}`);
  });

  const context = canvas.getContext('webgpu');
  if (!context) {
    throw new Error('无法从 <canvas> 获取 webgpu 上下文。');
  }

  const format = navigator.gpu.getPreferredCanvasFormat();
  context.configure({
    device,
    format,
    alphaMode: 'opaque',
  });

  return new GPUCore(canvas, adapter, device, context, format);
}
