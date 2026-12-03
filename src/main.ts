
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
      struct Vertex{
        @location(0) position: vec2f,
        @location(1) color: vec4f,
        @location(2) offset: vec2f,
        @location(3) scale: vec2f,
      };
    
      struct VSOutput{
        @builtin(position) position: vec4f,
        @location(0) color: vec4f,
      }

      @vertex fn vs(vert: Vertex) -> VSOutput{
        var output: VSOutput;
        output.position = vec4f(vert.position * vert.scale + vert.offset, 0.0, 1.0);
        output.color = vert.color;
        return output;
      }

      @fragment fn fs(output: VSOutput) -> @location(0) vec4f {
        return output.color;
      }
    `,
  });

  const pipeline = device.createRenderPipeline({
    label: 'vertex buffer pipeline',
    layout: 'auto',
    vertex: {
      module,
      entryPoint: 'vs',
      buffers: [
        {
          arrayStride: 2 * 4,
          attributes: [
            {
              shaderLocation: 0,
              offset: 0,
              format: 'float32x2',
            },
          ],
        },
        {
          arrayStride: 6 * 4,
          stepMode: 'instance',
          attributes: [
            {
              shaderLocation: 1,
              offset: 0,
              format: 'float32x4',
            },
            {
              shaderLocation: 2,
              offset: 4 * 4,
              format: 'float32x2',
            },
          ],
        },
        {
          arrayStride: 2 * 4,
          stepMode: 'instance',
          attributes: [
            {
              shaderLocation: 3,
              offset: 0,
              format: 'float32x2',
            },
          ],
        }
      ],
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

  const vertexData = new Float32Array([
    0.0, 0.5,
    -0.5, -0.5,
    0.5, -0.5,
  ]);
  const vertexBuffer = device.createBuffer({
    label: 'vertex buffer',
    size: vertexData.byteLength,
    usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
  });
  device.queue.writeBuffer(vertexBuffer, 0, vertexData);

  const kNumObjects = 100;
  const objectInfos: { scale: number }[] = [];

  const staticUnitSize = 4 * 4 + 2 * 4;
  const dynamicUnitSize = 2 * 4;

  const kColorOffset = 0;

  const kOffsetOffset = 4;
  const kScaleOffset = 0;

  const staticVertexBufferSize = staticUnitSize * kNumObjects;
  const dynamicVertexBufferSize = dynamicUnitSize * kNumObjects;

  const staticStorageBuffer = device.createBuffer({
    label: 'static storage buffer',
    size: staticVertexBufferSize,
    usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
  });
  const dynamicStorageBuffer = device.createBuffer({
    label: 'dynamic storage buffer',
    size: dynamicVertexBufferSize,
    usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
  });
  
  {
    const staticVertexValues = new Float32Array(staticVertexBufferSize / 4);
    for(let i = 0; i < kNumObjects; ++i){
      const staticOffset = i * (staticUnitSize / 4);
      staticVertexValues.set([rand(), rand(), rand(), 1], staticOffset + kColorOffset);
      staticVertexValues.set([rand(-0.9, 0.9), rand(-0.9, 0.9)], staticOffset + kOffsetOffset);
      objectInfos.push({ scale: rand(0.2, 0.5) });
    }

    device.queue.writeBuffer(staticStorageBuffer, 0, staticVertexValues);
  }

  const dynamicVertexValues = new Float32Array(dynamicVertexBufferSize / 4);


  function render(){
    const aspect = canvas!.width / canvas!.height;
    
    objectInfos.forEach(({scale}, ndx) => {
      const offset = ndx * (dynamicUnitSize / 4);
      dynamicVertexValues.set([scale / aspect, scale], offset + kScaleOffset);
    });

    device!.queue.writeBuffer(dynamicStorageBuffer, 0, dynamicVertexValues);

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
    
    pass.setVertexBuffer(0, vertexBuffer);
    pass.setVertexBuffer(1, staticStorageBuffer);
    pass.setVertexBuffer(2, dynamicStorageBuffer);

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