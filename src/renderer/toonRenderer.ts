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
 * 阶段一实战练习：3D 三渲二（Cel-Shading）核心渲染器
 * 请按文件中的 TODO [1] ~ TODO [6] 顺序依次填空完成 WebGPU 渲染管线闭环
 */
export class ToonRenderer {
  private readonly gpu: GPUCore;
  private readonly pipeline!: GPURenderPipeline;
  private readonly bindGroupLayout!: GPUBindGroupLayout;
  private readonly meshes: RenderableMesh[] = [];

  // 全局平行光传播方向（由右前上方照向原点）
  private lightDir: [number, number, number] = [-0.55, -0.75, -0.6];

  constructor(gpu: GPUCore) {
    this.gpu = gpu;
    const { device, format } = gpu;

    
    // 1. 调用 device.createShaderModule({ code: toonShaderCode }) 编译 WGSL 着色器
    const shader_module = device.createShaderModule({
      label: 'toon shader code',
      code: toonShaderCode,
    });

    // 2. 调用 device.createBindGroupLayout 创建 @group(0) 布局并赋值给 this.bindGroupLayout：
    //    - binding: 0
    //    - visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT
    //    - buffer: { type: 'uniform' }
    this.bindGroupLayout = device.createBindGroupLayout({
      label: 'bind group layout',
      entries: [
        {
          binding: 0,
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: {
            type: 'uniform'
          }
        },
      ],
    });

    // 3. 调用 device.createPipelineLayout({ bindGroupLayouts: [this.bindGroupLayout] })（或直接在管线中使用 layout: 'auto'）
    const pipelineLayout = device.createPipelineLayout({
      label: 'pipeline layout',
      bindGroupLayouts: [this.bindGroupLayout],
    });

    
    // 1. vertex 配置：
    //    - module: 上一步创建的 shaderModule, entryPoint: 'vs_main'
    //    - buffers: 配置单条交错顶点缓冲（arrayStride: VERTEX_STRIDE，即 32 Bytes）：
    //      * shaderLocation: 0 -> offset: 0,     format: 'float32x3' (position)
    //      * shaderLocation: 1 -> offset: 3 * 4, format: 'float32x3' (normal)
    //      * shaderLocation: 2 -> offset: 6 * 4, format: 'float32x2' (uv)
    // 2. fragment 配置：
    //    - module: shaderModule, entryPoint: 'fs_main', targets: [{ format }]
    // 3. primitive 配置：
    //    - topology: 'triangle-list', frontFace: 'ccw', cullMode: 'back'（开启背面剔除）
    // 4. depthStencil 配置：
    //    - format: DEPTH_FORMAT ('depth24plus'), depthWriteEnabled: true, depthCompare: 'less'

    this.pipeline = device.createRenderPipeline({
      label: 'toon pipeline',
      layout: pipelineLayout,

      vertex:{
        module: shader_module,
        entryPoint: 'vs_main',
        buffers: [
          {
            arrayStride: VERTEX_STRIDE,
            attributes: [
              {
                shaderLocation: 0,
                offset: 0,
                format: 'float32x3',
              },
              {
                shaderLocation: 1,
                offset: 3 * 4,
                format: 'float32x3',
              },
              {
                shaderLocation: 2,
                offset: 6 * 4,
                format: 'float32x2',
              },
            ],
          },
        ],
      },

      fragment:{
        module: shader_module,
        entryPoint: 'fs_main',
        targets: [{ format }],
      },

      primitive:{
        topology: 'triangle-list',
        frontFace: 'ccw',
        cullMode: 'back'
      },

      depthStencil:{
        format: DEPTH_FORMAT,
        depthWriteEnabled: true,
        depthCompare: 'less',
      },
    });
  }

  /**
   * 根据几何体数据与卡通配色创建可渲染网格对象（含独立 VBO / IBO / UBO / BindGroup）
   */
  addMesh(geometry: GeometryData, colors: ToonMaterialColors, visible = true): RenderableMesh {
    const { device } = this.gpu;

    
    // 1. vertexBuffer：
    //    - size: geometry.vertices.byteLength
    //    - usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    //    - 调用 device.queue.writeBuffer(vertexBuffer, 0, geometry.vertices) 写入交错顶点数据
    const vertexBuffer = device.createBuffer({
      label: 'vertex buffer',
      size: geometry.vertices.byteLength,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
    });
    device.queue.writeBuffer(vertexBuffer, 0, geometry.vertices);

    // 2. indexBuffer：
    //    - size: geometry.indices.byteLength
    //    - usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    //    - 调用 device.queue.writeBuffer(indexBuffer, 0, geometry.indices) 写入 Uint32 索引数据
    const indexBuffer = device.createBuffer({
      label: 'index buffer',
      size: geometry.indices.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    });
    device.queue.writeBuffer(indexBuffer, 0, geometry.indices);

    // 3. uniformBuffer：
    //    - size: UNIFORM_BUFFER_SIZE (192 Bytes)
    //    - usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    const uniformBuffer = device.createBuffer({
      label: 'uniform buffer',
      size: UNIFORM_BUFFER_SIZE,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
    });

    // TODO [4] 创建 GPUBindGroup 将 uniformBuffer 绑定到 @group(0) @binding(0)：
    // - layout: this.bindGroupLayout（若管线使用 layout: 'auto'，可用 this.pipeline.getBindGroupLayout(0)）
    // - entries: [{ binding: 0, resource: { buffer: uniformBuffer } }]
    const bindGroup = device.createBindGroup({
      label: 'bind group',
      layout: this.bindGroupLayout,
      entries: [
        {
          binding: 0,
          resource: { buffer: uniformBuffer },
        },
      ],
    })

    // TODO 完成 [3] 和 [4] 后，组装 RenderableMesh 对象推入 this.meshes 并返回，最后删掉下方的 throw：
    // const modelMatrix = new Float32Array(16);
    // mat4.identity(modelMatrix);
    // const mesh: RenderableMesh = {
    //   vertexBuffer,
    //   indexBuffer,
    //   indexCount: geometry.indexCount,
    //   uniformBuffer,
    //   uniformData: new Float32Array(UNIFORM_FLOAT_COUNT),
    //   bindGroup,
    //   modelMatrix,
    //   baseColor: [...colors.baseColor],
    //   shadowColor: [...colors.shadowColor],
    //   visible,
    // };
    // this.meshes.push(mesh);
    // return mesh;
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

    // [5] 遍历所有可见网格（mesh.visible === true），按 16 字节对齐偏移打包 Uniform 并写入 GPU：
    // - 计算 MVP 矩阵：mat4.multiply(vpMatrix, mesh.modelMatrix, mesh.uniformData.subarray(OFFSET_MVP_MATRIX, 16))
    // - 写入 modelMatrix 到 OFFSET_MODEL_MATRIX (float 16..32)
    // - 写入 this.lightDir 到 OFFSET_LIGHT_DIR (float 32..35，第 35 位填 0 作为 padding)
    // - 写入 cameraPos 到 OFFSET_CAMERA_POS (float 36..39，第 39 位填 0 作为 padding)
    // - 写入 mesh.baseColor 到 OFFSET_BASE_COLOR (float 40..44)
    // - 写入 mesh.shadowColor 到 OFFSET_SHADOW_COLOR (float 44..48)
    // - 调用 device.queue.writeBuffer(mesh.uniformBuffer, 0, mesh.uniformData)
    for(const mesh of this.meshes){
      if(!mesh.visible){
        continue;
      }

      mat4.multiply(vpMatrix, mesh.modelMatrix, mesh.uniformData.subarray(OFFSET_MVP_MATRIX, 16));
      
      mesh.uniformData.set(mesh.modelMatrix, OFFSET_MODEL_MATRIX); // [16..32)
      mesh.uniformData.set(this.lightDir, OFFSET_LIGHT_DIR);       // [32..35)
      mesh.uniformData[OFFSET_LIGHT_DIR + 3] = 0;                  // [35] 4B padding
      mesh.uniformData.set(cameraPos, OFFSET_CAMERA_POS);          // [36..39)
      mesh.uniformData[OFFSET_CAMERA_POS + 3] = 0;                 // [39] 4B padding
      mesh.uniformData.set(mesh.baseColor, OFFSET_BASE_COLOR);     // [40..44)
      mesh.uniformData.set(mesh.shadowColor, OFFSET_SHADOW_COLOR); // [44..48)

      device.queue.writeBuffer(mesh.uniformBuffer, 0, mesh.uniformData);
    }


    // [6] 创建 CommandEncoder、开启 RenderPass 并提交索引绘制指令：
    // 1. const encoder = device.createCommandEncoder()
    // 2. const pass = encoder.beginRenderPass({
    //      colorAttachments: [{
    //        view: context.getCurrentTexture().createView(),
    //        clearValue: { r: 0.11, g: 0.12, b: 0.16, a: 1.0 },
    //        loadOp: 'clear',
    //        storeOp: 'store',
    //      }],
    //      depthStencilAttachment: {
    //        view: this.gpu.getDepthTextureView(),
    //        depthClearValue: 1.0,
    //        depthLoadOp: 'clear',
    //        depthStoreOp: 'store',
    //      },
    //    })
    // 3. pass.setPipeline(this.pipeline)
    // 4. 遍历可见 mesh 依次绑定并绘制：
    //    - pass.setBindGroup(0, mesh.bindGroup)
    //    - pass.setVertexBuffer(0, mesh.vertexBuffer)
    //    - pass.setIndexBuffer(mesh.indexBuffer, 'uint32')
    //    - pass.drawIndexed(mesh.indexCount)
    // 5. pass.end() 并调用 device.queue.submit([encoder.finish()])
    const encoder = device.createCommandEncoder();
    const pass = encoder.beginRenderPass({
      colorAttachments: [{
        view: context.getCurrentTexture().createView(),
        clearValue: { r: 0.11, g: 0.12, b: 0.16, a: 1.0 },
        loadOp: 'clear',
        storeOp: 'store',
      }],
      depthStencilAttachment: {
        view: this.gpu.getDepthTextureView(),
        depthClearValue: 1.0,
        depthLoadOp: 'clear',
        depthStoreOp: 'store',
      },
    });
    pass.setPipeline(this.pipeline);

    for(const mesh of this.meshes){
      if(!mesh.visible){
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
      mesh.vertexBuffer?.destroy();
      mesh.indexBuffer?.destroy();
      mesh.uniformBuffer?.destroy();
    }
    this.meshes.length = 0;
  }
}
