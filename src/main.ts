async function init() {
  if (!navigator.gpu) {
    throw new Error("当前浏览器不支持 WebGPU");
  }

  const adapter = await navigator.gpu.requestAdapter();
  if (!adapter) {
    throw new Error("未找到可用的 GPU Adapter");
  }

  const device = await adapter.requestDevice();
  console.log("WebGPU 初始化成功！", { adapter, device });
}

init();
