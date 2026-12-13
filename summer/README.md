> **发布方式已更新**：`index.html` + `assets/` 可直接用于 GitHub Pages，运行不再依赖 GLB。开发入口为 `source.html`。重建与部署详见 [PAGES.md](../PAGES.md)。下文保留原制作记录。

# 盛夏 · Caffè Bernini

用支持 WebGPU 的浏览器打开 [本机 Vite 页面](http://localhost:5190/summer/)。按 **T** 或在触屏上轻点画面，在正午与星夜之间切换。相机固定，换景约 0.65 秒。`?stage=1..5&freeze` 固定机位逐步开启白模、底色、打光、环境、后期；`stage` 为空即成品。

[正午大图](previews/noon.webp) · [星夜大图](previews/night.webp) · [从初版到定稿](previews/iterations.webp)

## 渲染

- `cafe.ts` 直接读取这个 GLB 的索引、顶点流和三张烘焙贴图。只在 GPU 上传副本上延长电线、修正招牌朝向、移除前景路障与部分低模灌木。不是通用 glTF 加载器。
- `main.ts` 设置 27° 仰角和偏轴投影，按屏幕比例调整取景。用 2048² 阴影图、4× MSAA 和 `rgba16float` 渲染两套光照，复用中间缓冲。视口不变时，逐帧只需运行最后的合成 pass。
- `cafe.wgsl` 把原始烘焙贴图作为绘画底色。正午叠加色阶、投影、树影和天空反光；夜间分别重绘外墙、室内、灯罩、招牌和玻璃。
- `sky.wgsl` 使用日光、环境遮蔽与覆盖率图给积云着色。卷云、星点、银河尘带和月相由片元着色器生成。
- `post.wgsl` 负责辉光、昼夜过渡、飞机尾迹、流星、星光闪烁、微风中的树叶和光点。

`art/` 中的 WebP 已生成，运行时不需要 Python。若修改构图，可从本目录运行 `python3 art/clouds.py` 和 `python3 art/leaves.py` 重新生成素材（NumPy、SciPy、Pillow）。

## 模型与验证

模型 [Caffè Bernini](https://sketchfab.com/3d-models/caffe-bernini-30aec62d7c7f4c58acac204d2eeb49bd) 由 [Jellepostma](https://sketchfab.com/Jellepostma) 创作，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。上级项目忽略 `*.glb`，迁移时请单独保留 `summer/caffe_bernini.glb`。

从 `summer/` 运行 `../node_modules/.bin/tsc -p .` 检查类型。单独构建子目录可用 `../node_modules/.bin/vite build . --base ./`。
