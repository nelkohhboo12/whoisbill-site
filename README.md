# Bill 作品集网站（iamadam.cv）

静态站，GitHub Pages 部署。结构为后续大量加作品设计：

```
index.html            页面骨架（约 5KB，首屏秒开）
assets/works.js       作品数据（标题 / 年份 / 介绍 / 图片路径）
assets/app.js         渲染、轮播、抽屉、Cargo 式图片形变
assets/info.webp      Information 区图片
assets/works/<slug>/  每个作品一个文件夹：1.webp、2.webp…（另有 -800.webp 小图）
tools/optimize.py     新图压缩工具
```

## 新增一个作品

1. 把图片放进 `assets/works/07-新作品名/`，命名 `1.jpg`、`2.jpg`…
2. 运行 `python3 tools/optimize.py assets/works/07-新作品名`，自动生成 WebP 大图（最宽 1600）+ `-800.webp` 小图，并删掉原图（加 `--keep` 保留）。
3. 在 `assets/works.js` 的列表里加一条：slug、title、year、desc、images 路径。
4. 提交推送，GitHub Pages 自动更新。

图片全部懒加载：访客滚到哪才加载哪张，加再多作品首屏速度不变。
