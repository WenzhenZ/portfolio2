# Portfolio 填写指南

双击 index.html 打开个人主页，点导航里的 Portfolio 进入完整作品集。整站可以离线预览。

## 填网站内容

首页照片放进 `images` 文件夹，例如 `images/profile.jpg`。在 `content.js` 把 `portrait: ""` 改成 `portrait: "images/profile.jpg"`，再用 `portraitAlt` 简短描述照片。竖版照片更适合桌面布局，手机上会居中裁切。路径留空会显示占位。

1. 用记事本或 VS Code 打开 content.js。替换英文方括号提示，保留字段名、引号和逗号。内容里需要英文双引号时写成 \"，需要分段时写成 \n。
2. 填写姓名、专业、简介、城市、邮箱和简历。首页的 about 可以用两三句话讲你喜欢做什么、为什么。可在 personalNote 加上一句兴趣或最近在做的事，留空会自动隐藏。把目标雇主最看重的技能放在 skills 数组开头。简历每条成就用同一时态的动作动词开头，有可靠数据时写出数量、单位或变化幅度。
3. 依次填写四个 projects 条目。用 `summary` 一句话交代项目做了什么，在 `role` 用第一人称写清你负责的决定、部件、实验或交付物。选择 IDEC（设计）或 IMRD（研究）后，页面会自动切换章节标题。正文写清服务对象、社会价值、目标和实测结果。每段从读者熟悉的信息出发，再引入新术语或证据。
4. 把真实项目图片放进 images 文件夹，把对应 image 改成 "images/project-1.jpg" 之类的相对路径。alt 写图片传达的信息，caption 说明图里的哪项细节支持正文。只填有依据的结果和指标。

## 简历与备忘录

- 首页和导航的 Resume 直接打开同目录的 wenzhen-zhang-resume.pdf。resume.html 可单独打开查看关键词版。替换 PDF 时，检查 content.js 的 resumeSections 是否需要同步更新。如果文件名变了，同时更新 resumePdf，发布时保留文件名大小写。
- `resumePdf` 留空时，Resume 会打开网页版简历。可在页面点 “Print / save PDF”，关闭浏览器自带页眉和页脚，确认预览只有一页后导出。
- 在 content.js 的 memo 区域填写目标雇主、技能、选材依据和版式理由。memo.html 可单独预览及导出一页 PDF。
- 收件人默认 Professor Wolfe（主作业说明）。PDF 评分表写 Liz Walker，Markdown 评分表写 Recruitia Jobness。确认课程要求后如有需要，修改 memo.to。
- 发布网站后，把公开作品集页面的地址填入 memo.url。指定发布根目录时使用 Portfolio，把其中的 index.html、portfolio.html、project.html、resume.html、styles.css、content.js、site.js 和 images 一起上传。memo.html 可以留在本地，单独导出提交。
- 提交前搜索残留的方括号提示，核对四个项目、图片、简历、线上链接和两个 PDF 的页数。
