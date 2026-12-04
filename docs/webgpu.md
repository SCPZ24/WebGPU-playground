# WebGPU 三渲二（Cel Shading）引擎：三阶段速成计划

> **适用起点**：已跑通 WebGPU 基础管线（Device、RenderPipeline、CommandEncoder、Uniform / Storage / Vertex Buffer），具备 TypeScript、C++/CUDA 及 Games101 基础。  
> **最终目标**：构建可加载 Blender `.glb` 模型的轻量级 WebGPU 三渲二渲染引擎，为后续集成至 Electron / Plash 桌面应用与动态壁纸打好底层基础。  
> **核心策略**：停止线性刷入门玩具 Demo，采用**垂直切片（Vertical Slice）**模式，以真实工程里程碑驱动，将 `webgpufundamentals.org` 降级为按需查阅的“字典”。

---

## 阶段一：一步跨入 3D 卡通渲染（最小 3D 引擎骨架）

**目标**：一次性跳过 2D/3D 数学过渡期的 7~8 篇基础教程，直接将当前的 2D 画布升级为可交互的 3D 卡通渲染器。

### 1. 需要掌握的核心知识
* **索引缓冲（Index Buffers）**
  * 理解 `GPUBufferUsage.INDEX` 与 `pass.setIndexBuffer()`、`pass.drawIndexed()` 的用法。
  * 掌握通过顶点索引复用共享顶点，为后续加载真实 3D 网格（Mesh）做准备。
* **深度缓冲与深度测试（Depth Texture & Z-Buffer）**
  * 创建与 Canvas 尺寸同步的 `depth24plus` 深度纹理（并在 `ResizeObserver` 中随窗口缩放重建）。
  * 在 `RenderPipeline` 中配置 `depthStencil`（`depthWriteEnabled: true`, `depthCompare: 'less'`）及背面剔除 `cullMode: 'back'`。
* **3D 空间变换与轨道相机（MVP + Orbit Camera）**
  * 引入 `wgpu-matrix` 处理矩阵运算，复习 $P \times V \times M \times v$ 的右乘顺序。
  * 理解 WebGPU 裁剪空间 $Z \in [0, 1]$ 的特性（区别于 OpenGL 的 $[-1, 1]$）。
  * 实现基于球坐标系（Yaw / Pitch / Distance）的鼠标拖拽旋转与滚轮缩放相机。
* **法线变换与三渲二基础光照（Cel Shading）**
  * 理解法线矩阵（模型矩阵的逆转置矩阵）在非均匀缩放下的作用。
  * 在片元着色器中计算漫反射项 $N \cdot L$（或半兰伯特 $\frac{N \cdot L + 1}{2}$），并使用 `step()` / `smoothstep()` 将连续明暗硬切为 2~3 阶卡通色块。
* **工程化拆分**
  * 将 WGSL 抽离为独立的 `.wgsl` 文件（配合 Vite `?raw` 导入与 VSCode WGSL Analyzer 插件），告别字符串盲写和低级语法错误。

### 2. 验收方法（完成代码效果）
* **视觉效果**：屏幕上渲染出一个 3D 几何体（如球体或立方体组合），受单向平行光照射，表面呈现清晰的**硬边卡通明暗交界线**（亮面、暗面分明，非传统平滑渐变），且前后遮挡关系完全正确，无穿模/透视错乱。
* **交互效果**：
  * 按住鼠标左键拖拽，可以 360° 围绕物体流畅旋转视角；滚动滚轮可以拉近/拉远。
  * 拖拽改变浏览器窗口大小时，3D 物体不会拉伸变形，且控制台无 WebGPU 纹理尺寸不匹配报错。
* **自检任务**：在不改 TypeScript 代码的前提下，仅修改 `.wgsl` 文件，手动调整平行光方向、暗面阴影色（如偏冷紫色）以及色阶阈值，验证对着色器数据流的掌控。

---

## 阶段二：接入真实 `.glb` 模型与纹理管线（资产驱动）

**目标**：跳过“手写 5×5 像素贴图”的玩具 Demo，直接在加载真实 Blender 导出模型的过程中，一次性吃透纹理、采样器与场景图。

### 1. 需要掌握的核心知识
* **glTF / GLB 二进制格式解析**
  * 理解 `.glb` 的三段式结构（12 字节 Header + JSON Chunk + BIN Chunk）。
  * 能够从解析结果（手写轻量解析器或使用极简工具库）中提取出 `POSITION`、`NORMAL`、`TEXCOORD_0`（UV）、`indices` 以及内嵌的图片二进制流，并直接映射为 WebGPU 的 Vertex/Index Buffer。
* **纹理与采样器（Textures & Samplers）**
  * 使用 `createImageBitmap()` 解码贴图，并通过 `device.queue.copyExternalImageToTexture()` 上传至 `GPUTexture`。
  * 掌握 `device.createSampler()` 的核心配置：`addressModeU/V`（`repeat` vs `clamp-to-edge`）、`magFilter/minFilter`（`linear` vs `nearest`）。
  * 理解 **Mipmap** 的作用与生成方式，解决模型拉远时的贴图闪烁与摩尔纹问题。
* **通用材质工程技巧**
  * 在 Shader 中采用 `baseColorFactor * textureSample(...)` 统一处理“有贴图”和“纯色无贴图”的材质：无贴图时默认绑定一张 1×1 纯白纹理，避免拆分多套 Pipeline。
* **场景图（Scene Graph）**
  * 理解树状节点（Node）的局部矩阵（TRS）与世界矩阵的递归级联乘法：$M_{\text{world}} = M_{\text{parent}} \times M_{\text{local}}$，正确还原 Blender 中多部件模型的相对位置。

### 2. 验收方法（完成代码效果）
* **视觉效果**：成功加载一个从 Blender 导出的带贴图 `.glb` 模型（例如带材质的猴子头 Suzanne 或低模二次元角色），所有部件位置、朝向、比例与 Blender 视口中一致。
* **纹理表现**：模型贴图正确贴合，无 UV 上下颠倒、错位或接缝黑边；拉远镜头时贴图过渡平滑，无明显噪点闪烁；贴图颜色与阶段一的卡通光照正确叠加。
* **资产替换验证**：随意从 Blender 重新导出另一个 `.glb` 模型替换文件路径，无需修改渲染器核心代码即可直接正确显示。

---

## 阶段三：三渲二渲染管线进阶（质感与工程化）

**目标**：在已立住的引擎骨架上，按需叠加二次元渲染的核心视觉特性，完成向可用引擎的跨越。

### 1. 需要掌握的核心知识
* **多 Pass 渲染与背面法线外扩描边（Inverted Hull Outline）**
  * 掌握在同一个 `RenderPass`（或多 Pass）中切换不同 `RenderPipeline` 的架构。
  * 编写描边管线：配置 `cullMode: 'front'`（剔除正面，只画背面），在顶点着色器中沿法线方向外扩顶点，片元着色器输出深色描边色。
* **多重采样抗锯齿（MSAA）**
  * 创建 `sampleCount: 4` 的离屏颜色纹理与深度纹理，在 `colorAttachments` 中配置 `resolveTarget` 为 Canvas 纹理，消除卡通硬边与描边的锯齿。
* **1D LUT 渐变阴影映射（等价 Blender ColorRamp）**
  * 用一张 1D（或 $N \times 1$）的渐变纹理替代硬编码的 `step()`，通过 $N \cdot L$ 作为 U 坐标采样阴影颜色，实现番剧级的“暖亮面 → 橙红过渡带 → 冷暗面”色彩变化。
* **边缘光（Rim Light / Fresnel）**
  * 将相机世界坐标传入 Uniform，计算视线向量 $V$ 与法线 $N$ 的夹角 $1 - \max(N \cdot V, 0)$，在模型轮廓边缘叠加高光。
* **半透明与混合（Transparency & Blending）**
  * 理解 `blend` 状态配置（`src-alpha` / `one-minus-src-alpha`）以及“先画不透明物体（开启深度写入），再按距离排序画半透明物体（关闭深度写入）”的渲染顺序，解决角色半透明刘海、玻璃等材质渲染问题。

### 2. 验收方法（完成代码效果）
* **视觉效果**：
  * 模型拥有清晰、粗细均匀的二次元**外轮廓描边**，且边缘平滑无明显锯齿（MSAA 生效）。
  * 阴影过渡具有丰富的色彩层次（1D LUT 生效），旋转视角时模型边缘呈现自然的**逆光边缘光**。
  * 若模型包含半透明材质（如刘海/装饰品），能够正确透出底层像素而不产生黑色遮挡块。
* **交互与调试**：接入轻量调试面板（如 `lil-gui`），可实时拖动滑块调整：光照角度、描边粗细、描边颜色、边缘光强度与阈值，画面实时响应。

---

## 附录：按需查阅字典（WebGPUFundamentals 对照表）

遇到具体 API 细节或概念模糊时，直接精准查阅对应章节，不再通篇通读：

| 遇到的问题 / 需求 | 查阅 `webgpufundamentals.org` 对应章节 |
| :--- | :--- |
| WGSL 结构体对齐、padding 报错 | `Basics -> Data Memory Layout` / `WGSL Offset Computer` |
| 显式共享 BindGroup（跨描边/主渲染管线） | `Basics -> Bind Group Layouts` |
| 贴图采样参数、Mipmap 生成细节 | `Basics -> Textures` / `Loading Images` |
| 抗锯齿配置细节 | `Basics -> Multisampling / MSAA` |
| 半透明材质混合公式 | `Basics -> Transparency and Blending` |
| 1D 阴影渐变贴图实现 | `Techniques -> Post Processing -> 1D Lookup Table (LUT)` |
| 窗口缩放与高分屏（Retina）适配 | `Misc -> Resizing the Canvas` |