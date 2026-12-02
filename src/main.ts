
import { rand } from './utils';



async function main() {
  const adapter = await navigator.gpu?.requestAdapter();
  const device = await adapter?.requestDevice();
  if (!device) {
    console.log('need a browser that supports WebGPU');
    return;
  }

  const canvas = document.querySelector('canvas');
  const context = canvas?.getContext('webgpu');
  if (!canvas || !context) {
    console.error('找不到 canvas 或无法获取 WebGPU 上下文');
    return;
  }

  const presentationFormat = navigator.gpu.getPreferredCanvasFormat();
  context.configure({
    device,
    format: presentationFormat,
  });


  const module = device.createShaderModule({
    label: 'triangle shader with uniforms',
    code: /* wgsl */`
      struct StaticStruct{
        color: vec4f,
        offset: vec2f,
      }
      struct DynamicStruct{
        scale: vec2f,
      }

      @group(0) @binding(0) var<storage, read> staticStructs: array<StaticStruct>;
      @group(0) @binding(1) var<storage, read> dynamicStructs: array<DynamicStruct>;

      struct VSOutput{
        @builtin(position) position: vec4f,
        @location(0) color: vec4f,
      }

      @vertex fn vs(@builtin(vertex_index) VertexIndex : u32, @builtin(instance_index) InstanceIndex : u32) -> VSOutput{
        let pos = array(
          vec2f(0.0, 0.5),
          vec2f(-0.5, -0.5),
          vec2f(0.5, -0.5),
        );

        let staticStruct = staticStructs[InstanceIndex];
        let dynamicStruct = dynamicStructs[InstanceIndex];

        var output: VSOutput;
        output.position = vec4f(pos[VertexIndex] * dynamicStruct.scale + staticStruct.offset, 0.0, 1.0);
        output.color = staticStruct.color;
        return output;
      }

      @fragment fn fs(output: VSOutput) -> @location(0) vec4f {
        return output.color;
      }
    `,
  });

  const pipeline = device.createRenderPipeline({
    label: 'rgb triangle pipeline',
    layout: 'auto',
    vertex: {
      module,
      entryPoint: 'vs',
    },
    fragment: {
      module,
      entryPoint: 'fs',
      targets: [
        {
          format: presentationFormat,
        },
      ],
    },
  });

  const kNumObjects = 100;
  const objectInfos: { scale: number}[] = [];

  const staticUnitSize = 4 * 4 + 2 * 4 + 8; // StaticStruct 的大小
  const dynamicUnitSize = 2 * 4;

  const kColorOffset = 0;
  const kOffsetOffset = 4;
  const kScaleOffset = 0;

  const staticStorageBufferSize = staticUnitSize * kNumObjects;
  const dynamicStorageBufferSize = dynamicUnitSize * kNumObjects;

  const staticStorageBuffer = device.createBuffer({
    label: 'static storage buffer',
    size: staticStorageBufferSize,
    usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
  });
  const dynamicStorageBuffer = device.createBuffer({
    label: 'dynamic storage buffer',
    size: dynamicStorageBufferSize,
    usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
  });
  
  {
    const staticStorageValues = new Float32Array(staticStorageBufferSize / 4);
    for(let i = 0; i < kNumObjects; ++i){
      const staticOffset = i * (staticUnitSize / 4);
      staticStorageValues.set([rand(), rand(), rand(), 1], staticOffset + kColorOffset);
      staticStorageValues.set([rand(-0.9, 0.9), rand(-0.9, 0.9)], staticOffset + kOffsetOffset);
      objectInfos.push({ scale: rand(0.2, 0.5) });
    }

    device.queue.writeBuffer(staticStorageBuffer, 0, staticStorageValues);
  }

  const storageValues = new Float32Array(dynamicStorageBufferSize / 4);
  const bindGroup = device.createBindGroup({
    label: 'bind group for objects',
    layout: pipeline.getBindGroupLayout(0),
    entries: [
      {
        binding: 0,
        resource: {
          buffer: staticStorageBuffer,
        },
      },
      {
        binding: 1,
        resource: {
          buffer: dynamicStorageBuffer,
        },
      },
    ],
  });


  function render(){
    const aspect = canvas!.width / canvas!.height;
    
    objectInfos.forEach(({scale}, ndx) => {
      const offset = ndx * (dynamicUnitSize / 4);
      storageValues.set([scale / aspect, scale], offset + kScaleOffset);
    });

    device!.queue.writeBuffer(dynamicStorageBuffer, 0, storageValues);

    const renderPassDescriptor: GPURenderPassDescriptor = {
      label: 'basic canvas render pass',
      colorAttachments: [
        {
          view: context!.getCurrentTexture().createView(),
          clearValue: { r: 0.3, g: 0.3, b: 0.3, a: 1.0 },
          loadOp: 'clear',
          storeOp: 'store',
        },
      ],
    };

    const encoder = device!.createCommandEncoder({
      label: 'our render'
    });
    const pass = encoder.beginRenderPass(renderPassDescriptor);

    pass.setPipeline(pipeline);
    pass.setBindGroup(0, bindGroup);
    pass.draw(3, kNumObjects);
    pass.end();

    const commandBuffer = encoder.finish();
    device!.queue.submit([commandBuffer]);
  }

  const observer = new ResizeObserver(entries => {
    for (const entry of entries) {
      const targetCanvas = entry.target as HTMLCanvasElement;
      const width = entry.contentBoxSize[0].inlineSize;
      const height = entry.contentBoxSize[0].blockSize;
      // 限制分辨率在 [1, GPU最大支持尺寸] 之间，防止窗口缩成 0 时 WebGPU 报错
      targetCanvas.width = Math.max(1, Math.min(width, device.limits.maxTextureDimension2D));
      targetCanvas.height = Math.max(1, Math.min(height, device.limits.maxTextureDimension2D));
      render();
    }
  });
  observer.observe(canvas);

}

main();