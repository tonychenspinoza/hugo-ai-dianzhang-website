/* eslint-disable @next/next/no-img-element -- vinext dev does not support next/image and these are local product captures. */
import { MobileMenu } from "./MobileMenu";
import type { CSSProperties, ReactNode } from "react";

type Locale = "zh" | "en";

const content = {
  zh: {
    nav: [
      ["产品", "#platform"],
      ["能力", "#capabilities"],
      ["生态", "#ecosystem"],
      ["架构", "#harness"],
      ["路线图", "#roadmap"],
    ],
    lang: "EN",
    langHref: "/en",
    login: "登录",
    loginHref: "/login",
    access: "申请内测",
    eyebrow: "SELLER OPERATING SYSTEM · AMAZON US",
    heroTitle: ["卖家版 Codex，", "让运营开始自动运行。"],
    heroCopy:
      "不是多一个聊天框，而是把店铺、广告、ERP、物流、知识与团队任务装进同一个 AI 经营工作台。你提出目标，AI 规划、执行、验证。",
    heroPrimary: "进入 AI 店长",
    heroSecondary: "查看产品能力",
    heroTrust: ["本地优先", "关键写入需审批", "结果回读验证"],
    heroPrompt: "把广告 ACOS 降到 22% 以内，同时保护利润与自然排名",
    heroAgent: "AI 店长正在拆解任务",
    heroSteps: ["读取广告与利润事实", "生成可审阅调价方案", "等待你批准后执行"],
    context: "LIVE STORE CONTEXT",
    browserStory: {
      eyebrow: "HUGO WEB SIDECAR · 双页面切换",
      title: "卖家后台 + 买家前台",
      seller: "Amazon 卖家后台",
      sellerMeta: "Seller Central · 网页边栏",
      buyer: "买家前台",
      buyerMeta: "Amazon.com · 网页边栏",
      sync: "同一店铺上下文",
      contextValue: "SELLER CENTRAL ↔ AMAZON.COM",
      flow: ["读取后台事实", "核验前台页面", "审批后执行"],
    },
    heroSlides: [
      ["买家前台", "AI 店长右侧直接打开 Amazon.com，核验商品、价格与前台展示", "AMAZON.COM · LIVE"],
      ["卖家后台", "同一任务中打开 Seller Central，读取经营事实并完成受控操作", "SELLER CENTRAL · LIVE"],
    ],
    platformEyebrow: "ONE COMMAND CENTER",
    platformTitle: "告别工具跳转。一个平台，接管全部经营上下文。",
    platformCopy:
      "Amazon 前台、Seller Central、广告后台、ERP 与服务商数据不再是五个孤岛。付一次平台费用，获得同一套上下文、任务与执行入口。",
    oldWay: "以前：每个工具都是一座孤岛",
    newWay: "现在：全部进入 Codex 经营侧栏",
    oldTools: ["Amazon 前台", "Seller Central", "广告后台", "领星 ERP", "跨境物流", "表格"],
    platformApps: [
      ["买家前台", "Amazon.com · 商品与价格", "buyer"],
      ["卖家后台", "Seller Central · 订单与库存", "seller"],
      ["广告后台", "Amazon Ads · ACOS 与竞价", "ads"],
      ["领星 ERP", "利润、采购与补货", "erp"],
      ["跨境物流", "头程与入仓节点", "logistics"],
      ["经营表格", "本机文档与数据", "sheet"],
    ],
    newFlow: ["目标", "计划", "审批", "执行", "验证"],
    capabilityEyebrow: "8 CORE SYSTEMS",
    capabilityTitle: "一套真正为卖家生产环境设计的 AI 系统",
    capabilityCopy: "以下画面全部来自当前后台版本。我们不只展示功能入口，更展示卖家如何从问题出发，看到分工、执行与验证结果。",
    currentUi: "当前产品界面",
    featureLabels: [
      "运营中枢",
      "Skill 生态",
      "知识大脑",
      "任务看板",
      "学习雷达",
      "3D 办公室",
      "插件与 MCP",
      "Seller Harness",
    ],
    features: {
      command: {
        index: "01",
        kicker: "卖家版 Codex",
        title: "从一句经营目标，落到每天自动运行的闭环",
        copy: "AI 把一个经营目标拆成可复用 Skill，并按每天的检查频率串联执行、审批和结果回读，形成真正持续运行的经营闭环。",
        bullets: ["目标自动拆解", "依赖与边界可见", "先观察再执行"],
        loop: [["店铺晨检", "07:00 自动读取"], ["库存预测", "识别断货风险"], ["广告优化", "生成调价提案"], ["Listing 巡检", "检查转化异常"], ["人工审批", "关键写入确认"], ["结果回读", "验证后进入明日"]],
      },
      skills: {
        index: "02",
        kicker: "SELLER SKILL ECOSYSTEM",
        title: "共建卖家 Skill 生态，让好方法被复用、被分润",
        copy: "官方、服务商和一线跨境卖家都能开发、发布与组合经营 Skill。每次调用都有版本、评价和执行证据；通过验证的好方法被更多卖家使用，创作者按规则持续分润。",
        pills: ["开发 Skill", "平台验证", "发布组合", "调用分润"],
      },
      knowledge: {
        index: "03",
        kicker: "HUGO NEURAL CORE",
        title: "从静态知识库，升级为卖家神经网络",
        copy: "把文档、Amazon 政策、ERP 事实和团队经验升级为相互关联的知识库架构。每次检索保留来源，每次执行回写结果，逐步形成理解店铺关系与经营因果的卖家大脑。",
        stats: ["117 神经元", "386 条连接", "自动路由开启"],
        nodes: ["Amazon 政策", "ERP 事实", "广告实验", "Listing 经验"],
      },
      taskboard: {
        index: "04",
        kicker: "AI TASKBOARD · AUDIT TRAIL",
        title: "任务看板，重构 AI 时代的企业管理",
        copy: "AI 的每次分析、工具调用和执行都留下可追溯记录：谁发起、调用了什么、谁审批、结果如何。员工依据 AI 调用记录接手任务，日报、周报与总体经营进度自动对齐。",
        stages: ["待安排", "准备开始", "处理中", "检查结果", "已完成"],
        journey: ["AI 发现并拆解", "负责人接手", "审批后执行", "结果与报告对齐"],
        journeyMeta: ["保留分析与调用依据", "员工、Agent 与截止时间明确", "每一步都有审批和证据", "日报周报回到总体目标"],
      },
      learning: {
        index: "05",
        kicker: "LEARNING RADAR",
        title: "你点赞收藏的内容，自动进入卖家知识闭环",
        copy: "任务看板里的学习雷达会接住抖音、视频号、公众号与团队分享，自动去重、提炼、调研并转成经营机会；核验通过后再进入知识库。",
        flow: ["点赞 / 收藏", "AI 提炼", "店铺核验", "进入知识库"],
        sources: ["微信公众号", "B 站", "抖音", "视频号", "团队分享"],
        rule: "未经来源、适用范围与店铺数据验证的内容，不会被 AI 店长引用。",
        captures: [["抖音", "已收藏", "低预算广告结构拆解"], ["视频号", "已点赞", "主图点击率提升案例"], ["公众号", "团队分享", "FBA 补货节奏方法"]],
      },
      office: {
        index: "06",
        kicker: "EMBODIED AI",
        title: "AI 团队的 3D 办公室",
        copy: "商品、广告与经营团队在同一个沉浸式空间中协作，任务、状态与成果以空间化方式持续呈现。",
        stations: ["广告席", "Listing 席", "库存席"],
        petStatus: "正在为店铺工作",
        modes: ["3D 店铺空间", "桌宠常驻", "任务状态空间化"],
      },
      ecosystem: {
        index: "07",
        kicker: "PLUGIN + MCP",
        title: "一个插件生态，连接卖家需要的一切",
        copy: "Amazon 官方、广告、领星 ERP、西柚洞察、物流、财税与本机生产力工具，以插件与 MCP 方式接入 Seller Harness。",
        connectors: ["SP-API", "Amazon Ads", "领星 ERP", "西柚洞察", "物流", "财税", "文档", "浏览器"],
      },
      harness: {
        index: "08",
        kicker: "PRODUCTION-GRADE AI",
        title: "不是套壳。是卖家生态的 Harness 架构。",
        copy: "模型负责分析与提案，Seller Harness 掌握执行边界。所有真实写入必须经过策略、审批、执行、回读与审计。",
        pipeline: ["读取", "分析", "提案", "策略", "审批", "执行", "回读"],
        proof: ["幂等执行", "权限隔离", "可撤销授权", "完整审计链"],
      },
    },
    ecosystemEyebrow: "SELLER ECOSYSTEM",
    ecosystemTitle: "工具越多，体验反而越简单。",
    ecosystemCopy:
      "插件提供数据与工具，Skill 编排经营方法，MCP 连接开放生态，Harness 负责生产级治理。你只需要面对目标和结果。",
    ecosystemCards: [
      ["插件", "连接真实经营数据与服务商能力"],
      ["Skill", "沉淀可复用、可审计的运营方法"],
      ["MCP", "让开放工具成为 AI 的受控能力"],
      ["Harness", "守住审批、权限、执行与验证边界"],
    ],
    roadmapEyebrow: "PRODUCT EVOLUTION · INTENT TO REVENUE · 2026—2028+",
    roadmapTitle: "从商品意图，到全球销售闭环",
    roadmapCopy:
      "雨果 AI 店长不是再增加一个工具，而是把卖家的商品与经营意图，编译为市场验证、供应协同、上架增长、交易履约和结果学习。让平台、ERP、广告、物流、支付与服务商从分散的中间环节，变成可调用、可比较、可验证的能力网络。",
    roadmapLoopEyebrow: "COMMERCE ORCHESTRATOR · ONE CONTINUOUS LOOP",
    roadmapLoopTitle: "一句意图，贯穿整条销售链路",
    roadmapLoopCopy: "AI 店长统一理解目标、分配任务、选择服务、控制预算并验证结果。每次销售结果都会回流知识库，成为下一轮经营决策的起点。",
    roadmapLoop: [
      ["01", "商品 / 经营意图", "卖什么 · 卖给谁 · 达成什么目标"],
      ["02", "市场与商品验证", "需求 · 竞品 · 利润 · 合规 · 供应"],
      ["03", "上架与增长", "Listing · 价格 · 广告 · 内容 · 转化"],
      ["04", "交易与履约", "订单 · 支付 · 库存 · 物流 · 售后"],
      ["05", "复盘与再学习", "验证结果 · 沉淀知识 · 持续优化"],
    ],
    roadmapOutcome: "阶段成果",
    roadmapAutonomyEyebrow: "AGENT AUTONOMY · L1—L5",
    roadmapAutonomyTitle: "自主性逐级提升，销售闭环逐步交给 AI",
    roadmapAutonomyCopy: "L1—L5 不是一次放开全部权限，而是在身份、预算、审批和结果验证的边界内，让 AI 店长从辅助判断逐步成长为受控自治的商业主体。",
    autonomyLevels: [
      ["L1", "经营助手", "理解问题 · 分析建议"],
      ["L2", "执行副驾", "拆解计划 · 审批后执行"],
      ["L3", "闭环运营", "自动运行 · 结果验证"],
      ["L4", "经营组织", "多 Agent · 多平台协同"],
      ["L5", "商业主体", "身份授权 · 交易与进化"],
    ],
    roadmapStages: [
      {
        year: "2026",
        state: "CURRENT · 核心产品期",
        phase: "AI 店长 · 卖家版 CODEX · SELLER IDE",
        title: "把经营意图，编译成可执行任务",
        copy: "以 Amazon 为第一个生产场景，把前台、卖家后台、广告、ERP、物流、知识与团队任务装进同一个 Seller Codex。卖家只提出目标，AI 负责理解上下文、规划路径和受控执行。",
        items: ["AI 店长与卖家版 Codex 工作台", "跨境电商 IDE：对话、浏览器、知识、Skill 与任务一体化", "Amazon 前后台、广告、ERP 与物流多系统协作", "从经营目标到每日自动运行的任务闭环", "Seller Harness V1：权限、审批、执行与验证"],
        autonomy: "L1 → L2",
        autonomyCopy: "经营助手 → 审批后执行",
        outcome: "从一句经营目标，走到可审批、可执行、可验证的 Amazon 经营闭环",
      },
      {
        year: "2027",
        state: "STANDARDIZE · 平台标准期",
        phase: "COMMERCE AGENT PLATFORM · SELLERBENCH",
        title: "让能力跨平台复用，并建立行业标准",
        copy: "把 Amazon 验证过的能力抽象为统一电商对象模型和 Seller Harness V2，让 Skill、数据与专业 Agent 跨平台复用；同时用 SellerBench 衡量真实经营能力、可靠性、安全性和任务成本。",
        items: ["AI 店长从 Amazon 走向多电商平台", "SellerBench：卖家 Agent 经营基准与 L1—L5 认证", "可创造、组合和交易的 Skill 经营生态", "AI 支付授权、预算审批与自动对账", "3D 办公空间与新一代人机协作入口"],
        autonomy: "L3 → L4",
        autonomyCopy: "经营闭环 → 多 Agent 组织",
        outcome: "同一经营意图可以跨平台、跨服务商运行，并由 SellerBench 持续验证真实能力",
      },
      {
        year: "2028+",
        state: "GLOBAL · 全球网络期",
        phase: "WEB 4.0 · GLOBAL AGENT NETWORK",
        title: "连接全球交易网络，完成销售闭环",
        copy: "海外 AI 店长以卖家授权的商业主体连接全球平台和服务网络。从商品洞察、供应匹配、上架增长、交易支付到履约复盘，AI 统一选择并调度最合适的能力节点。",
        items: ["海外 AI 店长与全球电商平台网络", "Web 4.0 身份、授权、预算与交易体系", "平台、供应链、物流、支付与服务商 Agent 网络", "项目代币、社区贡献与 Skill 生态激励", "跨境电商行业模型与全球开发者生态"],
        autonomy: "L5",
        autonomyCopy: "受控自治的商业 Agent 主体",
        outcome: "一个商品意图可由全球 Agent 网络协作完成，最终转化为可验证的交易、履约与复购",
      },
    ],
    closingEyebrow: "THE OPERATING SYSTEM FOR SELLERS",
    closingTitle: "从今天起，不再经营一堆工具。经营你的目标。",
    closingCopy: "雨果AI 店长正在面向 Amazon 美国站卖家开放首批内测名额。",
    closingPrimary: "申请内测",
    closingSecondary: "登录账户",
    footerLine: "AI 经营工作台 · 本地优先 · 人类最终控制",
  },
  en: {
    nav: [
      ["Product", "#platform"],
      ["Capabilities", "#capabilities"],
      ["Ecosystem", "#ecosystem"],
      ["Architecture", "#harness"],
      ["Roadmap", "#roadmap"],
    ],
    lang: "中文",
    langHref: "/",
    login: "Sign in",
    loginHref: "/en/login",
    access: "Join beta",
    eyebrow: "SELLER OPERATING SYSTEM · AMAZON US",
    heroTitle: ["Codex for sellers,", "built to run operations."],
    heroCopy:
      "Not another chat box. One AI workspace for your storefront, ads, ERP, logistics, knowledge and team tasks. Set the goal—AI plans, executes and verifies.",
    heroPrimary: "Meet your AI COO",
    heroSecondary: "Explore the system",
    heroTrust: ["Local-first", "Approval-gated writes", "Verified outcomes"],
    heroPrompt: "Bring ad ACOS below 22% while protecting margin and organic rank",
    heroAgent: "AI COO is decomposing the goal",
    heroSteps: ["Read ads and profit facts", "Draft a reviewable bid plan", "Execute after your approval"],
    context: "LIVE STORE CONTEXT",
    browserStory: {
      eyebrow: "HUGO WEB SIDECAR · TWO LIVE PAGES",
      title: "Seller backend + storefront",
      seller: "Amazon seller backend",
      sellerMeta: "Seller Central · web sidecar",
      buyer: "Buyer storefront",
      buyerMeta: "Amazon.com · web sidecar",
      sync: "One store context",
      contextValue: "SELLER CENTRAL ↔ AMAZON.COM",
      flow: ["Read backend facts", "Verify storefront", "Execute after approval"],
    },
    heroSlides: [
      ["Buyer storefront", "Open Amazon.com beside the AI COO to verify product, price and customer-facing state", "AMAZON.COM · LIVE"],
      ["Seller backend", "Open Seller Central in the same task to read operating facts and take controlled action", "SELLER CENTRAL · LIVE"],
    ],
    platformEyebrow: "ONE COMMAND CENTER",
    platformTitle: "Stop switching tools. Run every operation from one place.",
    platformCopy:
      "Your storefront, Seller Central, ads console, ERP and providers no longer live in separate islands. One subscription brings context, tasks and execution into a single operating system.",
    oldWay: "Before: every tool was an island",
    newWay: "Now: every surface lives in the Codex sidecar",
    oldTools: ["Amazon Storefront", "Seller Central", "Ads Console", "Lingxing ERP", "Logistics", "Sheets"],
    platformApps: [
      ["Buyer storefront", "Amazon.com · listing & price", "buyer"],
      ["Seller backend", "Seller Central · orders & stock", "seller"],
      ["Ads console", "Amazon Ads · ACOS & bids", "ads"],
      ["Lingxing ERP", "Profit, purchase & replenishment", "erp"],
      ["Logistics", "Freight and inbound milestones", "logistics"],
      ["Operating sheets", "Local docs and data", "sheet"],
    ],
    newFlow: ["Goal", "Plan", "Approve", "Execute", "Verify"],
    capabilityEyebrow: "8 CORE SYSTEMS",
    capabilityTitle: "A real AI system for seller production environments",
    capabilityCopy: "Every screen below comes from the current product. We show not just where features live, but how a seller moves from a problem to ownership, execution and verified results.",
    currentUi: "Current product UI",
    featureLabels: [
      "Ops cockpit",
      "Skill ecosystem",
      "Knowledge brain",
      "Task board",
      "Learning radar",
      "3D office",
      "Plugins & MCP",
      "Seller Harness",
    ],
    features: {
      command: {
        index: "01",
        kicker: "CODEX FOR SELLERS",
        title: "Turn one operating goal into a loop that runs every day",
        copy: "AI decomposes one operating goal into reusable Skills, then schedules reading, approval, execution and read-back as a loop that runs every day.",
        bullets: ["Goal decomposition", "Visible dependencies", "Observe before execute"],
        loop: [["Store check", "Read at 07:00"], ["Stock forecast", "Detect stockout risk"], ["Ad optimization", "Prepare bid proposal"], ["Listing audit", "Check conversion shifts"], ["Human approval", "Confirm critical writes"], ["Read-back", "Verify for tomorrow"]],
      },
      skills: {
        index: "02",
        kicker: "SELLER SKILL ECOSYSTEM",
        title: "Build the Seller Skill ecosystem—and share in its value",
        copy: "Operators, partners and service providers can build, publish and combine operating Skills. Every run carries a version, rating and execution proof; verified methods reach more sellers while creators earn from usage.",
        pills: ["Build", "Validate", "Publish", "Earn"],
      },
      knowledge: {
        index: "03",
        kicker: "HUGO NEURAL CORE",
        title: "Upgrade static knowledge into a seller neural network",
        copy: "Documents, Amazon policy, ERP facts and team experience become an interconnected knowledge architecture. Every retrieval keeps its source and every execution writes back outcomes, building a brain that understands store relationships and operating cause-and-effect.",
        stats: ["117 neurons", "386 synapses", "Auto-routing on"],
        nodes: ["Amazon policy", "ERP facts", "Ad experiments", "Listing lessons"],
      },
      taskboard: {
        index: "04",
        kicker: "AI TASKBOARD · AUDIT TRAIL",
        title: "The task board for managing an AI-native company",
        copy: "Every analysis, tool call and action leaves a trace: who initiated it, what AI invoked, who approved it and what changed. Employees take over from the AI record while daily and weekly reports stay aligned with company goals.",
        stages: ["Triage", "Ready", "Working", "Verify", "Done"],
        journey: ["AI detects and decomposes", "Owner takes over", "Approve and execute", "Align results and reports"],
        journeyMeta: ["Analysis and calls retained", "Human, agent and due date clear", "Approval and evidence at each step", "Daily and weekly reports map to goals"],
      },
      learning: {
        index: "05",
        kicker: "LEARNING RADAR",
        title: "Turn every like and save into a seller learning loop",
        copy: "Learning Radar inside the task board catches Douyin, Channels, WeChat and team shares, then deduplicates, distills, researches and turns them into operating opportunities before verified knowledge.",
        flow: ["Like / Save", "AI distills", "Store check", "Knowledge"],
        sources: ["WeChat", "Bilibili", "Douyin", "Channels", "Team shares"],
        rule: "Content without verified sources, scope and store evidence is never cited by the AI COO.",
        captures: [["Douyin", "Saved", "Low-budget ad structure"], ["Channels", "Liked", "Main image CTR case"], ["WeChat", "Team share", "FBA replenishment cadence"]],
      },
      office: {
        index: "06",
        kicker: "EMBODIED AI",
        title: "Your AI team's 3D office",
        copy: "Product, advertising and operations specialists work together in one immersive space where tasks, states and outcomes stay spatially visible.",
        stations: ["Ads desk", "Listing desk", "Inventory desk"],
        petStatus: "Working on your store",
        modes: ["3D store space", "Always-on companion", "Spatial task states"],
      },
      ecosystem: {
        index: "07",
        kicker: "PLUGIN + MCP",
        title: "One plugin ecosystem for every seller tool",
        copy: "Amazon, Ads, Lingxing ERP, Insights, logistics, tax and local productivity tools connect to Seller Harness through plugins and MCP.",
        connectors: ["SP-API", "Amazon Ads", "Lingxing ERP", "Insights", "Logistics", "Tax", "Docs", "Browser"],
      },
      harness: {
        index: "08",
        kicker: "PRODUCTION-GRADE AI",
        title: "Not a wrapper. A Harness for the seller ecosystem.",
        copy: "Models analyze and propose. Seller Harness owns execution boundaries. Every real write passes policy, approval, execution, read-back verification and audit.",
        pipeline: ["Read", "Analyze", "Prepare", "Policy", "Approve", "Execute", "Verify"],
        proof: ["Idempotent", "Isolated credentials", "Revocable grants", "End-to-end audit"],
      },
    },
    ecosystemEyebrow: "SELLER ECOSYSTEM",
    ecosystemTitle: "More connected tools. A simpler experience.",
    ecosystemCopy:
      "Plugins bring data and providers. Skills encode playbooks. MCP opens the ecosystem. Harness provides production-grade governance. You stay focused on goals and outcomes.",
    ecosystemCards: [
      ["Plugins", "Connect real operating data and services"],
      ["Skills", "Encode reusable, auditable playbooks"],
      ["MCP", "Give AI controlled access to open tools"],
      ["Harness", "Govern permission, approval and verification"],
    ],
    roadmapEyebrow: "PRODUCT EVOLUTION · INTENT TO REVENUE · 2026—2028+",
    roadmapTitle: "From product intent to a global sales loop",
    roadmapCopy:
      "Hugo AI does not add another tool. It compiles product and operating intent into market validation, supply coordination, launch, growth, transactions, fulfillment and learning—turning platforms and service providers from fragmented intermediaries into callable, comparable and verifiable capabilities.",
    roadmapLoopEyebrow: "COMMERCE ORCHESTRATOR · ONE CONTINUOUS LOOP",
    roadmapLoopTitle: "One intent across the entire sales journey",
    roadmapLoopCopy: "The AI COO understands the goal, assigns work, selects services, controls budget and verifies outcomes. Every result returns to the knowledge base and improves the next operating cycle.",
    roadmapLoop: [
      ["01", "Product / operating intent", "What to sell · who to serve · target outcome"],
      ["02", "Market and product validation", "Demand · competition · margin · compliance · supply"],
      ["03", "Launch and growth", "Listing · pricing · ads · content · conversion"],
      ["04", "Transaction and fulfillment", "Orders · payments · inventory · logistics · service"],
      ["05", "Review and relearn", "Verify · retain knowledge · continuously improve"],
    ],
    roadmapOutcome: "Stage outcome",
    roadmapAutonomyEyebrow: "AGENT AUTONOMY · L1—L5",
    roadmapAutonomyTitle: "Autonomy rises one level at a time as AI takes on more of the sales loop",
    roadmapAutonomyCopy: "L1–L5 does not unlock every permission at once. Identity, budget, approval and outcome verification let the AI COO grow from decision support into bounded commercial agency.",
    autonomyLevels: [
      ["L1", "Operating assistant", "Understand · Recommend"],
      ["L2", "Execution copilot", "Plan · Execute after approval"],
      ["L3", "Loop operator", "Run · Verify outcomes"],
      ["L4", "Agent organization", "Multi-agent · Multi-platform"],
      ["L5", "Commercial entity", "Identity · Transact · Evolve"],
    ],
    roadmapStages: [
      {
        year: "2026",
        state: "CURRENT · CORE PRODUCT",
        phase: "AI COO · CODEX FOR SELLERS · SELLER IDE",
        title: "Compile operating intent into executable work",
        copy: "Use Amazon as the first production environment and bring storefront, Seller Central, ads, ERP, logistics, knowledge and team work into one Seller Codex. Sellers state the goal; AI builds the path and executes within approval boundaries.",
        items: ["AI COO and Codex-for-sellers workspace", "Cross-border IDE for chat, browser, knowledge, Skills and tasks", "Amazon storefront, backend, ads, ERP and logistics collaboration", "Daily operating loops generated from a business goal", "Seller Harness V1 for permission, approval, execution and verification"],
        autonomy: "L1 → L2",
        autonomyCopy: "Operating assistant → approved execution",
        outcome: "One operating goal becomes an approvable, executable and verifiable Amazon operating loop",
      },
      {
        year: "2027",
        state: "STANDARDIZE · PLATFORM",
        phase: "COMMERCE AGENT PLATFORM · SELLERBENCH",
        title: "Reuse capability across platforms and establish the standard",
        copy: "Abstract proven Amazon capabilities into a unified commerce object model and Seller Harness V2 so Skills, data and specialist agents can move across marketplaces. SellerBench measures real operating ability, reliability, safety and cost.",
        items: ["AI COO expands from Amazon to multiple commerce platforms", "SellerBench for seller-agent evaluation and L1–L5 certification", "A composable and tradable Skill operating ecosystem", "Agent payments with budget approval and reconciliation", "3D workspace and a new human–AI collaboration interface"],
        autonomy: "L3 → L4",
        autonomyCopy: "Operating loops → multi-agent organization",
        outcome: "One operating intent runs across platforms and providers, continuously verified by SellerBench",
      },
      {
        year: "2028+",
        state: "GLOBAL · NETWORK",
        phase: "WEB 4.0 · GLOBAL AGENT NETWORK",
        title: "Connect the global transaction network and close the sales loop",
        copy: "The international AI COO acts under seller authorization across global platforms and services. From product discovery and supply matching to launch, payment, fulfillment and review, AI selects and orchestrates the best capability for every step.",
        items: ["International AI COO and a global commerce platform network", "Web 4.0 identity, authorization, budget and transaction infrastructure", "A network of platform, supply, logistics, payment and provider agents", "Project token, community contribution and Skill incentives", "Cross-border commerce industry models and global developers"],
        autonomy: "L5",
        autonomyCopy: "A bounded autonomous commercial agent",
        outcome: "One product intent is fulfilled by a global agent network and becomes verified transactions, fulfillment and repeat growth",
      },
    ],
    closingEyebrow: "THE OPERATING SYSTEM FOR SELLERS",
    closingTitle: "Stop operating a pile of tools. Start operating toward a goal.",
    closingCopy: "Hugo AI Store Manager is opening its first private beta for Amazon US sellers.",
    closingPrimary: "Join private beta",
    closingSecondary: "Sign in",
    footerLine: "AI operating workspace · Local-first · Human in control",
  },
} as const;

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand-lockup${compact ? " is-compact" : ""}`}>
      <span className="brand-symbol" aria-hidden="true">
        <i />
        <b>H</b>
      </span>
      <span className="brand-name">
        <strong>HUGO AI</strong>
        {!compact ? <small>STORE MANAGER</small> : null}
      </span>
    </span>
  );
}

function ProductFrame({ src, alt, className = "", eager = false, children }: { src: string; alt: string; className?: string; eager?: boolean; children?: ReactNode }) {
  return (
    <div className={`product-frame ${className}`}>
      <div className="frame-bar">
        <span className="frame-dot is-orange" />
        <span className="frame-dot" />
        <span className="frame-dot" />
        <span className="frame-address">app.hugo.ai / seller-workspace</span>
        <span className="frame-live"><i />CURRENT UI</span>
      </div>
      <div className="frame-media">
        <img src={src} alt={alt} width="1440" height="900" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" />
        {children}
      </div>
    </div>
  );
}

function FullAppSidecar({ kind, isZh, children }: { kind: string; isZh: boolean; children: ReactNode }) {
  const labels: Record<string, [string, string]> = {
    ads: [isZh ? "广告后台" : "Ads console", "Amazon Ads"],
    erp: [isZh ? "领星 ERP" : "Lingxing ERP", isZh ? "利润 · 采购 · 补货" : "Margin · purchasing · stock"],
    logistics: [isZh ? "跨境物流" : "Cross-border logistics", isZh ? "头程 · 清关 · 入仓" : "Freight · customs · inbound"],
  };
  return (
    <div className={`full-app-surface is-${kind}`}>
      <img src="/product/hero-storefront-latest.png" alt="" width="1822" height="979" loading="lazy" decoding="async" />
      <aside className="full-app-sidecar">
        <header><div><span>HUGO WEB SIDECAR</span><strong>{labels[kind][0]}</strong><small>{labels[kind][1]}</small></div><b><i className="live-dot" />LIVE</b></header>
        <div className="full-app-sidecar-body">{children}</div>
      </aside>
    </div>
  );
}

function PlatformStageVisual({ kind, isZh }: { kind: string; isZh: boolean }) {
  const platformScreens: Record<string, { src: string; zh: string; en: string }> = {
    buyer: { src: "/product/platform-buyer-latest.png", zh: "雨果 AI 店长右侧打开 Amazon 买家前台", en: "Amazon storefront open inside Hugo AI" },
    seller: { src: "/product/platform-seller-latest.png", zh: "雨果 AI 店长右侧打开 Amazon 卖家后台", en: "Amazon seller site open inside Hugo AI" },
    erp: { src: "/product/platform-erp-latest.png", zh: "雨果 AI 店长右侧打开领星 ERP 经营后台", en: "Lingxing ERP operating dashboard open inside Hugo AI" },
    logistics: { src: "/product/platform-logistics-latest.png", zh: "雨果 AI 店长右侧打开九方通逊跨境物流", en: "Cross-border logistics service open inside Hugo AI" },
    sheet: { src: "/product/platform-sheet-latest.png", zh: "雨果 AI 店长右侧打开选品经营表格", en: "Product research sheet open inside Hugo AI" },
  };
  const platformScreen = platformScreens[kind];

  if (platformScreen) {
    return (
      <img
        className="platform-real-screen"
        src={platformScreen.src}
        alt={isZh ? platformScreen.zh : platformScreen.en}
        width="1822"
        height="979"
        loading="lazy"
        decoding="async"
      />
    );
  }

  if (kind === "ads") {
    return (
      <FullAppSidecar kind="ads" isZh={isZh}><div className="suite-screen suite-ads">
        <header><div><small>AMAZON ADS</small><strong>{isZh ? "广告经营驾驶舱" : "Advertising cockpit"}</strong></div><span><i className="live-dot" />SYNCED · 2 MIN AGO</span></header>
        <div className="suite-metrics">
          {[["ACOS", "22.8%", "−3.4%"], [isZh ? "广告销售额" : "Ad sales", "$38,420", "+12.6%"], [isZh ? "广告利润" : "Ad profit", "$9,860", "+18.2%"], [isZh ? "待审批" : "Approvals", "3", isZh ? "需要卖家确认" : "Seller review"]].map(([label, value, delta], index) => <span key={label} className={index === 0 ? "is-accent" : ""}><small>{label}</small><strong>{value}</strong><em>{delta}</em></span>)}
        </div>
        <div className="suite-body">
          <section className="suite-chart-panel"><header><strong>{isZh ? "ACOS 与利润趋势" : "ACOS and profit trend"}</strong><small>LAST 14 DAYS</small></header><div className="large-bar-chart">{[42,56,48,68,61,73,58,82,66,78,88,72,92,84].map((height, index) => <i key={index} style={{ height: `${height}%` }} className={index > 10 ? "is-hot" : ""} />)}</div><div className="chart-legend"><span><i />ACOS</span><span><i />{isZh ? "利润" : "PROFIT"}</span></div></section>
          <section className="suite-action-panel"><header><span className="mini-brand">H</span><div><small>AI OPPORTUNITY</small><strong>{isZh ? "3 个广告动作等待审阅" : "3 ad actions ready for review"}</strong></div></header>{[[isZh ? "降低高耗低转化关键词竞价" : "Lower bids on costly low-CVR terms", "$620"], [isZh ? "把预算移向高利润活动" : "Shift budget to high-margin campaigns", "$1.2K"], [isZh ? "保护自然排名核心词" : "Protect organic rank terms", "8 ASIN"]].map(([title, impact], index) => <div key={title}><span>0{index + 1}</span><strong>{title}</strong><em>{impact}</em></div>)}</section>
        </div>
      </div></FullAppSidecar>
    );
  }

  if (kind === "erp") {
    return (
      <FullAppSidecar kind="erp" isZh={isZh}><div className="suite-screen suite-erp">
        <header><div><small>LINGXING ERP</small><strong>{isZh ? "利润 · 采购 · 补货" : "Margin · purchasing · replenishment"}</strong></div><span><i className="live-dot" />LIVE LEDGER</span></header>
        <div className="suite-metrics">{[[isZh ? "今日销售额" : "Revenue", "$12,840", "+8.4%"], [isZh ? "净利润" : "Net profit", "$3,260", "25.4%"], [isZh ? "库存金额" : "Inventory value", "$84,600", "1,248 units"], [isZh ? "补货建议" : "Replenishment", "6 SKU", isZh ? "2 项紧急" : "2 urgent"]].map(([label, value, delta], index) => <span key={label} className={index === 3 ? "is-accent" : ""}><small>{label}</small><strong>{value}</strong><em>{delta}</em></span>)}</div>
        <div className="erp-table"><header><span>SKU / ASIN</span><span>{isZh ? "可售" : "Stock"}</span><span>{isZh ? "库存天数" : "Days"}</span><span>{isZh ? "毛利" : "Margin"}</span><span>{isZh ? "AI 建议" : "AI action"}</span></header>{[["HUGO-102 · B0C6…", "326", "34", "31%", isZh ? "保持" : "Hold"], ["HUGO-208 · B0D2…", "84", "9", "24%", isZh ? "立即补货" : "Replenish"], ["HUGO-306 · B09K…", "219", "21", "38%", isZh ? "增加广告" : "Scale ads"], ["HUGO-418 · B0BB…", "42", "6", "19%", isZh ? "利润预警" : "Margin alert"]].map((row, index) => <div key={row[0]} className={index === 1 || index === 3 ? "is-alert" : ""}>{row.map((cell, cellIndex) => <span key={cellIndex}>{cell}</span>)}</div>)}</div>
      </div></FullAppSidecar>
    );
  }

  if (kind === "logistics") {
    return (
      <FullAppSidecar kind="logistics" isZh={isZh}><div className="suite-screen suite-logistics">
        <header><div><small>GLOBAL LOGISTICS</small><strong>{isZh ? "跨境履约控制塔" : "Cross-border fulfillment tower"}</strong></div><span><i className="live-dot" />4 SHIPMENTS LIVE</span></header>
        <div className="logistics-route"><div className="route-line" />{[["01", isZh ? "工厂出库" : "Factory", "SHENZHEN"], ["02", isZh ? "装船离港" : "Departed", "YANTIAN"], ["03", isZh ? "海上运输" : "In transit", "PACIFIC"], ["04", isZh ? "到港清关" : "Customs", "LOS ANGELES"], ["05", isZh ? "FBA 入仓" : "FBA inbound", "ONT8"]].map(([num, title, meta], index) => <span key={num} className={index < 3 ? "is-done" : index === 3 ? "is-current" : ""}><i>{index < 3 ? "✓" : num}</i><strong>{title}</strong><small>{meta}</small></span>)}</div>
        <div className="shipment-list"><header><span>{isZh ? "运输批次" : "Shipment"}</span><span>{isZh ? "状态" : "Status"}</span><span>ETA</span><span>{isZh ? "风险" : "Risk"}</span></header>{[["FBA-0901 · 1,200 units", isZh ? "海上运输" : "In transit", "4 days", isZh ? "正常" : "Normal"], ["FBA-0904 · 860 units", isZh ? "等待清关" : "Customs", "2 days", isZh ? "文件待核" : "Docs review"], ["FBA-0912 · 420 units", isZh ? "工厂备货" : "Factory", "12 days", isZh ? "可能延误" : "Delay risk"]].map((row, index) => <div key={row[0]} className={index > 0 ? "is-alert" : ""}>{row.map((cell) => <span key={cell}>{cell}</span>)}</div>)}</div>
      </div></FullAppSidecar>
    );
  }

  return (
    <div className="suite-screen suite-sheet">
      <header><div><small>LOCAL WORKSPACE</small><strong>{isZh ? "经营表格 · 本机协作" : "Operating sheets · local workspace"}</strong></div><span><i className="live-dot" />AUTO-SAVED</span></header>
      <div className="sheet-formula"><span>fx</span><code>=AI_SELLER(&quot;profit_risk&quot;, A2:H28)</code><b>{isZh ? "已连接店铺事实" : "Store facts connected"}</b></div>
      <div className="large-sheet-grid"><header>{["SKU", "Sessions", "CVR", "Sales", "Ad spend", "ACOS", "Margin", "AI status"].map((item) => <span key={item}>{item}</span>)}</header>{[["H-102", "3,842", "14.2%", "$8,240", "$1,420", "17.2%", "31%", "HEALTHY"], ["H-208", "2,106", "8.1%", "$3,620", "$1,184", "32.7%", "24%", "REVIEW"], ["H-306", "4,762", "16.8%", "$12,980", "$2,440", "18.8%", "38%", "SCALE"], ["H-418", "1,288", "6.4%", "$1,420", "$820", "57.7%", "19%", "RISK"]].map((row, index) => <div key={row[0]} className={index === 1 || index === 3 ? "is-alert" : ""}>{row.map((cell) => <span key={cell}>{cell}</span>)}</div>)}</div>
      <div className="sheet-ai-note"><span className="mini-brand">H</span><p><strong>{isZh ? "AI 已标记 2 个需要处理的利润异常" : "AI found 2 margin anomalies that need action"}</strong><small>{isZh ? "生成任务后，将继续跟踪修改是否真正改善利润" : "Create tasks and keep verifying whether margin improves"}</small></p><b>{isZh ? "生成任务 →" : "Create tasks →"}</b></div>
    </div>
  );
}

function FeatureHeading({ data }: { data: { index: string; kicker: string; title: string; copy: string } }) {
  return (
    <div className="feature-heading">
      <div className="feature-number">{data.index}</div>
      <p className="eyebrow">{data.kicker}</p>
      <h3>{data.title}</h3>
      <p className="feature-copy">{data.copy}</p>
    </div>
  );
}

export function LandingPage({ locale }: { locale: Locale }) {
  const t = content[locale];
  const isZh = locale === "zh";

  return (
    <main className={isZh ? "locale-zh" : "locale-en"}>
      <header className="site-header">
        <a href="#top" aria-label={isZh ? "雨果AI 店长首页" : "Hugo AI home"}>
          <Brand />
        </a>
        <nav className="desktop-nav" aria-label={isZh ? "主导航" : "Primary navigation"}>
          {t.nav.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="language-link" href={t.langHref}>{t.lang}</a>
          <a className="login-link" href={t.loginHref}>{t.login}</a>
          <a className="header-cta" href="#access">{t.access}<span aria-hidden="true">↗</span></a>
        </div>
        <MobileMenu links={t.nav} login={{ label: t.login, href: t.loginHref }} language={{ label: t.lang, href: t.langHref }} />
      </header>

      <section className="hero" id="top">
        <div className="hero-aurora" aria-hidden="true"><i /><i /><i /></div>
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span />{t.eyebrow}</p>
          <h1>{t.heroTitle[0]}<br /><em>{t.heroTitle[1]}</em></h1>
          <p className="hero-copy">{t.heroCopy}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#access">{t.heroPrimary}<span>↗</span></a>
            <a className="button button-ghost" href="#capabilities">{t.heroSecondary}<span>↓</span></a>
          </div>
          <div className="hero-trust">
            {t.heroTrust.map((item) => <span key={item}><i aria-hidden="true">✓</i>{item}</span>)}
          </div>
        </div>

        <div className="hero-stage" aria-label={isZh ? "雨果AI 店长产品预览" : "Hugo AI product preview"}>
          <div className="hero-orbit orbit-one" aria-hidden="true" />
          <div className="hero-orbit orbit-two" aria-hidden="true" />
          <div className="context-chip"><span className="live-dot" />{t.context}<strong>{t.browserStory.contextValue}</strong></div>
          <div className="hero-live-carousel" aria-label={t.browserStory.title}>
            <input className="hero-live-radio hero-live-storefront" type="radio" name={`hero-live-${locale}`} id={`hero-live-storefront-${locale}`} defaultChecked />
            <input className="hero-live-radio hero-live-seller" type="radio" name={`hero-live-${locale}`} id={`hero-live-seller-${locale}`} />
            <div className="hero-live-window">
              <div className="hero-live-viewport">
                <div className="hero-live-track">
                  {["storefront", "seller"].map((kind, index) => <article key={kind} className={`hero-live-slide is-${kind}`}>
                    <img src={index === 0 ? "/product/hero-storefront-latest.png" : "/product/hero-seller-latest.png"} alt={t.heroSlides[index][0]} width="1822" height="979" loading="eager" fetchPriority={index === 0 ? "high" : "auto"} decoding="async" />
                  </article>)}
                </div>
              </div>
            </div>
            <div className="hero-slide-controls" role="tablist" aria-label={isZh ? "切换两张完整产品图" : "Switch full product views"}>
              <label htmlFor={`hero-live-storefront-${locale}`} aria-label={t.heroSlides[0][0]}><i>01</i><span>{t.heroSlides[0][0]}</span></label>
              <label htmlFor={`hero-live-seller-${locale}`} aria-label={t.heroSlides[1][0]}><i>02</i><span>{t.heroSlides[1][0]}</span></label>
            </div>
          </div>
          <div className="agent-float-card">
            <div className="agent-card-head"><span className="mini-brand">H</span><div><strong>{t.heroAgent}</strong><small>Agent run · 03:42</small></div><i className="agent-pulse" /></div>
            <p>“{t.heroPrompt}”</p>
            <div className="agent-steps">
              {t.heroSteps.map((step, index) => <span key={step} className={index === 0 ? "is-running" : ""}><i>{index === 0 ? "↻" : index + 1}</i>{step}</span>)}
            </div>
          </div>
          <div className="result-float-card"><span>SELLER ACTION</span><strong>{isZh ? "等待审批" : "Ready for approval"}</strong><small>{isZh ? "预计节省 $1,840 / 月" : "Projected savings $1,840 / mo"}</small></div>
        </div>
      </section>

      <section className="integration-marquee" aria-label={isZh ? "支持的卖家生态" : "Supported seller ecosystem"}>
        <div className="marquee-track">
          {[...t.oldTools, ...t.oldTools].map((tool, index) => <span key={`${tool}-${index}`}><i />{tool}</span>)}
        </div>
      </section>

      <section className="platform section-shell" id="platform">
        <div className="section-intro is-centered">
          <p className="eyebrow">{t.platformEyebrow}</p>
          <h2>{t.platformTitle}</h2>
          <p>{t.platformCopy}</p>
        </div>
        <div className="seller-sidecar-showcase">
          <div className="platform-showcase-v3">
            {t.platformApps.map(([name], index) => <input key={name} className={`platform-radio platform-radio-${index + 1}`} type="radio" name={`platform-${locale}`} id={`platform-${locale}-${index + 1}`} defaultChecked={index === 0} />)}
            <div className="platform-stage-viewport">
              <div className="platform-slide-track">
                {t.platformApps.map(([name, , kind], index) => <article key={name} className={`platform-slide platform-slide-${index + 1} is-${kind}`}>
                  <div className="platform-slide-media"><PlatformStageVisual kind={kind} isZh={isZh} /></div>
                </article>)}
              </div>
            </div>
            <div className="platform-carousel-controls" role="tablist" aria-label={isZh ? "切换六张完整产品图" : "Switch six full product views"}>
              {t.platformApps.map(([name], index) => <label key={name} htmlFor={`platform-${locale}-${index + 1}`} aria-label={name}><i>0{index + 1}</i><span>{name}</span></label>)}
            </div>
            <div className="platform-gallery-hint"><span>←</span><strong>{isZh ? "六张完整产品画面 · 雨果 AI 店长保持不变 · 右侧边栏切换经营系统" : "Six complete product views · one Hugo AI workspace · six operating systems in the right sidebar"}</strong><span>→</span></div>
          </div>
        </div>
      </section>

      <section className="capabilities" id="capabilities">
        <div className="section-shell">
          <div className="section-intro capabilities-intro">
            <p className="eyebrow">{t.capabilityEyebrow}</p>
            <h2>{t.capabilityTitle}</h2>
            <p>{t.capabilityCopy}</p>
          </div>
          <div className="feature-index" aria-label={isZh ? "八大核心系统" : "Eight core systems"}>
            {t.featureLabels.map((label, index) => <a href={`#feature-${index + 1}`} key={label}><span>0{index + 1}</span>{label}</a>)}
          </div>

          <article className="feature-block feature-command" id="feature-1">
            <FeatureHeading data={t.features.command} />
            <div className="feature-visual command-visual">
              <div className="skill-loop-canvas" aria-label={isZh ? "每日经营 Skill 闭环画布" : "Daily operating Skill loop canvas"}>
                <div className="skill-canvas-bar"><span><i /><i /><i />HUGO SKILL CANVAS</span><b><i className="live-dot" />{isZh ? "每天自动运行" : "RUNS DAILY"}</b></div>
                <div className="skill-loop-orbit orbit-a" /><div className="skill-loop-orbit orbit-b" />
                <div className="skill-loop-core"><span className="mini-brand">H</span><strong>{isZh ? "每日经营闭环" : "DAILY OPS LOOP"}</strong><small>{isZh ? "围绕利润与增长目标" : "Margin + growth objective"}</small></div>
                {t.features.command.loop.map(([name, meta], index) => <div key={name} className={`skill-loop-node node-${index + 1}`}><i>{index + 1}</i><div><strong>{name}</strong><small>{meta}</small></div><b>{index === 4 ? "!" : "✓"}</b></div>)}
                <div className="skill-loop-return"><span>↻</span><div><strong>{isZh ? "结果回读后更新明日计划" : "Read-back updates tomorrow's plan"}</strong><small>{isZh ? "证据保留 · 异常重试 · 人类最终控制" : "Evidence · retry · human control"}</small></div></div>
              </div>
            </div>
          </article>

          <div className="feature-pair">
            <article className="feature-block feature-skills" id="feature-2">
              <FeatureHeading data={t.features.skills} />
              <div className="feature-visual skill-method-visual">
                <div className="skill-method-toolbar"><span><i className="live-dot" />HUGO SELLER SKILLS</span><strong>{isZh ? "开放共建 · 调用即分润" : "BUILD · RUN · EARN"}</strong></div>
                <div className="skill-market-stats">
                  <span><small>{isZh ? "生态创作者" : "Creators"}</small><strong>42</strong></span>
                  <span><small>{isZh ? "已验证 Skill" : "Verified Skills"}</small><strong>128</strong></span>
                  <span><small>{isZh ? "本月成功调用" : "Successful runs"}</small><strong>8,640</strong></span>
                </div>
                <div className="skill-method-tabs">{t.features.skills.pills.map((item, index) => <span key={item} className={index === 0 ? "is-active" : index === 3 ? "is-create" : ""}><i>{index === 3 ? "+" : `0${index + 1}`}</i>{item}</span>)}</div>
                <div className="skill-method-screen"><img src="/product/skill-operating-analysis-latest.png" alt={t.features.skills.title} width="1822" height="979" loading="lazy" decoding="async" /><div className="skill-run-status"><span className="mini-brand">H</span><p><strong>{isZh ? "每日经营检查已完成" : "Daily operating check complete"}</strong><small>{isZh ? "7 项检查 · 2 条经营建议 · 报告已生成" : "7 checks · 2 recommendations · report created"}</small></p><b>VERIFIED</b></div></div>
                <div className="skill-method-proof">
                  <article><span>01</span><div><strong>{isZh ? "卖家开发并发布" : "Seller builds and publishes"}</strong><small>{isZh ? "把一线经营经验封装为可组合、可验证的 Skill" : "Package field experience into composable, verifiable Skills"}</small></div><b>{isZh ? "版本与评价可见" : "VERSIONED"}</b></article>
                  <article><span>02</span><div><strong>{isZh ? "成功调用后分润" : "Earn from successful runs"}</strong><small>{isZh ? "按调用、完成质量与结果验证记录贡献收益" : "Reward usage, completion quality and verified outcomes"}</small></div><b>{isZh ? "贡献可结算" : "SETTLED"}</b></article>
                </div>
              </div>
            </article>

            <article className="feature-block feature-knowledge" id="feature-3">
              <FeatureHeading data={t.features.knowledge} />
              <div className="feature-visual neural-card">
                <img src="/product/knowledge-brain-3d.png" alt={t.features.knowledge.title} width="1440" height="920" loading="lazy" decoding="async" />
                <div className="neural-space-label"><span className="live-dot" /><strong>HUGO NEURAL CORE</strong><small>{t.features.knowledge.stats[0]} · {t.features.knowledge.stats[1]}</small></div>
                <div className="neural-node-labels">{t.features.knowledge.nodes.map((item, index) => <span key={item} className={`node-${index + 1}`}><i />{item}</span>)}</div>
                <div className="neural-architecture-rail">
                  {[isZh ? "事实层" : "Facts", isZh ? "关系层" : "Relations", isZh ? "推理层" : "Reasoning", isZh ? "反馈层" : "Feedback"].map((item, index) => <span key={item}><i>0{index + 1}</i><strong>{item}</strong>{index < 3 ? <b>→</b> : null}</span>)}
                </div>
              </div>
            </article>
          </div>

          <article className="feature-block feature-taskboard" id="feature-4">
            <FeatureHeading data={t.features.taskboard} />
            <div className="task-journey" aria-label={isZh ? "从风险发现到结果验证" : "From risk detection to verification"}>
              {t.features.taskboard.journey.map((step, index) => <div key={step} className={index === 2 ? "is-active" : ""}>
                <span>0{index + 1}</span><strong>{step}</strong><small>{t.features.taskboard.journeyMeta[index]}</small>{index < 3 ? <b>→</b> : null}
              </div>)}
            </div>
            <div className="task-control-summary" aria-label={isZh ? "AI 任务审计摘要" : "AI task audit summary"}>
              <span><small>{isZh ? "AI 调用记录" : "AI call log"}</small><strong>18 {isZh ? "条可追溯" : "traceable"}</strong></span>
              <span><small>{isZh ? "审批记录" : "Approvals"}</small><strong>6 {isZh ? "项已留档" : "recorded"}</strong></span>
              <span><small>{isZh ? "本周总进度" : "Weekly progress"}</small><strong>+12%</strong></span>
              <span><small>{isZh ? "自动报告" : "Auto reports"}</small><strong>{isZh ? "日报已生成" : "Daily report ready"}</strong></span>
            </div>
            <div className="feature-visual board-visual">
              <ProductFrame src="/product/taskboard.png" alt={t.features.taskboard.title} />
              <div className="board-proof"><span className="live-dot" /><strong>{isZh ? "每一次 AI 执行都能回放" : "Every AI action can be replayed"}</strong><small>{isZh ? "调用、审批、负责人、证据与结果完整留痕" : "Calls, approvals, owners, evidence and outcomes retained"}</small></div>
            </div>
          </article>

          <article className="feature-block feature-learning" id="feature-5">
            <FeatureHeading data={t.features.learning} />
            <div className="feature-visual learning-visual">
              <div className="learning-taskboard-ui">
                <div className="learning-board-nav"><strong>{isZh ? "任务看板" : "Task board"}</strong><span>{isZh ? "今日经营" : "Today"}</span><span>{isZh ? "全部任务" : "All tasks"}</span><span className="is-active">◎ {isZh ? "学习雷达" : "Learning radar"}</span><b><i className="live-dot" />AI {isZh ? "自动整理中" : "ORGANIZING"}</b></div>
                <div className="learning-board-head"><div><span>{isZh ? "兴趣信号 → 店铺机会 → 经营任务 → 已验证知识" : "INTEREST → OPPORTUNITY → TASK → VERIFIED KNOWLEDGE"}</span><strong>{isZh ? "经营学习雷达" : "Operating Learning Radar"}</strong></div><em>+ {isZh ? "收集内容" : "Capture"}</em></div>
                <div className="learning-board-metrics">{[[isZh ? "内容收集" : "Captured", "128"], [isZh ? "今日机会" : "Opportunities", "12"], [isZh ? "调研中" : "Researching", "6"], [isZh ? "已转知识" : "Verified", "34"]].map(([label, value], index) => <span key={label} className={index === 1 ? "is-hot" : ""}><small>{label}</small><strong>{value}</strong></span>)}</div>
                <div className="learning-board-pipeline">
                  <section className="learning-capture-feed"><header><span>01</span><strong>{isZh ? "点赞与收藏自动进入" : "Likes and saves arrive"}</strong></header>{t.features.learning.captures.map(([platform, action, title], index) => <article key={title}><div className={`learning-video-thumb is-${index + 1}`}><span>▶</span><b>{platform}</b></div><div><small>{action}</small><strong>{title}</strong><em>{isZh ? "已去重 · 待提炼" : "Deduped · queued"}</em></div></article>)}</section>
                  <div className="learning-pipeline-arrow"><span>→</span><small>AI</small></div>
                  <section className="learning-opportunity-card"><header><span>02</span><strong>{isZh ? "转译为店铺机会" : "Translate to store opportunity"}</strong></header><div className="opportunity-score"><strong>86</strong><span>{isZh ? "机会分" : "score"}</span></div><h4>{isZh ? "低预算广告结构可用于当前新品" : "Low-budget ad structure fits this launch"}</h4><p>{isZh ? "已结合 ACOS、毛利与新品阶段，建议继续核验 3 个关键主张。" : "Checked against ACOS, margin and launch stage; verify three claims next."}</p><div><span>广告优化</span><span>新品期</span><span>需核验</span></div></section>
                  <div className="learning-pipeline-arrow"><span>→</span><small>{isZh ? "复核" : "REVIEW"}</small></div>
                  <section className="learning-knowledge-result"><header><span>03</span><strong>{isZh ? "进入知识库" : "Enter knowledge"}</strong></header><div className="knowledge-result-orb"><i /><i /><span>✓</span></div><strong>{isZh ? "新品广告冷启动方法" : "Launch ad cold-start method"}</strong><small>{isZh ? "来源、适用范围与店铺证据已保留" : "Sources, scope and store evidence retained"}</small><b>{isZh ? "负责人已批准" : "OWNER APPROVED"}</b></section>
                </div>
                <div className="learning-guardrail"><span>✓</span><p><strong>{isZh ? "收藏不等于知识" : "A save is not knowledge"}</strong><small>{t.features.learning.rule}</small></p></div>
              </div>
            </div>
          </article>

          <div className="feature-pair is-lower">
            <article className="feature-block feature-office" id="feature-6">
              <FeatureHeading data={t.features.office} />
              <div className="feature-visual office-visual">
                <img className="office-world-only" src="/product/office-3d.png" alt={t.features.office.title} width="1440" height="920" loading="lazy" decoding="async" />
              </div>
            </article>

            <article className="feature-block feature-plugins" id="feature-7">
              <FeatureHeading data={t.features.ecosystem} />
              <div className="feature-visual plugin-visual">
                <div className="plugin-orbit orbit-one" /><div className="plugin-orbit orbit-two" />
                <div className="plugin-ecosystem-core"><span className="mini-brand">H</span><strong>SELLER MCP HUB</strong><small>{isZh ? "统一连接与权限治理" : "Connections + governance"}</small><b><i className="live-dot" />8 CONNECTORS</b></div>
                <div className="plugin-ecosystem-nodes">
                  {t.features.ecosystem.connectors.map((item, index) => <span key={item} className={`node-${index + 1}`} style={{ "--i": index } as CSSProperties}><i>{item.charAt(0)}</i><strong>{item}</strong><small>{index < 4 ? (isZh ? "已连接" : "Connected") : (isZh ? "可接入" : "Available")}</small><b>{index < 4 ? "✓" : "+"}</b></span>)}
                </div>
                <div className="plugin-protocol-strip"><span>PLUGIN</span><i>→</i><span>MCP</span><i>→</i><span>SELLER HARNESS</span></div>
              </div>
            </article>
          </div>

          <article className="feature-block feature-harness" id="feature-8">
            <FeatureHeading data={t.features.harness} />
            <div className="feature-visual harness-visual" id="harness">
              <div className="harness-grid" aria-hidden="true" />
              <div className="harness-topline"><span className="live-dot" />SELLER ACTION PIPELINE <b>PROTECTED</b></div>
              <div className="harness-pipeline">
                {t.features.harness.pipeline.map((item, index) => <div key={item} className={index === 4 ? "is-gate" : index === 6 ? "is-verified" : ""}><i>{["↘", "✦", "◇", "⌁", "✓", "↗", "●"][index]}</i><span>0{index + 1}</span><strong>{item}</strong>{index < 6 ? <b>→</b> : null}</div>)}
              </div>
              <div className="harness-proof">{t.features.harness.proof.map((item) => <span key={item}><i>✓</i>{item}</span>)}</div>
              <div className="harness-console"><span>action_id</span><code>seller_8f21c</code><span>policy</span><code>external-write.v3</code><span>receipt</span><code className="is-green">verified_by_readback</code></div>
            </div>
          </article>
        </div>
      </section>

      <section className="ecosystem" id="ecosystem">
        <div className="section-shell ecosystem-grid">
          <div className="ecosystem-copy">
            <p className="eyebrow">{t.ecosystemEyebrow}</p>
            <h2>{t.ecosystemTitle}</h2>
            <p>{t.ecosystemCopy}</p>
          </div>
          <div className="ecosystem-model">
            <div className="ecosystem-core"><span className="brand-symbol"><i /><b>H</b></span><strong>HUGO AI</strong><small>SELLER OS</small></div>
            {t.ecosystemCards.map(([title, copy], index) => <article key={title} className={`eco-card eco-${index + 1}`}><span>0{index + 1}</span><div><strong>{title}</strong><small>{copy}</small></div></article>)}
            <i className="eco-line line-1" /><i className="eco-line line-2" /><i className="eco-line line-3" /><i className="eco-line line-4" />
          </div>
        </div>
      </section>

      <section className="roadmap" id="roadmap">
        <div className="roadmap-grid" aria-hidden="true" />
        <div className="roadmap-glow" aria-hidden="true"><i /><i /><i /></div>
        <div className="section-shell roadmap-inner">
          <div className="roadmap-intro">
            <p className="eyebrow">{t.roadmapEyebrow}</p>
            <h2>{t.roadmapTitle}</h2>
            <p>{t.roadmapCopy}</p>
          </div>
          <div className="roadmap-loop">
            <div className="roadmap-loop-heading">
              <div><p className="eyebrow">{t.roadmapLoopEyebrow}</p><h3>{t.roadmapLoopTitle}</h3></div>
              <p>{t.roadmapLoopCopy}</p>
            </div>
            <div className="roadmap-loop-track">
              {t.roadmapLoop.map(([index, title, copy], itemIndex) => (
                <article key={title} className={`roadmap-loop-step loop-step-${itemIndex + 1}`}>
                  <header><span>{index}</span><i>{itemIndex < t.roadmapLoop.length - 1 ? "→" : "↻"}</i></header>
                  <strong>{title}</strong>
                  <small>{copy}</small>
                </article>
              ))}
            </div>
            <div className="roadmap-orchestrator">
              <span className="brand-symbol"><i /><b>H</b></span>
              <p><strong>HUGO AI · COMMERCE ORCHESTRATOR</strong><small>{isZh ? "统一调度：电商平台 · ERP · 广告 · 供应链 · 物流 · 支付 · 服务商" : "Orchestrating platforms · ERP · ads · supply · logistics · payments · providers"}</small></p>
              <b>INTENT → REVENUE → LEARNING</b>
            </div>
          </div>
          <div className="roadmap-axis" aria-hidden="true">
            {t.roadmapStages.map((stage, index) => (
              <span key={stage.year} className={index === 0 ? "is-current" : ""}>
                <i>{index === 0 ? "●" : "○"}</i><b>{stage.year}</b>
              </span>
            ))}
          </div>
          <div className="roadmap-stages">
            {t.roadmapStages.map((stage, index) => (
              <article key={stage.year} className={`roadmap-stage stage-${index + 1}${index === 0 ? " is-current" : ""}`}>
                <header>
                  <strong>{stage.year}</strong>
                  <span><i />{stage.state}</span>
                </header>
                <p className="roadmap-phase">{stage.phase}</p>
                <div className="roadmap-autonomy-badge"><span>{stage.autonomy}</span><strong>{stage.autonomyCopy}</strong></div>
                <h3>{stage.title}</h3>
                <p className="roadmap-stage-copy">{stage.copy}</p>
                <ol>
                  {stage.items.map((item, itemIndex) => <li key={item} className={item.includes("SellerBench") ? "is-benchmark" : ""}><span>0{itemIndex + 1}</span>{item}</li>)}
                </ol>
                <footer>
                  <span>{t.roadmapOutcome}</span>
                  <strong>{stage.outcome}</strong>
                </footer>
              </article>
            ))}
          </div>
          <div className="autonomy-system">
            <div className="autonomy-heading">
              <div><p className="eyebrow">{t.roadmapAutonomyEyebrow}</p><h3>{t.roadmapAutonomyTitle}</h3></div>
              <p>{t.roadmapAutonomyCopy}</p>
            </div>
            <div className="autonomy-track" aria-label={isZh ? "AI 店长 L1 到 L5 自主性成长轨道" : "AI COO autonomy progression from L1 to L5"}>
              {t.autonomyLevels.map(([level, title, copy], index) => (
                <article key={level} className={`autonomy-level level-${index + 1}`}>
                  <header><span>{level}</span><i>{index < 2 ? "2026" : index < 4 ? "2027" : "2028+"}</i></header>
                  <strong>{title}</strong>
                  <small>{copy}</small>
                  <b aria-hidden="true">{index < 4 ? "→" : "●"}</b>
                </article>
              ))}
            </div>
            <div className="autonomy-guardrail"><span>H</span><p><strong>{isZh ? "HUMAN CONTROL PLANE" : "HUMAN CONTROL PLANE"}</strong><small>{isZh ? "权限 · 审批 · 预算 · 验证 · 审计始终贯穿 L1—L5" : "Permission · approval · budget · verification · audit across every level"}</small></p><i className="live-dot" /></div>
          </div>
        </div>
      </section>

      <section className="closing" id="access">
        <div className="closing-glow" aria-hidden="true" />
        <div className="section-shell closing-inner">
          <p className="eyebrow">{t.closingEyebrow}</p>
          <h2>{t.closingTitle}</h2>
          <p>{t.closingCopy}</p>
          <div className="hero-actions">
            <a className="button button-light" href={t.loginHref}>{t.closingPrimary}<span>↗</span></a>
            <a className="button button-dark-ghost" href={t.loginHref}>{t.closingSecondary}<span>→</span></a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div><Brand /><p>{t.footerLine}</p></div>
        <div className="footer-links"><a href="#platform">{t.nav[0][0]}</a><a href="#capabilities">{t.nav[1][0]}</a><a href="#harness">{t.nav[3][0]}</a><a href="#roadmap">{t.nav[4][0]}</a><a href={t.langHref}>{t.lang}</a></div>
        <span>© 2026 HUGO AI</span>
      </footer>
    </main>
  );
}
