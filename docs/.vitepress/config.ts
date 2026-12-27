import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'qlxxkj Tutorials',
  description: 'AI 编程与跨境电商教程合集',
  lang: 'zh-CN',
  base: '/',

  ignoreDeadLinks: true,
  cleanUrls: true,
  
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['link', { rel: 'stylesheet', href: '/vp-icons.css' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }],

    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:title', content: 'qlxxkj 教程中心' }],
    ['meta', { property: 'og:description', content: 'Claude Code、Codex、亚马逊运营教程合集' }],
    ['meta', { property: 'og:url', content: 'https://qlxxkj.eu.org/' }],
  ],

  // Canonical URL 注入：每页自动加 <link rel="canonical">
  transformPageData: (pageData, ctx) => {
    // vitepress 1.x 把 context 字段从 siteData 改名为 siteConfig,兜底两者
    const siteData = ctx.siteConfig || ctx.siteData
    const base = siteData?.base || '/'
    const rawPath = pageData.path || pageData.url || ''
    const path = base !== '/' ? rawPath.replace(base, '') : rawPath
    if (!path) return pageData // 跳页/无 path 的页不强加 canonical,避免 undefined
    const canonical = `https://qlxxkj.eu.org/${path.endsWith('/') ? path : path + '/'}`
    pageData.head.splice(0, 0, ['link', { rel: 'canonical', href: canonical }])
    return pageData
  },

  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '首页', link: '/' },
      {
        text: '课程',
        items: [
          { text: 'Claude Code 入门', link: '/claude-code/' },
          { text: 'Codex 从零到一', link: '/codex/' },
          { text: '亚马逊运营 SOP', link: '/amazon/' },
          { text: 'AI超级个体', link: '/super-opc/' },
          { text: 'AI漫剧制作', link: '/ai-comic/' },
          { text: 'ComfyUI教程', link: '/comfyui/' },
          { text: 'Palantir FDE', link: '/palantir-fde/' },
          { text: '微信小程序实战', link: '/miniprogram/' },
          { text: 'Hello-Agents 智能体实战', link: '/hello-agents/' },
          { text: 'How-Agentic 智能体设计', link: '/how-agentic/' },
        ],
      },
    ],
    sidebar: {
      '/claude-code/': [
        {
          text: 'Claude Code 入门教程',
          items: [
            { text: '课程简介', link: '/claude-code/zh/' },
            { text: '课程总览', link: '/claude-code/zh/summary' },
            { text: '模块一：认识 Claude Code', collapsed: true, items: [
              { text: '第 1 课：AI 编程助手是什么？', link: '/claude-code/zh/modules/module-1/lesson-1' },
              { text: '第 2 课：Claude Code 能帮你做什么？', link: '/claude-code/zh/modules/module-1/lesson-2' },
              { text: '第 3 课：认识 Claude Code 界面', link: '/claude-code/zh/modules/module-1/lesson-3' },
            ]},
            { text: '模块二：基础操作', collapsed: true, items: [
              { text: '第 4 课：文件与文件夹', link: '/claude-code/zh/modules/module-2/lesson-4' },
              { text: '第 5 课：用自然语言写代码', link: '/claude-code/zh/modules/module-2/lesson-5' },
              { text: '第 6 课：调试和错误处理', link: '/claude-code/zh/modules/module-2/lesson-6' },
              { text: '第 7 课：使用技能完成复杂任务', link: '/claude-code/zh/modules/module-2/lesson-7' },
            ]},
            { text: '模块三：进阶技巧', collapsed: true, items: [
              { text: '第 8 课：提示词工程', link: '/claude-code/zh/modules/module-3/lesson-8' },
              { text: '第 9 课：Web 搜索与信息收集', link: '/claude-code/zh/modules/module-3/lesson-9' },
              { text: '第 10 课：自动化工作流', link: '/claude-code/zh/modules/module-3/lesson-10' },
            ]},
            { text: '模块四：最佳实践', collapsed: true, items: [
              { text: '第 11 课：与 AI 合作的最佳实践', link: '/claude-code/zh/modules/module-4/lesson-11' },
              { text: '第 12 课：搭建个人知识库', link: '/claude-code/zh/modules/module-4/lesson-12' },
            ]},
            { text: '模块五：项目实战', collapsed: true, items: [
              { text: '项目 1：自动化日报系统', link: '/claude-code/zh/modules/module-5/project-1' },
              { text: '项目 2：自动化内容发布', link: '/claude-code/zh/modules/module-5/project-2' },
              { text: '项目 3：个人财务追踪器', link: '/claude-code/zh/modules/module-5/project-3' },
              { text: '项目 4：会议记录助手', link: '/claude-code/zh/modules/module-5/project-4' },
            ]},
            { text: '模块六：总结与进阶', collapsed: true, items: [
              { text: '第 15 课：总结与进阶', link: '/claude-code/zh/modules/module-6/lesson-15' },
              { text: '第 16 课：课后反馈与下一步', link: '/claude-code/zh/modules/module-6/lesson-16' },
            ]},
            { text: '附录', collapsed: true, items: [
              { text: '常见问题 FAQ', link: '/claude-code/zh/appendix/faq' },
              { text: '术语表', link: '/claude-code/zh/appendix/glossary' },
              { text: '课前准备清单', link: '/claude-code/zh/appendix/prep-checklist' },
              { text: '反馈表单', link: '/claude-code/zh/appendix/feedback' },
            ]},
          ],
        },
      ],
      '/codex/': [
        {
          text: 'Codex 从零到一',
          items: [
            { text: '课程简介', link: '/codex/zh/' },
            { text: '模块一：认识 Codex', collapsed: true, items: [
              { text: '第 1 课：AI 编程助手是什么？', link: '/codex/zh/modules/module-1/lesson-1' },
              { text: '第 2 课：Codex 能帮你做什么？', link: '/codex/zh/modules/module-1/lesson-2' },
              { text: '第 3 课：Codex vs 其他工具', link: '/codex/zh/modules/module-1/lesson-3' },
            ]},
            { text: '模块二：上手准备', collapsed: true, items: [
              { text: '第 4 课：准备工作', link: '/codex/zh/modules/module-2/lesson-4' },
              { text: '第 5 课：安装 Codex 桌面 App', link: '/codex/zh/modules/module-2/lesson-5' },
              { text: '第 6 课：认识 Codex 界面', link: '/codex/zh/modules/module-2/lesson-6' },
              { text: '第 7 课：第一次对话', link: '/codex/zh/modules/module-2/lesson-7' },
            ]},
            { text: '模块三：核心功能', collapsed: true, items: [
              { text: '第 8 课：文件操作', link: '/codex/zh/modules/module-3/lesson-8' },
              { text: '第 9 课：自然语言驱动', link: '/codex/zh/modules/module-3/lesson-9' },
              { text: '第 10 课：联网与资料检索', link: '/codex/zh/modules/module-3/lesson-10' },
              { text: '第 11 课：自动化任务', link: '/codex/zh/modules/module-3/lesson-11' },
            ]},
            { text: '模块四：实用技巧', collapsed: true, items: [
              { text: '第 12 课：如何写出更好的指令', link: '/codex/zh/modules/module-4/lesson-12' },
              { text: '第 13 课：安全与权限管理', link: '/codex/zh/modules/module-4/lesson-13' },
              { text: '第 14 课：Codex 的"技能"', link: '/codex/zh/modules/module-4/lesson-14' },
            ]},
            { text: '模块五：项目实战', collapsed: true, items: [
              { text: '项目 1：整理你的电脑', link: '/codex/zh/modules/module-5/project-1' },
              { text: '项目 2：生成一份 PPT 报告', link: '/codex/zh/modules/module-5/project-2' },
              { text: '项目 3：做一个简单网页', link: '/codex/zh/modules/module-5/project-3' },
              { text: '项目 4：待办事项管理小工具', link: '/codex/zh/modules/module-5/project-4' },
            ]},
            { text: '模块六：总结与进阶', collapsed: true, items: [
              { text: '第 15 课：课程回顾与学习路径', link: '/codex/zh/modules/module-6/lesson-15' },
              { text: '第 16 课：下一步可以学什么', link: '/codex/zh/modules/module-6/lesson-16' },
            ]},
            { text: '附录', collapsed: true, items: [
              { text: '常见问题 FAQ', link: '/codex/zh/appendix/faq' },
              { text: '术语速查表', link: '/codex/zh/appendix/glossary' },
              { text: '课前准备清单', link: '/codex/zh/appendix/prep-checklist' },
              { text: '课后反馈表', link: '/codex/zh/appendix/feedback' },
            ]},
          ],
        },
      ],
      '/amazon/': [
        {
          text: '亚马逊运营 SOP',
          items: [
            { text: '课程简介', link: '/amazon/' },
            { text: '目录', link: '/amazon/SUMMARY' },
            { text: '第1章 平台与业务认知', link: '/amazon/chapters/chapter-01' },
            { text: '第2章 账号注册与合规运营', link: '/amazon/chapters/chapter-02' },
            { text: '第3章 选品与市场调研', link: '/amazon/chapters/chapter-03' },
            { text: '第4章 供应链与产品开发', link: '/amazon/chapters/chapter-04' },
            { text: '第5章 Listing打造与优化', link: '/amazon/chapters/chapter-05' },
            { text: '第6章 广告与流量运营', link: '/amazon/chapters/chapter-06' },
            { text: '第7章 物流与仓储管理', link: '/amazon/chapters/chapter-07' },
            { text: '第8章 运营数据分析与优化', link: '/amazon/chapters/chapter-08' },
            { text: '第9章 客户服务与评价管理', link: '/amazon/chapters/chapter-09' },
            { text: '第10章 品牌打造与进阶策略', link: '/amazon/chapters/chapter-10' },
            { text: '每日运营工作清单', link: '/amazon/daily/operation_daily_report' },
            { text: '附录', collapsed: true, items: [
              { text: '常见问题 FAQ', link: '/amazon/appendix/faq' },
              { text: '术语表', link: '/amazon/appendix/glossary' },
              { text: '准备清单', link: '/amazon/appendix/prep-checklist' },
              { text: '反馈表单', link: '/amazon/appendix/feedback' },
            ]},
            { text: '模板', collapsed: true, items: [
              { text: '周度广告报告模板', link: '/amazon/templates/ad_weekly_report_template' },
              { text: '竞品分析模板', link: '/amazon/templates/competitor_analysis_template' },
              { text: '利润计算模板', link: '/amazon/templates/profit_calculation_template' },
              { text: '供应商评估模板', link: '/amazon/templates/supplier_evaluation_template' },
            ]},
          ],
        },
      ],
      '/super-opc/': [
        {
          text: '打造AI超级个体',
          items: [
            { text: '课程简介', link: '/super-opc/' },
            { text: '第 1 章 AI 编程新范式', link: '/super-opc/chapters/01-ai-programming-paradigm' },
            { text: '第 2 章 AI 开发兵器库', link: '/super-opc/chapters/02-ai-dev-tools' },
            { text: '第 3 章 AI 产品流水线', link: '/super-opc/chapters/03-ai-product-pipeline' },
            { text: '第 4 章 实战：第一个 Web 产品', link: '/super-opc/chapters/04-build-first-web-product' },
            { text: '第 5 章 API 接入与部署', link: '/super-opc/chapters/05-deploy-to-production' },
            { text: '第 6 章 Git 与上下文工程', link: '/super-opc/chapters/06-git-and-context-engineering' },
            { text: '第 7 章 数据库与记忆系统', link: '/super-opc/chapters/07-database-and-memory' },
            { text: '第 8 章 Skill 体系与规范', link: '/super-opc/chapters/08-ai-engineering-skills' },
            { text: '第 9 章 小程序闪电战', link: '/super-opc/chapters/09-miniprogram-flash-war' },
            { text: '第 10 章 商业化与增长', link: '/super-opc/chapters/10-monetization-and-growth' },
          ],
        },
      ],
      '/miniprogram/': [
        {
          text: '微信小程序实战',
          items: [
            { text: '课程简介', link: '/miniprogram/zh/' },
            { text: '课程总览', link: '/miniprogram/zh/summary' },
            { text: '模块一：认识微信小程序', collapsed: true, items: [
              { text: '第 1 课：小程序市场与独立开发者优势', link: '/miniprogram/zh/modules/module-1/lesson-1' },
              { text: '第 2 课：技术架构与目录结构', link: '/miniprogram/zh/modules/module-1/lesson-2' },
              { text: '第 3 课：注册、备案与开发工具配置', link: '/miniprogram/zh/modules/module-1/lesson-3' },
            ]},
            { text: '模块二：原生小程序开发', collapsed: true, items: [
              { text: '第 4 课：第一个页面 WXML + WXSS + 数据绑定', link: '/miniprogram/zh/modules/module-2/lesson-4' },
              { text: '第 5 课：事件处理与页面跳转', link: '/miniprogram/zh/modules/module-2/lesson-5' },
              { text: '第 6 课：组件与页面生命周期', link: '/miniprogram/zh/modules/module-2/lesson-6' },
              { text: '第 7 课：网络请求、本地存储与定位 API', link: '/miniprogram/zh/modules/module-2/lesson-7' },
            ]},
            { text: '模块三：云开发', collapsed: true, items: [
              { text: '第 8 课：云开发架构与初始化', link: '/miniprogram/zh/modules/module-3/lesson-8' },
              { text: '第 9 课：云数据库 CRUD 实战', link: '/miniprogram/zh/modules/module-3/lesson-9' },
              { text: '第 10 课：云函数 — 后端逻辑 AI 实现', link: '/miniprogram/zh/modules/module-3/lesson-10' },
              { text: '第 11 课：实时数据监听与文件存储', link: '/miniprogram/zh/modules/module-3/lesson-11' },
            ]},
            { text: '模块四：用户体系', collapsed: true, items: [
              { text: '第 12 课：wx.login 与手机号授权', link: '/miniprogram/zh/modules/module-4/lesson-12' },
              { text: '第 13 课：微信支付完整流程', link: '/miniprogram/zh/modules/module-4/lesson-13' },
              { text: '第 14 课：openid / unionid 与会员系统', link: '/miniprogram/zh/modules/module-4/lesson-14' },
            ]},
            { text: '模块五：上线', collapsed: true, items: [
              { text: '第 15 课：审核策略与常见驳回处理', link: '/miniprogram/zh/modules/module-5/lesson-15' },
              { text: '第 16 课：版本发布与灰度策略', link: '/miniprogram/zh/modules/module-5/lesson-16' },
            ]},
            { text: '模块六：实战项目', collapsed: true, items: [
              { text: '项目 1：天气查询小程序', link: '/miniprogram/zh/modules/module-6/project-1' },
              { text: '项目 2：家谱管理小程序', link: '/miniprogram/zh/modules/module-6/project-2' },
              { text: '项目 3：预约咨询小程序', link: '/miniprogram/zh/modules/module-6/project-3' },
            ]},
            { text: '附录', collapsed: true, items: [
              { text: '常见问题 FAQ', link: '/miniprogram/zh/appendix/faq' },
              { text: '术语表', link: '/miniprogram/zh/appendix/glossary' },
              { text: '课前准备清单', link: '/miniprogram/zh/appendix/prep-checklist' },
            ]},
          ],
        },
      ],
      '/hello-agents/': [
        {
          text: 'Hello-Agents 从零构建智能体',
          items: [
            { text: '课程简介', link: '/hello-agents/zh/' },
            { text: '前言', link: '/hello-agents/zh/preface' },
            { text: '第一部分：智能体与语言模型基础', collapsed: true, items: [
              { text: '第一章 初识智能体', link: '/hello-agents/zh/chapter1/ch1' },
              { text: '第二章 智能体发展史', link: '/hello-agents/zh/chapter2/ch2' },
              { text: '第三章 大语言模型基础', link: '/hello-agents/zh/chapter3/ch3' },
            ]},
            { text: '第二部分：构建你的大语言模型智能体', collapsed: true, items: [
              { text: '第四章 智能体经典范式构建', link: '/hello-agents/zh/chapter4/ch4' },
              { text: '第五章 基于低代码平台的智能体搭建', link: '/hello-agents/zh/chapter5/ch5' },
              { text: '第六章 框架开发实践', link: '/hello-agents/zh/chapter6/ch6' },
              { text: '第七章 构建你的Agent框架', link: '/hello-agents/zh/chapter7/ch7' },
            ]},
            { text: '第三部分：高级知识扩展', collapsed: true, items: [
              { text: '第八章 记忆与检索', link: '/hello-agents/zh/chapter8/ch8' },
              { text: '第九章 上下文工程', link: '/hello-agents/zh/chapter9/ch9' },
              { text: '第十章 智能体通信协议', link: '/hello-agents/zh/chapter10/ch10' },
              { text: '第十一章 Agentic-RL', link: '/hello-agents/zh/chapter11/ch11' },
              { text: '第十二章 智能体性能评估', link: '/hello-agents/zh/chapter12/ch12' },
            ]},
            { text: '第四部分：综合案例进阶', collapsed: true, items: [
              { text: '第十三章 智能旅行助手', link: '/hello-agents/zh/chapter13/ch13' },
              { text: '第十四章 自动化深度研究智能体', link: '/hello-agents/zh/chapter14/ch14' },
              { text: '第十五章 构建赛博小镇', link: '/hello-agents/zh/chapter15/ch15' },
            ]},
            { text: '第五部分：毕业设计及未来展望', collapsed: true, items: [
              { text: '第十六章 毕业设计', link: '/hello-agents/zh/chapter16/ch16' },
            ]},
          ],
        },
      ],
      '/how-agentic/': [
        {
          text: 'How-Agentic 从零设计智能体',
          items: [
            { text: '课程简介', link: '/how-agentic/' },
            { text: '前言', link: '/how-agentic/zh/preface' },
            { text: '上篇：智能体基础', collapsed: true, items: [
              { text: '第 1 章 认识智能体', link: '/how-agentic/zh/part01/chapter01' },
              { text: '第 2 章 工具与执行', link: '/how-agentic/zh/part01/chapter02' },
              { text: '第 3 章 理解上下文', link: '/how-agentic/zh/part01/chapter03' },
              { text: '第 4 章 知识与记忆', link: '/how-agentic/zh/part01/chapter04' },
            ]},
            { text: '下篇：专题设计与实践', collapsed: true, items: [
              { text: '下篇导读', link: '/how-agentic/zh/part02/introduction' },
              { text: '第 5 章 智能体记忆', link: '/how-agentic/zh/part02/chapter05' },
              { text: '第 6 章 多智能体协作', link: '/how-agentic/zh/part02/chapter06' },
              { text: '第 7 章 自进化智能体', link: '/how-agentic/zh/part02/chapter07' },
              { text: '第 8 章 Agentic RL', link: '/how-agentic/zh/part02/chapter08' },
              { text: '第 9 章 具身智能体', link: '/how-agentic/zh/part02/chapter09' },
              { text: '第 10 章 Agent Infra', link: '/how-agentic/zh/part02/chapter10' },
            ]},
          ],
        },
      ],
      '/ai-comic/': [
        {
          text: 'AI 漫剧制作指南',
          items: [
            { text: '入门指南', link: '/ai-comic/zh/' },
            { text: '工具与资源', link: '/ai-comic/zh/appendix/tools' },
            { text: '常见问题', link: '/ai-comic/zh/appendix/faq' },
            { text: '课程总览', link: '/ai-comic/zh/summary' },
            { text: '模块一：认识 AI 漫剧', collapsed: true, items: [
              { text: '第 1 课：什么是 AI 漫剧', link: '/ai-comic/zh/modules/module-1/lesson-1' },
              { text: '第 2 课：制作流程总览', link: '/ai-comic/zh/modules/module-1/lesson-2' },
              { text: '第 3 课：工具选型指南', link: '/ai-comic/zh/modules/module-1/lesson-3' },
            ]},
            { text: '模块二：剧本创作', collapsed: true, items: [
              { text: '第 4 课：漫剧剧本怎么写', link: '/ai-comic/zh/modules/module-2/lesson-4' },
              { text: '第 5 课：用 AI 辅助写剧本', link: '/ai-comic/zh/modules/module-2/lesson-5' },
            ]},
            { text: '模块三：角色与画面', collapsed: true, items: [
              { text: '第 6 课：角色设定与参考图', link: '/ai-comic/zh/modules/module-3/lesson-6' },
              { text: '第 7 课：生成分镜画面', link: '/ai-comic/zh/modules/module-3/lesson-7' },
            ]},
            { text: '模块四：视频生成', collapsed: true, items: [
              { text: '第 8 课：视频生成（多图参考）', link: '/ai-comic/zh/modules/module-4/lesson-8' },
            ]},
            { text: '模块五：配音与合成', collapsed: true, items: [
              { text: '第 9 课：配音生成', link: '/ai-comic/zh/modules/module-5/lesson-9' },
              { text: '第 10 课：视频合成与后期', link: '/ai-comic/zh/modules/module-5/lesson-10' },
            ]},
            { text: '模块六：实战项目', collapsed: true, items: [
              { text: '项目一：制作第一部 AI 漫剧', link: '/ai-comic/zh/modules/module-6/project-1' },
              { text: '项目二：批量生产系列短剧', link: '/ai-comic/zh/modules/module-6/project-2' },
              { text: '项目三：批量发布与长期运营', link: '/ai-comic/zh/modules/module-6/project-3' },
              { text: '项目四：制作产品广告视频', link: '/ai-comic/zh/modules/module-6/project-4' },
            ]},
          ],
        },
      ],
      '/how-agentic/': [
        {
          text: 'How-Agentic：从零开始设计智能体',
          items: [
            { text: '课程简介', link: '/how-agentic/' },
            { text: '上篇：智能体基础', collapsed: true, items: [
              { text: '第 1 章 认识智能体', link: '/how-agentic/zh/part01/chapter01' },
              { text: '第 2 章 工具与执行', link: '/how-agentic/zh/part01/chapter02' },
              { text: '第 3 章 理解上下文', link: '/how-agentic/zh/part01/chapter03' },
              { text: '第 4 章 知识与记忆', link: '/how-agentic/zh/part01/chapter04' },
            ]},
            { text: '下篇：专题设计与实践', collapsed: true, items: [
              { text: '下篇导读', link: '/how-agentic/zh/part02/introduction' },
              { text: '第 5 章 智能体记忆', link: '/how-agentic/zh/part02/chapter05' },
              { text: '第 6 章 多智能体协作', link: '/how-agentic/zh/part02/chapter06' },
              { text: '第 7 章 自进化智能体', link: '/how-agentic/zh/part02/chapter07' },
              { text: '第 8 章 Agentic RL', link: '/how-agentic/zh/part02/chapter08' },
              { text: '第 9 章 具身智能体', link: '/how-agentic/zh/part02/chapter09' },
              { text: '第 10 章 Agent Infra', link: '/how-agentic/zh/part02/chapter10' },
            ]},
          ],
        },
      ],
      '/hello-agents/': [
        {
          text: 'Hello-Agents：从零开始构建智能体',
          items: [
            { text: '课程简介', link: '/hello-agents/' },
            { text: '第一部分：智能体基础', collapsed: true, items: [
              { text: '第 1 章 初识智能体', link: '/hello-agents/zh/chapter1/第一章%20初识智能体' },
              { text: '第 2 章 智能体发展史', link: '/hello-agents/zh/chapter2/第二章%20智能体发展史' },
              { text: '第 3 章 大语言模型基础', link: '/hello-agents/zh/chapter3/第三章%20大语言模型基础' },
            ]},
            { text: '第二部分：构建智能体', collapsed: true, items: [
              { text: '第 4 章 经典范式构建', link: '/hello-agents/zh/chapter4/第四章%20智能体经典范式构建' },
              { text: '第 5 章 低代码平台搭建', link: '/hello-agents/zh/chapter5/第五章%20基于低代码平台的智能体搭建' },
              { text: '第 6 章 框架开发实践', link: '/hello-agents/zh/chapter6/第六章%20框架开发实践' },
              { text: '第 7 章 构建你的 Agent 框架', link: '/hello-agents/zh/chapter7/第七章%20构建你的Agent框架' },
            ]},
            { text: '第三部分：高级扩展', collapsed: true, items: [
              { text: '第 8 章 记忆与检索', link: '/hello-agents/zh/chapter8/第八章%20记忆与检索' },
              { text: '第 9 章 上下文工程', link: '/hello-agents/zh/chapter9/第九章%20上下文工程' },
            ]},
          ],
        },
      ],
    },
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 qlxxkj',
    },
    search: {
      provider: 'local',
      options: {
        placeholders: ['搜索教程内容...'],
      },
    },
  },
})
