import { mat4 } from 'wgpu-matrix';
import type { OrbitCamera } from '../core/camera';
import { DEPTH_FORMAT, type GPUCore } from '../core/gpu';
import { VERTEX_STRIDE, type GeometryData } from '../geometry/primitives';
import toonShaderCode from '../shaders/toon.wgsl?raw';

/**
 * WGSL ToonUniforms 内存布局常量（严格遵守 16 字节对齐，总计 192 Bytes / 48 floats）：
 * - [0..64)    mvpMatrix:   mat4x4f (64B, float offset = 0)
 * - [64..128)  modelMatrix: mat4x4f (64B, float offset = 16)
 * - [128..144) lightDir:    vec3f + 4B padding (16B, float offset = 32)
 * - [144..160) cameraPos:   vec3f + 4B padding (16B, float offset = 36)
 * - [160..176) baseColor:   vec4f (16B, float offset = 40)
 * - [176..192) shadowColor: vec4f (16B, float offset = 44)
 */
const UNIFORM_BUFFER_SIZE = 192;
const UNIFORM_FLOAT_COUNT = UNIFORM_BUFFER_SIZE / Float32Array.BYTES_PER_ELEMENT;

const OFFSET_MVP_MATRIX = 0;    // Byte 0   (64B)
const OFFSET_MODEL_MATRIX = 16; // Byte 64  (64B)
const OFFSET_LIGHT_DIR = 32;    // Byte 128 (12B vec3f + 4B pad = 16B)
const OFFSET_CAMERA_POS = 36;   // Byte 144 (12B vec3f + 4B pad = 16B)
const OFFSET_BASE_COLOR = 40;   // Byte 160 (16B vec4f)
const OFFSET_SHADOW_COLOR = 44; // Byte 176 (16B vec4f)

export interface ToonMaterialColors {
  baseColor: [number, number, number, number];
  shadowColor: [number, number, number, number];
}

export interface RenderableMesh {
  readonly vertexBuffer: GPUBuffer;
  readonly indexBuffer: GPUBuffer;
  readonly indexCount: number;
  readonly uniformBuffer: GPUBuffer;
  readonly uniformData: Float32Array<ArrayBuffer>;
  readonly bindGroup: GPUBindGroup;
  readonly modelMatrix: Float32Array<ArrayBuffer>;
  baseColor: [number, number, number, number];
  shadowColor: [number, number, number, number];
  visible: boolean;
}

/**
 * 阶段一：3D 三渲二（Cel-Shading）核心渲染器
 * 管理渲染管线、交错顶点缓冲、Uint32 索引缓冲与每物体独立 Uniform 绑定组
 */
export class ToonRenderer {
  private readonly gpu: GPUCore;
  private readonly pipeline: GPURenderPipeline;
  private readonly bindGroupLayout: GPUBindGroupLayout;
  private readonly meshes: RenderableMesh[] = [];

  // 全局平行光传播方向（由右前上方照向原点）
  private lightDir: [number, number, number] = [-0.55, -0.75, -0.6];

  constructor(gpu: GPUCore) {
    this.gpu = gpu;
    const { device, format } = gpu;

    const shaderModule = device.createShaderModule({
      label: 'Toon Cel-Shading Shader Module',
      code: toonShaderCode,
    });

    // 显式定义 @group(0) 布局，方便后续阶段二扩展贴图 Sampler/Texture 绑定槽位
    this.bindGroupLayout = device.createBindGroupLayout({
      label: 'Toon Uniform BindGroupLayout (@group(0))',
      entries: [
        {
          binding: 0, // 对应 WGSL: @group(0) @binding(0) var<uniform> uniforms: ToonUniforms
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: { type: 'uniform' },
        },
      ],
    });

    const pipelineLayout = device.createPipelineLayout({
      label: 'Toon RenderPipelineLayout',
      bindGroupLayouts: [this.bindGroupLayout],
    });

    this.pipeline = device.createRenderPipeline({
      label: 'Toon Cel-Shading RenderPipeline',
      layout: pipelineLayout,
      vertex: {
        module: shaderModule,
        entryPoint: 'vs_main',
        buffers: [
          {
            // 交错顶点布局：position(12B) + normal(12B) + uv(8B) = 32 Bytes
            arrayStride: VERTEX_STRIDE,
            stepMode: 'vertex',
            attributes: [
              {
                shaderLocation: 0, // position: vec3f
                offset: 0,
                format: 'float32x3',
              },
              {
                shaderLocation: 1, // normal: vec3f
                offset: 3 * 4,
                format: 'float32x3',
              },
              {
                shaderLocation: 2, // uv: vec2f
                offset: 6 * 4,
                format: 'float32x2',
              },
            ],
          },
        ],
      },
      fragment: {
        module: shaderModule,
        entryPoint: 'fs_main',
        targets: [{ format }],
      },
      primitive: {
        topology: 'triangle-list',
        frontFace: 'ccw',
        cullMode: 'back', // 开启背面剔除（配合几何体严格 CCW 绕序）
      },
      depthStencil: {
        format: DEPTH_FORMAT,
        depthWriteEnabled: true,
        depthCompare: 'less', // 标准 [0, 1] 深度缓冲近小远大比较
      },
    });
  }

  /**
   * 根据几何体数据与卡通配色创建可渲染网格对象（含独立 VBO / IBO / UBO / BindGroup）
   */
  addMesh(geometry: GeometryData, colors: ToonMaterialColors, visible = true): RenderableMesh {
    const { device } = this.gpu;

    const vertexBuffer = device.createBuffer({
      label: 'Mesh Interleaved VertexBuffer',
      size: geometry.vertices.byteLength,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
    });
    device.queue.writeBuffer(vertexBuffer, 0, geometry.vertices);

    const indexBuffer = device.createBuffer({
      label: 'Mesh Uint32 IndexBuffer',
      size: geometry.indices.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST,
    });
    device.queue.writeBuffer(indexBuffer, 0, geometry.indices);

    const uniformBuffer = device.createBuffer({
      label: 'Mesh ToonUniforms Buffer (192B)',
      size: UNIFORM_BUFFER_SIZE,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
    });

    // 绑定 @group(0) @binding(0) 到当前网格专属的 UniformBuffer
    const bindGroup = device.createBindGroup({
      label: 'Mesh ToonUniforms BindGroup',
      layout: this.bindGroupLayout,
      entries: [
        {
          binding: 0,
          resource: { buffer: uniformBuffer },
        },
      ],
    });

    const modelMatrix = new Float32Array(16);
    mat4.identity(modelMatrix);

    const mesh: RenderableMesh = {
      vertexBuffer,
      indexBuffer,
      indexCount: geometry.indexCount,
      uniformBuffer,
      uniformData: new Float32Array(UNIFORM_FLOAT_COUNT),
      bindGroup,
      modelMatrix,
      baseColor: [...colors.baseColor],
      shadowColor: [...colors.shadowColor],
      visible,
    };

    this.meshes.push(mesh);
    return mesh;
  }

  setLightDirection(x: number, y: number, z: number): void {
    this.lightDir = [x, y, z];
  }

  /**
   * 执行单帧渲染：更新可见物体的 Uniform 数据并提交索引绘制指令
   */
  render(camera: OrbitCamera): void {
    const { device, context } = this.gpu;
    const vpMatrix = camera.getViewProjectionMatrix(this.gpu.getAspect());
    const cameraPos = camera.getPosition();

    // 1. 更新所有可见网格的 Uniform 缓冲
    for (const mesh of this.meshes) {
      if (!mesh.visible) {
        continue;
      }

      const data = mesh.uniformData;
      // [0..64B] mvpMatrix = vpMatrix * modelMatrix
      mat4.multiply(vpMatrix, mesh.modelMatrix, data.subarray(OFFSET_MVP_MATRIX, OFFSET_MVP_MATRIX + 16));
      // [64..128B] modelMatrix
      data.set(mesh.modelMatrix, OFFSET_MODEL_MATRIX);
      // [128..144B] lightDir (vec3f + 4B pad)
      data[OFFSET_LIGHT_DIR + 0] = this.lightDir[0];
      data[OFFSET_LIGHT_DIR + 1] = this.lightDir[1];
      data[OFFSET_LIGHT_DIR + 2] = this.lightDir[2];
      data[OFFSET_LIGHT_DIR + 3] = 0.0;
      // [144..160B] cameraPos (vec3f + 4B pad)
      data[OFFSET_CAMERA_POS + 0] = cameraPos[0];
      data[OFFSET_CAMERA_POS + 1] = cameraPos[1];
      data[OFFSET_CAMERA_POS + 2] = cameraPos[2];
      data[OFFSET_CAMERA_POS + 3] = 0.0;
      // [160..176B] baseColor (vec4f)
      data.set(mesh.baseColor, OFFSET_BASE_COLOR);
      // [176..192B] shadowColor (vec4f)
      data.set(mesh.shadowColor, OFFSET_SHADOW_COLOR);

      device.queue.writeBuffer(mesh.uniformBuffer, 0, data);
    }

    // 2. 录制渲染通道指令
    const encoder = device.createCommandEncoder({
      label: 'Toon Frame CommandEncoder',
    });

    const pass = encoder.beginRenderPass({
      label: 'Toon Main RenderPass',
      colorAttachments: [
        {
          view: context.getCurrentTexture().createView(),
          clearValue: { r: 0.11, g: 0.12, b: 0.16, a: 1.0 },
          loadOp: 'clear',
          storeOp: 'store',
        },
      ],
      depthStencilAttachment: {
        view: this.gpu.getDepthTextureView(),
        depthClearValue: 1.0,
        depthLoadOp: 'clear',
        depthStoreOp: 'store',
      },
    });

    pass.setPipeline(this.pipeline);

    for (const mesh of this.meshes) {
      if (!mesh.visible) {
        continue;
      }
      pass.setBindGroup(0, mesh.bindGroup);
      pass.setVertexBuffer(0, mesh.vertexBuffer);
      pass.setIndexBuffer(mesh.indexBuffer, 'uint32');
      pass.drawIndexed(mesh.indexCount);
    }

    pass.end();
    device.queue.submit([encoder.finish()]);
  }

  destroy(): void {
    for (const mesh of this.meshes) {
      mesh.vertexBuffer.destroy();
      mesh.indexBuffer.destroy();
      mesh.uniformBuffer.destroy();
    }
    this.meshes.length = 0;
  }
}
