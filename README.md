# Aion

Aion 是 jackp0t 的研发效能个人助手项目作品。站点使用 HTML、CSS 和原生 JavaScript，演示从 CI 失败分诊到发布评审、人工审批和工作区记忆的流程。示例仓库、日志与审批记录均为演示数据，交互保存在当前浏览器。

## 本地预览

在项目目录运行：

```powershell
python -m http.server 8790 --bind 127.0.0.1 --directory public
```

- 桌面端 <http://127.0.0.1:8790/>
- 移动端 <http://127.0.0.1:8790/mobile.html>

## 文件入口

- `public/index.html` 和 `public/mobile.html` 提供桌面与移动入口。
- `public/brand.js`、`public/brand.css` 和 `public/aion.svg` 提供项目介绍、欢迎弹窗和品牌标志。
- `public/data.js` 定义样例数据、演示回复和审批状态更新。
- `wrangler.jsonc` 和 `vercel.json` 配置静态站点部署，站点目录为 `public`。
