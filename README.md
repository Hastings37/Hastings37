### 你好，我是 Hastings37

我正在读硕士，研究**通用 AI 智能体**。最近在做三个编程实验，分别和代码检索、任务恢复、工具调用有关。

[个人作品集 ↗](https://hastings37.github.io/agent-portfolio/)　·　[关于我](https://hastings37.github.io/agent-portfolio/#about)　·　[全部仓库](https://github.com/Hastings37?tab=repositories)

## 2026

<a href="https://hastings37.github.io/agent-portfolio/#learnforge"><img align="left" width="17%" src="./assets/learnforge.svg" alt="LearnForge 项目详情"></a>

### [LearnForge](https://github.com/Hastings37/LearnForge) · 从论文到代码

在飞书里上传论文，告诉 LearnForge 你想改什么。它会结合原文术语、语义检索和函数调用图定位源码，在独立工作区生成补丁。你可以对照原文，检查代码差异和测试结果。

[飞书使用指南](https://github.com/Hastings37/LearnForge/blob/main/docs/feishu.md)　·　[混合检索](https://github.com/Hastings37/LearnForge/blob/main/src/learnforge/retrieval.py)　·　[代码调用图](https://github.com/Hastings37/LearnForge/blob/main/src/learnforge/codegraph.py)

<br clear="left">

<a href="https://hastings37.github.io/agent-portfolio/#harness"><img align="left" width="17%" src="./assets/harness.svg" alt="Harness Agent 项目详情"></a>

### [Harness Agent](https://github.com/Hastings37/Harness-Agent) · 断点续跑

三个智能体并行检查代码的正确性、安全性和测试质量，各自保存结果。如果汇总时进程中断，重启后会先核对代码差异。只要改动没变，就能复用之前的审查结果。

[运行时架构](https://github.com/Hastings37/Harness-Agent/blob/main/s18_coding_agent/ARCHITECTURE.zh.md)　·　[多智能体协作](https://github.com/Hastings37/Harness-Agent/blob/main/s18_coding_agent/collaboration/teams.py)　·　[工作流恢复](https://github.com/Hastings37/Harness-Agent/blob/main/s18_coding_agent/execution/workflow.py)

<br clear="left">

<a href="https://hastings37.github.io/agent-portfolio/#routing"><img align="left" width="17%" src="./assets/routing.svg" alt="Open WebUI 项目详情"></a>

### [Open WebUI](https://github.com/Hastings37/open-webui/tree/snapshot-0.13.4) · 工具路由

用户是想了解操作步骤，还是想让智能体直接执行？我在 Open WebUI 里把这两类请求分开处理。遇到拿不准的情况，智能体只读不写，避免误用工具。

[路由设计](https://github.com/Hastings37/open-webui/blob/snapshot-0.13.4/docs/agent-routing.md)　·　[测试用例](https://github.com/Hastings37/open-webui/blob/snapshot-0.13.4/test/test_agent_routing.py)　·　[离线演示](https://hastings37.github.io/agent-portfolio/routing/demo.html)

<br clear="left">

欢迎和我交流 **Agent Harness**、**多智能体协作** 和 **RAG**。
