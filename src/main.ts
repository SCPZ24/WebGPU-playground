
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
      struct OurStruct{
        color: vec4f,
        scale: vec2f,
        offset: vec2f,
      }

      @group(0) @binding(0) var<uniform> ourStruct: OurStruct;

      @vertex fn vs(@builtin(vertex_index) VertexIndex : u32) -> @builtin(position) vec4f{
        let pos = array(
          vec2f(0.0, 0.5),
          vec2f(-0.5, -0.5),
          vec2f(0.5, -0.5),
        );

        return vec4f(pos[VertexIndex] * ourStruct.scale + ourStruct.offset, 0.0, 1.0);
      }

      @fragment fn fs() -> @location(0) vec4f {
        return ourStruct.color;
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

  const uniformBufferSize = 4 * 4 + 2 * 4 + 2 * 4; // OurStruct 的大小

  const uniformBuffer = device.createBuffer({
    label: 'uniform for triangle',
    size: uniformBufferSize,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
  });

  const uniformValues = new Float32Array(uniformBufferSize / 4);
  const kColorOffset = 0;
  const kScaleOffset = 4;
  const kOffsetOffset = 6;

  const kNumObjects = 100;
  const objectInfos: {
    scale: number;
    uniformBuffer: GPUBuffer;
    uniformValues: Float32Array;
    bindGroup: GPUBindGroup;
  }[] = [];
  
  for(let i = 0; i < kNumObjects; i++){
    const uniformBuffer = device.createBuffer({
      label: `uniform for triangle ${i}`,
      size: uniformBufferSize,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
    });

    const uniformValues = new Float32Array(uniformBufferSize / 4);
    uniformValues.set([rand(), rand(), rand(), 1.0], kColorOffset);
    uniformValues.set([rand(-0.9, 0.9), rand(-0.9, 0.9)], kOffsetOffset);

    const bindGroup = device.createBindGroup({
      label: `triangle bind group ${i}`,
      layout: pipeline.getBindGroupLayout(0),
      entries: [
        {
          binding: 0,
          resource: {
            buffer: uniformBuffer,
          },
        },
      ],
    });

    objectInfos.push({
      scale: rand(0.2, 0.5),
      uniformBuffer: uniformBuffer,
      uniformValues: uniformValues,
      bindGroup: bindGroup,
    });
  }

  function render(){
    const aspect = canvas!.width / canvas!.height;
    uniformValues.set([0.5 / aspect, 0.5], kScaleOffset);
    device!.queue.writeBuffer(uniformBuffer, 0, uniformValues);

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

    const encoder = device!.createCommandEncoder(
      {
        label: 'our render'
      }
    );

    const pass = encoder.beginRenderPass(renderPassDescriptor);
    pass.setPipeline(pipeline);
    
    for(const { scale, uniformBuffer, uniformValues, bindGroup } of objectInfos){
      uniformValues.set([scale / aspect, scale], kScaleOffset);
      device!.queue.writeBuffer(uniformBuffer, 0, uniformValues);
      pass.setBindGroup(0, bindGroup);
      pass.draw(3);
    }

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