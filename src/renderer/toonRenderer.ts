import { mat4 } from 'wgpu-matrix';
import type { OrbitCamera } from '../core/camera';
import { DEPTH_FORMAT, type GPUCore } from '../core/gpu';
import {
  createDefaultSampler,
  createTextureFromImageBitmap,
  createWhiteFallbackTexture,
} from '../core/texture';
import { VERTEX_STRIDE } from '../geometry/primitives';
import type { ParsedGlbScene } from '../loaders/glbParser';
import { updateWorldMatrices } from '../scene/sceneGraph';
import toonShaderCode from '../shaders/toon.wgsl?raw';

/**
 * WGSL ToonUniforms 内存布局常量（严格遵守 16 字节对齐，总计 256 Bytes / 64 floats）：
 * - [0..64)    mvpMatrix:    mat4x4f (64B, float offset = 0)
 * - [64..128)  modelMatrix:  mat4x4f (64B, float offset = 16)
 * - [128..192) normalMatrix: mat4x4f (64B, float offset = 32)  <- Step 2 新增：transpose(inverse(modelMatrix))
 * - [192..208) lightDir:     vec3f + 4B padding (16B, float offset = 48)
 * - [208..224) cameraPos:    vec3f + 4B padding (16B, float offset = 52)
 * - [224..240) baseColor:    vec4f (16B, float offset = 56)    <- 材质 baseColorFactor
 * - [240..256) shadowColor:  vec4f (16B, float offset = 60)    <- 暗部阴影色系数
 */
const UNIFORM_BUFFER_SIZE = 256;
const UNIFORM_FLOAT_COUNT = UNIFORM_BUFFER_SIZE / Float32Array.BYTES_PER_ELEMENT;

const OFFSET_MVP_MATRIX = 0;     // Byte 0   (64B)
const OFFSET_MODEL_MATRIX = 16;  // Byte 64  (64B)
const OFFSET_NORMAL_MATRIX = 32; // Byte 128 (64B)
const OFFSET_LIGHT_DIR = 48;     // Byte 192 (12B vec3f + 4B pad = 16B)
const OFFSET_CAMERA_POS = 52;    // Byte 208 (12B vec3f + 4B pad = 16B)
const OFFSET_BASE_COLOR = 56;    // Byte 224 (16B vec4f)
const OFFSET_SHADOW_COLOR = 60;  // Byte 240 (16B vec4f)

/** 默认冷紫色卡通阴影系数（与材质贴图/固有色相乘可保留纹理层次） */
const DEFAULT_SHADOW_TINT: [number, number, number, number] = [0.46, 0.36, 0.56, 1.0];

/** 材质对应的 GPU 资源（对应 @group(1)） */
export interface GpuMaterial {
  baseColorFactor: [number, number, number, number];
  shadowColor: [number, number, number, number];
  bindGroup: GPUBindGroup;
}

/** 单个可渲染图元实例（挂载在某个 SceneNode 上，持有独立 VBO / IBO / UBO 与材质索引） */
export interface GpuPrimitiveDraw {
  readonly nodeIndex: number;
  readonly materialIndex: number;
  readonly vertexBuffer: GPUBuffer;
  readonly indexBuffer: GPUBuffer;
  readonly indexCount: number;
  readonly uniformBuffer: GPUBuffer;
  readonly uniformData: Float32Array<ArrayBuffer>;
  readonly uniformBindGroup: GPUBindGroup;
}

/**
 * 阶段二作业 3：多节点 / 多材质三渲二渲染器
 * 保留了你 Step 1 完成的 ShaderModule、@group(0) 布局与管线骨架，
 * 请按文件中的 [作业 3-1] ~ [作业 3-3] 顺序升级为场景图 + 材质贴图管线。
 */
export class ToonRenderer {
  private readonly gpu: GPUCore;
  private readonly pipeline: GPURenderPipeline;
  private readonly uniformBindGroupLayout: GPUBindGroupLayout;
  private readonly materialBindGroupLayout!: GPUBindGroupLayout;

  private whiteFallbackTexture: GPUTexture | null = null;
  private defaultSampler: GPUSampler | null = null;

  private currentScene: ParsedGlbScene | null = null;
  private gpuTextures: GPUTexture[] = [];
  private gpuMaterials: GpuMaterial[] = [];
  private drawList: GpuPrimitiveDraw[] = [];

  // 全局平行光传播方向（由右前上方照向原点）
  private lightDir: [number, number, number] = [-0.55, -0.75, -0.6];

  constructor(gpu: GPUCore) {
    this.gpu = gpu;
    const { device, format } = gpu;

    // 保留 Step 1 的着色器模块创建
    const shader_module = device.createShaderModule({
      label: 'toon shader code',
      code: toonShaderCode,
    });

    // 保留 Step 1 的 @group(0) Uniform 布局（每物体节点独立的 256B Uniform Buffer）
    this.uniformBindGroupLayout = device.createBindGroupLayout({
      label: 'uniform bind group layout (@group(0))',
      entries: [
        {
          binding: 0,
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: {
            type: 'uniform',
          },
        },
      ],
    });

    // [作业 3-1] 扩展 @group(1) 材质绑定组布局（Sampler + Texture2D）并接入管线：
    // 1. 创建 this.materialBindGroupLayout = device.createBindGroupLayout({
    //      label: 'material bind group layout (@group(1))',
    //      entries: [
    //        { binding: 0, visibility: GPUShaderStage.FRAGMENT, sampler: { type: 'filtering' } },
    //        { binding: 1, visibility: GPUShaderStage.FRAGMENT, texture: { sampleType: 'float' } },
    //      ],
    //    });
    this.materialBindGroupLayout = device.createBindGroupLayout({
      label: 'material bind group layout (@group(1))',
      entries:[
        {
          binding: 0,
          visibility: GPUShaderStage.FRAGMENT, sampler: { type: 'filtering' },
        },
        {
          binding: 1,
          visibility: GPUShaderStage.FRAGMENT, texture: { sampleType: 'float' },
        },
      ],
    })

    // 2. 将下方 pipelineLayout 的 bindGroupLayouts 扩展为：
    //    [this.uniformBindGroupLayout, this.materialBindGroupLayout]
    //    （提示：显式声明两组 BindGroupLayout 即使在 toon.wgsl 尚未取消 @group(1) 注释前也能合法创建管线；
    //     若偏好 layout: 'auto'，则需先完成作业 4 再用 this.pipeline.getBindGroupLayout(1)）
    const pipelineLayout = device.createPipelineLayout({
      label: 'toon pipeline layout',
      bindGroupLayouts: [this.uniformBindGroupLayout, this.materialBindGroupLayout],
    });

    // 保留 Step 1 的 3D 渲染管线配置（32B 交错顶点、背面剔除、depth24plus 深度测试）
    this.pipeline = device.createRenderPipeline({
      label: 'toon pipeline',
      layout: pipelineLayout,
      vertex: {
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
      fragment: {
        module: shader_module,
        entryPoint: 'fs_main',
        targets: [{ format }],
      },
      primitive: {
        topology: 'triangle-list',
        frontFace: 'ccw',
        cullMode: 'back',
      },
      depthStencil: {
        format: DEPTH_FORMAT,
        depthWriteEnabled: true,
        depthCompare: 'less',
      },
    });
  }

  /**
   * 【作业 3-2：加载解析后的 .glb / 测试场景并构建 GPU 资源】
   *
   * 实现步骤：
   * 1. 调用 this.clearScene() 释放上一个场景占用的 GPU Buffer 与 Texture。
   * 2. 保存 this.currentScene = scene。
   * 3. 按需延迟初始化公共回退资源（仅创建一次）：
   *    - if (!this.whiteFallbackTexture) this.whiteFallbackTexture = createWhiteFallbackTexture(device);
   *    - if (!this.defaultSampler) this.defaultSampler = createDefaultSampler(device);
   * 4. 上传场景贴图：遍历 scene.images，若 bitmap 非空，调用 createTextureFromImageBitmap(device, bitmap, true)
   *    并存入数组（注意保持与 scene.images 下标一一对应，以便材质通过 baseColorTextureIndex 索引），
   *    同时将创建的 GPUTexture 推入 this.gpuTextures 方便后续 clearScene() 销毁。
   * 5. 构建材质 BindGroup（@group(1)）：
   *    - 遍历 scene.materials（若 scene.materials 为空，构造一个默认白色材质兜底），
   *      根据 material.baseColorTextureIndex 取出对应纹理，缺失时回退到 this.whiteFallbackTexture。
   *    - 调用 device.createBindGroup 创建 @group(1) 绑定组：
   *      layout: this.materialBindGroupLayout
   *      entries: [
   *        { binding: 0, resource: this.defaultSampler },
   *        { binding: 1, resource: tex.createView() },
   *      ]
   *    - 存入 this.gpuMaterials（shadowColor 可使用 DEFAULT_SHADOW_TINT）。
   * 6. 构建可渲染图元列表 this.drawList：
   *    - 遍历 scene.nodes（下标 nodeIndex），若 node.meshIndex === undefined 则跳过。
   *    - 取出 const mesh = scene.meshes[node.meshIndex]，遍历 mesh.primitives：
   *      a) 创建 vertexBuffer (VERTEX | COPY_DST) 并 writeBuffer(prim.vertices)
   *      b) 创建 indexBuffer  (INDEX  | COPY_DST) 并 writeBuffer(prim.indices)
   *      c) 创建 uniformBuffer (UNIFORM | COPY_DST, size = UNIFORM_BUFFER_SIZE = 256)
   *      d) 创建 @group(0) uniformBindGroup（绑定 uniformBuffer 到 binding: 0）
   *      e) 推入 this.drawList（materialIndex 缺省时指向 0 号默认材质）
   */
  loadScene(scene: ParsedGlbScene): void {
    const { device } = this.gpu;
    this.clearScene();
    this.currentScene = scene;

    // [作业 3-2] 在此处实现多材质贴图上传、BindGroup 构建与图元 GPU 缓冲创建
    if(!this.whiteFallbackTexture) this.whiteFallbackTexture = createWhiteFallbackTexture(device);
    if(!this.defaultSampler) this.defaultSampler = createDefaultSampler(device);

    const textures: (GPUTexture | null)[] = scene.images.map((image) => {
      if(!image) return null;
      const texture = createTextureFromImageBitmap(device, image, true);
      this.gpuTextures.push(texture);
      return texture;
    });

    // 5. 构建材质 BindGroup（@group(1)）
    const sourceMaterials = scene.materials.length > 0 ? scene.materials: [
            {
              name: 'DefaultMaterial',
              baseColorFactor: [1, 1, 1, 1] as [number, number, number, number],
            },
          ];

    for (const mat of sourceMaterials) {
      const tex = mat.baseColorTextureIndex !== undefined ?
      (textures[mat.baseColorTextureIndex] ?? this.whiteFallbackTexture): this.whiteFallbackTexture;

      const bindGroup = device.createBindGroup({
        label: `Material BindGroup (${mat.name})`,
        layout: this.materialBindGroupLayout,
        entries: [
          { binding: 0, resource: this.defaultSampler },
          { binding: 1, resource: tex.createView() },
        ],
      });

      this.gpuMaterials.push({
        baseColorFactor: mat.baseColorFactor,
        shadowColor: DEFAULT_SHADOW_TINT,
        bindGroup,
      });
    }

    // 6. 构建可渲染图元列表 this.drawList
    for (let nodeIndex = 0; nodeIndex < scene.nodes.length; nodeIndex++) {
      const node = scene.nodes[nodeIndex];
      if (node.meshIndex === undefined) {
        continue;
      }

      const mesh = scene.meshes[node.meshIndex];
      if (!mesh) {
        continue;
      }

      for (let primIndex = 0; primIndex < mesh.primitives.length; primIndex++) {
        const prim = mesh.primitives[primIndex];
        if (prim.indexCount === 0 || prim.vertices.byteLength === 0) {
          continue;
        }

        const vertexBuffer = device.createBuffer({
          label: `VBO (${node.name} / ${mesh.name}#${primIndex})`,
          size: prim.vertices.byteLength,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
        });
        device.queue.writeBuffer(vertexBuffer, 0, prim.vertices);

        const indexBuffer = device.createBuffer({
          label: `IBO (${node.name} / ${mesh.name}#${primIndex})`,
          size: prim.indices.byteLength,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST,
        });
        device.queue.writeBuffer(indexBuffer, 0, prim.indices);

        const uniformBuffer = device.createBuffer({
          label: `UBO (${node.name} / ${mesh.name}#${primIndex})`,
          size: UNIFORM_BUFFER_SIZE,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });

        const uniformBindGroup = device.createBindGroup({
          label: `Uniform BindGroup (${node.name} / ${mesh.name}#${primIndex})`,
          layout: this.uniformBindGroupLayout,
          entries: [
            {
              binding: 0,
              resource: { buffer: uniformBuffer },
            },
          ],
        });

        const materialIndex =
          prim.materialIndex !== undefined && prim.materialIndex < this.gpuMaterials.length
            ? prim.materialIndex
            : 0;

        this.drawList.push({
          nodeIndex,
          materialIndex,
          vertexBuffer,
          indexBuffer,
          indexCount: prim.indexCount,
          uniformBuffer,
          uniformData: new Float32Array(UNIFORM_FLOAT_COUNT),
          uniformBindGroup,
        });
      }
    }
  }

  getCurrentScene(): ParsedGlbScene | null {
    return this.currentScene;
  }

  setLightDirection(x: number, y: number, z: number): void {
    this.lightDir = [x, y, z];
  }

  /**
   * 【作业 3-3：场景图级联更新与多节点 / 多材质渲染】
   *
   * 实现步骤：
   * 1. 若 !this.currentScene || this.drawList.length === 0，直接 return。
   * 2. 调用作业 2：updateWorldMatrices(
   *      this.currentScene.nodes,
   *      this.currentScene.rootNodeIndices,
   *      this.currentScene.rootTransform,
   *    ) 更新全场景节点的 worldMatrix。
   * 3. 遍历 this.drawList，更新每个图元专属的 256B Uniform Buffer：
   *    - 取出 modelMatrix = this.currentScene.nodes[draw.nodeIndex].worldMatrix
   *    - 取出 material = this.gpuMaterials[draw.materialIndex]
   *    - [0..64B]    mvpMatrix    = mat4.multiply(vpMatrix, modelMatrix, draw.uniformData.subarray(OFFSET_MVP_MATRIX, 16))
   *    - [64..128B]  modelMatrix  -> draw.uniformData.set(modelMatrix, OFFSET_MODEL_MATRIX)
   *    - [128..192B] normalMatrix = mat4.transpose(mat4.inverse(modelMatrix)) -> 写入 OFFSET_NORMAL_MATRIX
   *    - [192..208B] lightDir     -> 写入 OFFSET_LIGHT_DIR（第 4 个 float 补 0）
   *    - [208..224B] cameraPos    -> 写入 OFFSET_CAMERA_POS（第 4 个 float 补 0）
   *    - [224..240B] baseColor    -> 写入 OFFSET_BASE_COLOR（material.baseColorFactor）
   *    - [240..256B] shadowColor  -> 写入 OFFSET_SHADOW_COLOR（material.shadowColor）
   *    - 调用 device.queue.writeBuffer(draw.uniformBuffer, 0, draw.uniformData)
   * 4. 创建 CommandEncoder 并开启 RenderPass（colorAttachments + depthStencilAttachment 同 Step 1）：
   *    - pass.setPipeline(this.pipeline)
   *    - 遍历 this.drawList：
   *      * pass.setBindGroup(0, draw.uniformBindGroup)
   *      * pass.setBindGroup(1, this.gpuMaterials[draw.materialIndex].bindGroup)
   *      * pass.setVertexBuffer(0, draw.vertexBuffer)
   *      * pass.setIndexBuffer(draw.indexBuffer, 'uint32')
   *      * pass.drawIndexed(draw.indexCount)
   *    - pass.end() 并提交 device.queue.submit([encoder.finish()])
   */
  render(camera: OrbitCamera): void {
    if (!this.currentScene || this.drawList.length === 0) {
      return;
    }

    const { device, context } = this.gpu;
    const vpMatrix = camera.getViewProjectionMatrix(this.gpu.getAspect());
    const cameraPos = camera.getPosition();

    // 1. 级联更新场景图中全部节点的 worldMatrix
    updateWorldMatrices(
      this.currentScene.nodes,
      this.currentScene.rootNodeIndices,
      this.currentScene.rootTransform,
    );

    // 2. 打包并上传每个图元专属的 256B Uniform Buffer
    const invModelMatrix = new Float32Array(16);
    for (const draw of this.drawList) {
      const modelMatrix = this.currentScene.nodes[draw.nodeIndex].worldMatrix;
      const material = this.gpuMaterials[draw.materialIndex];
      const u = draw.uniformData;

      // [0..64B] mvpMatrix = vpMatrix * modelMatrix
      mat4.multiply(vpMatrix, modelMatrix, u.subarray(OFFSET_MVP_MATRIX, OFFSET_MVP_MATRIX + 16));
      // [64..128B] modelMatrix
      u.set(modelMatrix, OFFSET_MODEL_MATRIX);
      // [128..192B] normalMatrix = transpose(inverse(modelMatrix))
      mat4.inverse(modelMatrix, invModelMatrix);
      mat4.transpose(invModelMatrix, u.subarray(OFFSET_NORMAL_MATRIX, OFFSET_NORMAL_MATRIX + 16));

      // [192..208B] lightDir + 4B pad
      u[OFFSET_LIGHT_DIR + 0] = this.lightDir[0];
      u[OFFSET_LIGHT_DIR + 1] = this.lightDir[1];
      u[OFFSET_LIGHT_DIR + 2] = this.lightDir[2];
      u[OFFSET_LIGHT_DIR + 3] = 0;

      // [208..224B] cameraPos + 4B pad
      u[OFFSET_CAMERA_POS + 0] = cameraPos[0];
      u[OFFSET_CAMERA_POS + 1] = cameraPos[1];
      u[OFFSET_CAMERA_POS + 2] = cameraPos[2];
      u[OFFSET_CAMERA_POS + 3] = 0;

      // [224..240B] baseColor & [240..256B] shadowColor
      u.set(material.baseColorFactor, OFFSET_BASE_COLOR);
      u.set(material.shadowColor, OFFSET_SHADOW_COLOR);

      device.queue.writeBuffer(draw.uniformBuffer, 0, u);
    }

    // 3. 录制并提交 RenderPass（双 BindGroup 索引绘制）
    const encoder = device.createCommandEncoder({
      label: 'ToonRenderer RenderPass Encoder',
    });

    const pass = encoder.beginRenderPass({
      label: 'Toon Main RenderPass',
      colorAttachments: [
        {
          view: context.getCurrentTexture().createView(),
          clearValue: { r: 0.08, g: 0.09, b: 0.13, a: 1.0 },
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
    for (const draw of this.drawList) {
      pass.setBindGroup(0, draw.uniformBindGroup);
      pass.setBindGroup(1, this.gpuMaterials[draw.materialIndex].bindGroup);
      pass.setVertexBuffer(0, draw.vertexBuffer);
      pass.setIndexBuffer(draw.indexBuffer, 'uint32');
      pass.drawIndexed(draw.indexCount);
    }
    pass.end();

    device.queue.submit([encoder.finish()]);
  }

  /**
   * 释放当前已加载场景的 GPU 缓冲与贴图资源（保留公共回退纹理与默认采样器）
   */
  clearScene(): void {
    for (const draw of this.drawList) {
      draw.vertexBuffer.destroy();
      draw.indexBuffer.destroy();
      draw.uniformBuffer.destroy();
    }
    this.drawList.length = 0;

    for (const tex of this.gpuTextures) {
      tex.destroy();
    }
    this.gpuTextures.length = 0;

    this.gpuMaterials.length = 0;
    this.currentScene = null;
  }

  destroy(): void {
    this.clearScene();
    this.whiteFallbackTexture?.destroy();
    this.whiteFallbackTexture = null;
    this.defaultSampler = null;
  }
}
