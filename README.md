<p align="center">
  <img src="./assets/agents.svg" width="100%" alt="Hastings37 · General-Purpose AI Agents" />
</p>

你好，我是 **Hastings37**，目前在读硕士，研究方向是 **通用 AI 智能体**。

我用编程任务探索两个问题。给智能体一篇论文，它能在代码仓库里找到对应的实现吗？任务中途被打断，它能判断哪些工作已经完成、哪些需要重做吗？

## 我在做的项目

### [LearnForge](https://github.com/Hastings37/LearnForge) · 从论文到代码

在飞书里上传论文并提出修改目标，LearnForge 会从原文中提取关键术语，结合语义检索和函数调用图定位源码，在独立工作区生成补丁。你可以在同一会话里查看代码差异、测试结果，或追问修改依据。

[飞书使用指南](https://github.com/Hastings37/LearnForge/blob/main/docs/feishu.md)　·　[混合检索](https://github.com/Hastings37/LearnForge/blob/main/src/learnforge/retrieval.py)　·　[代码调用图](https://github.com/Hastings37/LearnForge/blob/main/src/learnforge/codegraph.py)

### [Harness Agent](https://github.com/Hastings37/Harness-Agent) · 断点续跑

我用三个智能体并行审查同一份代码改动，分别关注正确性、安全性和测试质量。每个智能体完成审查后都会保存结果。如果进程在汇总时中断，恢复时会先核对代码差异。改动没变，就可以直接复用三份审查结果。

[运行时架构](https://github.com/Hastings37/Harness-Agent/blob/main/s18_coding_agent/ARCHITECTURE.zh.md)　·　[多智能体协作](https://github.com/Hastings37/Harness-Agent/blob/main/s18_coding_agent/collaboration/teams.py)　·　[工作流恢复](https://github.com/Hastings37/Harness-Agent/blob/main/s18_coding_agent/execution/workflow.py)

---

**欢迎交流**　Agent Harness · 多智能体 · RAG
