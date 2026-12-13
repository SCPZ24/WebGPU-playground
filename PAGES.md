# 静态场景发布

四个新场景（wooden-house、sea-light、tree-house、summer）现已提交式预构建：

- `index.html`：生成的发布入口，不直接修改。
- `source.html`：开发入口模板。Vite 开发时访问 `/<场景>/source.html`。
- `assets/app.js`：已编译的 TypeScript、WGSL 和依赖。
- `assets/scene.pack.gz`：裁剪后的几何、元数据、无损 WebP 贴图，gzip 压缩。
- 其余 `assets/` 文件：构建时复制的插画贴图。

运行时不读取 GLB，不需要 npm、Vite、Git LFS 或外部 CDN。浏览器通过 DecompressionStream 解包后将数据上传 GPU；不是把原 GLB 改后缀，未使用的 buffer views 已移除，保留索引以兼容各场景定制的网格/材质规则。为保证效果，几何没有有损量化，贴图也没有降分辨率。

## 部署到 GitHub Pages

将上述源码、发布入口及 **全部 assets/** 一起 commit/push（不要只提交源码）。仓库 Settings → Pages 选择 Deploy from a branch，选择实际发布分支和 **/(root)**。根目录 `.nojekyll` 禁用 Jekyll。现有静态作品无需重新导出。

项目站点的 `/WebGPU-playground/` 前缀受支持，所有请求使用相对路径。需 HTTPS 和支持 WebGPU、DecompressionStream 的浏览器。GitHub Pages 的设置无法通过本地文件自动更改。

## 重建

从仓库根目录：

```sh
# 只修改 shader / TS / source.html：无需原 GLB，也无需 cwebp
node publish-scenes.mjs

# 重新裁剪和无损压缩：需要四个本地 GLB，以及 cwebp（brew install webp）
node publish-scenes.mjs --pack

# 不使用 Vite 验收最终发布页
python3 -m http.server 5198
```

`--pack` 只用于离线制作，原始 GLB 继续被忽略，不必上传。场景源模型或取用的材质/网格发生变更时，需同步调整脚本中的筛选规则。包内元数据和缓冲布局仅供当前定制加载器使用，不是通用 3D 格式。

## 压缩结果（MiB）

| 场景 | 原 GLB | 发布数据包 |
|---|---:|---:|
| 风过桥畔 | 320.5 | 8.69 |
| 海光 | 84.7 | 40.89 |
| 云上人家 | 113.6 | 24.64 |
| 盛夏 | 26.9 | 12.16 |

原模型合计约 545.7 MiB → 数据包约 86.4 MiB，减少约 84%。编译 JS 与外置插画另计。单文件均小于 100 MiB。海光包含高细节鱼体与岩石几何，采用无损压缩，因此体积仍较大。首次加载需要下载完整数据包；浏览器 HTTP 缓存可供后续复用。

验收时已将四页 index.html、assets/ 和 previews/ 复制到一个完全没有 GLB、TS 或 node_modules 的独立目录，在项目名前缀下通过 Python 静态服务器打开。原有各场景 README 中的早期 GLB 加载说明仅描述制作阶段，现行部署以本文为准。模型署名与许可仍保留在各场景 author.md / README.md 中。
