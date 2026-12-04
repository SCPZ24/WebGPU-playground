# Passes（阶段三预留目录）

本目录预留用于**阶段三：描边 / Ramp LUT / MSAA 三渲二完整管线**，计划包含：

- `outlinePass.ts`：背面法线外扩描边通道（Inverted Hull，`cullMode: 'front'`）。
- `rampLut.ts`：1D/2D Ramp 渐变纹理采样控制多阶卡通色阶与边缘光过渡。
- `msaaTarget.ts`：`sampleCount: 4` 多重采样抗锯齿颜色与深度附件管理。
