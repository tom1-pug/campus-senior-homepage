# 校园学长个人主页

使用 Next.js、TypeScript 与 Tailwind CSS 构建的响应式个人主页。

## 本地运行

```bash
npm install
npm run dev
```

打开 <http://localhost:3000>。

## 修改内容

个人资料、联系方式、按钮、链接和图片路径都集中在 `src/config.ts`。

替换头像和二维码时，可将新文件放进 `public` 目录，并同步修改 `src/config.ts` 中的 `avatar` 与 `qrCode` 路径。

## 部署

推荐连接 GitHub 后导入 Vercel，框架会自动识别为 Next.js。也可以在支持 Node.js 的服务器执行：

```bash
npm install
npm run build
npm run start
```
