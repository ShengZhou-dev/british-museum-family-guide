# 大英博物馆亲子讲解

一个为父亲带9岁、13岁女儿参观大英博物馆设计的中文移动端网页 / PWA。父亲看提词稿，再用自己的话现场讲解。

当前版本包含60件代表性展品、30秒版与600—800字深度讲稿、两个年龄层的问题、观察任务、收藏与完成状态，以及以12:30《女史箴图》预约为锚点的参观路线。前30件为核心路线，后30件为按楼层组织的扩展选择。

默认参观顺序按实际动线合并核心与扩展展品：预约前连续走底层4、6、10号厅；预约后先到Level 5，再按Level 3、2、1、底层、Level -2逐层下降。同一展厅的展品会连续出现。

## 本地运行

需要 Node.js 22.13 或更高版本。

```bash
npm install
npm run dev
```

打开终端显示的本地网址。完成修改后可运行：

```bash
npm run build
npm test
```

## 内容结构

- `app/data/exhibits.ts` 与 `app/data/extended-exhibits.ts`：60件展品的结构化讲解数据。后续可在这里增加官方馆藏编号、公开页面链接和授权图片信息。
- `app/components/MuseumGuide.tsx`：首页、筛选列表、详情卡和本地收藏状态。
- `public/manifest.webmanifest`、`public/sw.js`：PWA 安装信息与离线缓存。
- `.github/workflows/deploy-pages.yml`：GitHub Pages 自动部署。

当前图片为原创占位视觉，不包含官方 App 付费内容。展厅与展出状态可能调整，现场应以馆内标识为准。

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库并上传项目。
2. 在仓库 `Settings → Pages` 中把 Source 设为 `GitHub Actions`。
3. 推送到 `main` 分支；工作流会生成静态网页并自动部署。
4. 在手机 Safari 或 Chrome 打开 Pages 网址，再选择“添加到主屏幕”。

如果使用自定义域名，可按域名方案调整 `NEXT_PUBLIC_BASE_PATH`。
