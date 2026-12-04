# Loaders（阶段二预留目录）

本目录预留用于**阶段二：`.glb` 模型与贴图加载**，计划包含：

- `glbLoader.ts`：解析 glTF 2.0 Binary (`.glb`) JSON Chunk 与 BIN Buffer，提取 `POSITION` / `NORMAL` / `TEXCOORD_0` 与 `INDICES`，复用 `interleaveVertexAttributes` 构建 GPU 缓冲。
- `textureLoader.ts`：基于 `createImageBitmap` + `device.queue.copyExternalImageToTexture` 上传 BaseColor 贴图并创建 `GPUSampler`。
