# 论文知识网

**在线访问：<https://willerhook-arch.github.io/paper-knowledge-web/>**

把个人论文库（Obsidian）整理成按学科划分的网状知识图谱：节点是知识点（带定义和主要定理），连线说明两个知识点之间的理论联系，右侧可接 Claude / ChatGPT / Gemini 对话。

- 打开 `index.html` 即可使用（纯静态，无需构建）。
- 图数据在 `data/graph-*.js`，图列表在 `data/graphs.js`；`data/papers.js` 由 `tools/build_papers.py` 从 Obsidian 笔记生成。
- 本仓库只含网站代码与笔记摘要，不含论文 PDF。
- API key 只保存在浏览器 localStorage，不会写进仓库。
