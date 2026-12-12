import mipmapShaderCode from '../shaders/mipmap.wgsl?raw';

interface MipmapCacheEntry {
  sampler: GPUSampler;
  shaderModule: GPUShaderModule;
  pipelines: Map<GPUTextureFormat, GPURenderPipeline>;
}

/**
 * 模块级缓存：按 GPUDevice（及目标纹理格式）缓存 Mipmap 生成用的稳定对象
 * （Sampler、ShaderModule、RenderPipeline），避免重复编译着色器与创建管线。
 * 使用 WeakMap 保证 device 被销毁/回收时不会造成内存泄漏。
 */
const mipmapCache = new WeakMap<GPUDevice, MipmapCacheEntry>();

function getMipmapResources(
  device: GPUDevice,
  format: GPUTextureFormat,
): { sampler: GPUSampler; pipeline: GPURenderPipeline } {
  let entry = mipmapCache.get(device);
  if (!entry) {
    entry = {
      sampler: device.createSampler({
        label: 'Mipmap Linear Sampler',
        minFilter: 'linear',
        magFilter: 'linear',
      }),
      shaderModule: device.createShaderModule({
        label: 'Mipmap Blit Shader',
        code: mipmapShaderCode,
      }),
      pipelines: new Map(),
    };
    mipmapCache.set(device, entry);
  }

  let pipeline = entry.pipelines.get(format);
  if (!pipeline) {
    pipeline = device.createRenderPipeline({
      label: `Mipmap Blit Pipeline (${format})`,
      layout: 'auto',
      vertex: {
        module: entry.shaderModule,
        entryPoint: 'vs_main',
      },
      fragment: {
        module: entry.shaderModule,
        entryPoint: 'fs_main',
        targets: [{ format }],
      },
      primitive: {
        topology: 'triangle-list',
      },
    });
    entry.pipelines.set(format, pipeline);
  }

  return { sampler: entry.sampler, pipeline };
}

/**
 * 辅助工具：计算给定宽高纹理的完整 Mipmap 层级数
 * 公式：floor(log2(max(width, height))) + 1
 */
export function computeMipLevelCount(width: number, height: number): number {
  return Math.floor(Math.log2(Math.max(width, height))) + 1;
}

/**
 * 【作业 1-1：1×1 纯白回退纹理】
 *
 * 创建一张 1×1 像素、格式为 'rgba8unorm' 的纯白纹理（RGBA = [255, 255, 255, 255]）。
 * 用途：当材质没有 baseColorTexture 时，默认绑定此纯白纹理，
 * 使得 Shader 中 `textureSample(...) * baseColorFactor` 无需分支判断即可统一走同一套管线。
 *
 * 实现步骤：
 * 1. 调用 device.createTexture({
 *      label: 'White Fallback Texture (1x1)',
 *      size: [1, 1, 1],
 *      format: 'rgba8unorm',
 *      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
 *    })
 * 2. 构造 Uint8Array([255, 255, 255, 255])，调用 device.queue.writeTexture(
 *      { texture },
 *      data,
 *      { bytesPerRow: 4, rowsPerImage: 1 },
 *      { width: 1, height: 1, depthOrArrayLayers: 1 },
 *    )
 * 3. 返回该 texture。
 */
export function createWhiteFallbackTexture(device: GPUDevice): GPUTexture {
  // [作业 1-1] 创建并上传 1x1 纯白 rgba8unorm 纹理

  const texture = device.createTexture({
    label: 'white texture (fallback)',
    size: [1, 1, 1],
    format: 'rgba8unorm',
    usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
  });

  const data = new Uint8Array([255, 255, 255, 255]);

  device.queue.writeTexture(
    { texture },
    data,
    { bytesPerRow: 4, rowsPerImage: 1},
    { width: 1, height: 1, depthOrArrayLayers: 1},
  );

  return texture;
}

/**
 * 【作业 1-2：默认材质采样器】
 *
 * 创建适用于 3D 模型贴图与三线性过滤（Trilinear Filtering）的 GPUSampler。
 *
 * 实现步骤：
 * 1. 调用 device.createSampler({
 *      label: 'Default Material Sampler',
 *      addressModeU: 'repeat',
 *      addressModeV: 'repeat',
 *      magFilter: 'linear',
 *      minFilter: 'linear',
 *      mipmapFilter: 'linear', // 开启 Mipmap 层级间线性插值，消除拉远时的闪烁/摩尔纹
 *      maxAnisotropy: 4,       // 可选：各向异性过滤，提升斜视角清晰度
 *    })
 * 2. 返回该 sampler。
 */
export function createDefaultSampler(device: GPUDevice): GPUSampler {

  // [作业 1-2] 创建默认 GPUSampler
  return device.createSampler({
    label: 'default material sampler',
    addressModeU: 'repeat',
    addressModeV: 'repeat',
    magFilter: 'linear',
    minFilter: 'linear',
    mipmapFilter: 'linear',
    maxAnisotropy: 4,
  });
}

/**
 * 【作业 1-3：从 ImageBitmap 创建 GPU 纹理】
 *
 * 将解码后的 ImageBitmap 上传到 WebGPU 纹理的第 0 级（base mip level），
 * 若 generateMips 为 true，则分配完整 mipLevelCount 并调用 generateMipmaps() 生成各级 Mipmap。
 *
 * 实现步骤：
 * 1. 根据 generateMips 计算 mipLevelCount：
 *    const mipLevelCount = generateMips ? computeMipLevelCount(bitmap.width, bitmap.height) : 1;
 * 2. 调用 device.createTexture 创建纹理：
 *    - size: [bitmap.width, bitmap.height, 1]
 *    - mipLevelCount
 *    - format: 'rgba8unorm'
 *    - usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
 *      （注意：copyExternalImageToTexture 和后续 Mipmap 渲染都需要 RENDER_ATTACHMENT 标志！）
 * 3. 调用 device.queue.copyExternalImageToTexture(
 *      { source: bitmap },
 *      { texture },
 *      [bitmap.width, bitmap.height],
 *    ) 将原图上传到 mipLevel 0。
 * 4. 若 generateMips && mipLevelCount > 1，调用 generateMipmaps(device, texture)。
 * 5. 返回该 texture。
 */
export function createTextureFromImageBitmap(
  device: GPUDevice,
  bitmap: ImageBitmap,
  generateMips = true,
): GPUTexture {

  // [作业 1-3] 创建支持 Mipmap 的 GPUTexture 并上传 ImageBitmap
  const mip_level_count = generateMips ? computeMipLevelCount(bitmap.width, bitmap.height) : 1;

  const texture = device.createTexture({
    label: 'leveled bitmap',
    size: [bitmap.width, bitmap.height, 1],
    mipLevelCount: mip_level_count,
    format: 'rgba8unorm',
    usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
  });

  device.queue.copyExternalImageToTexture(
    { source: bitmap },
    { texture },
    [bitmap.width, bitmap.height],
  );

  if(generateMips && mip_level_count > 1){
    generateMipmaps(device, texture);
  }

  return texture;
}

/**
 * 【作业 1-4：基于全屏三角形 Blit 生成多级 Mipmap】
 *
 * 利用已提供好的 `mipmap.wgsl`（`mipmapShaderCode`），逐级将第 i-1 级纹理线性降采样渲染到第 i 级纹理视图。
 *
 * 实现步骤：
 * 1. 若 texture.mipLevelCount <= 1，直接 return。
 * 2. 准备（或从缓存获取）Mipmap Blit 渲染管线与线性采样器：
 *    - sampler: device.createSampler({ minFilter: 'linear', magFilter: 'linear' })
 *    - shaderModule: device.createShaderModule({ code: mipmapShaderCode })
 *    - pipeline: device.createRenderPipeline({
 *        layout: 'auto',
 *        vertex: { module: shaderModule, entryPoint: 'vs_main' },
 *        fragment: { module: shaderModule, entryPoint: 'fs_main', targets: [{ format: texture.format }] },
 *        primitive: { topology: 'triangle-list' },
 *      })
 * 3. 创建 CommandEncoder，循环 level = 1 .. texture.mipLevelCount - 1：
 *    - srcView = texture.createView({ baseMipLevel: level - 1, mipLevelCount: 1 })
 *    - dstView = texture.createView({ baseMipLevel: level, mipLevelCount: 1 })
 *    - 创建 BindGroup 绑定 @group(0) @binding(0) -> sampler, @binding(1) -> srcView
 *    - 开启 RenderPass（colorAttachments[0].view = dstView, loadOp: 'clear', storeOp: 'store'）
 *    - pass.setPipeline(pipeline); pass.setBindGroup(0, bindGroup); pass.draw(3); pass.end();
 * 4. device.queue.submit([encoder.finish()])。
 */
export function generateMipmaps(device: GPUDevice, texture: GPUTexture): void {
  if (texture.mipLevelCount <= 1) {
    return;
  }

  // [作业 1-4] 使用 mipmap.wgsl 逐级渲染生成 Mipmap
  const { sampler, pipeline } = getMipmapResources(device, texture.format);
  const bindGroupLayout = pipeline.getBindGroupLayout(0);

  const encoder = device.createCommandEncoder({
    label: 'Generate Mipmaps',
  });

  for (let level = 1; level < texture.mipLevelCount; level++) {
    const srcView = texture.createView({
      baseMipLevel: level - 1,
      mipLevelCount: 1,
    });
    const dstView = texture.createView({
      baseMipLevel: level,
      mipLevelCount: 1,
    });

    const bindGroup = device.createBindGroup({
      layout: bindGroupLayout,
      entries: [
        { binding: 0, resource: sampler },
        { binding: 1, resource: srcView },
      ],
    });

    const pass = encoder.beginRenderPass({
      colorAttachments: [
        {
          view: dstView,
          loadOp: 'clear',
          storeOp: 'store',
        },
      ],
    });
    pass.setPipeline(pipeline);
    pass.setBindGroup(0, bindGroup);
    pass.draw(3);
    pass.end();
  }

  device.queue.submit([encoder.finish()]);
}
