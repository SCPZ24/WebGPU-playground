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
    label: 'rgb triangle shader',
    code: /* wgsl */`
      struct VertexShaderOutput{
        @builtin(position) position : vec4f,
        @location(0) color : vec4f,
      }

      @vertex fn vs(@builtin(vertex_index) VertexIndex : u32) -> VertexShaderOutput {
        let pos = array(
          vec2f(0.0, 0.5),
          vec2f(-0.5, -0.5),
          vec2f(0.5, -0.5),
        );
        let color = array(
          vec4f(1.0, 0.0, 0.0, 1.0),
          vec4f(0.0, 1.0, 0.0, 1.0),
          vec4f(0.0, 0.0, 1.0, 1.0),
        );

        var output : VertexShaderOutput;
        output.position = vec4f(pos[VertexIndex], 0.0, 1.0);
        output.color = color[VertexIndex];
        return output;
      }

      @fragment fn fs(fsInput: VertexShaderOutput) -> @location(0) vec4f {
        return fsInput.color;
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

  function render(){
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
    pass.draw(3);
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