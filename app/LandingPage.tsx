/* eslint-disable @next/next/no-img-element -- vinext dev does not support next/image and these are local product captures. */
import { MobileMenu } from "./MobileMenu";
import type { CSSProperties } from "react";

type Locale = "zh" | "en";

const content = {
  zh: {
    nav: [
      ["产品", "#platform"],
      ["能力", "#capabilities"],
      ["生态", "#ecosystem"],
      ["架构", "#harness"],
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
    platformEyebrow: "ONE COMMAND CENTER",
    platformTitle: "告别工具跳转。一个平台，接管全部经营上下文。",
    platformCopy:
      "Amazon 前台、Seller Central、广告后台、ERP 与服务商数据不再是五个孤岛。付一次平台费用，获得同一套上下文、任务与执行入口。",
    oldWay: "以前：在工具之间搬运信息",
    newWay: "现在：围绕经营目标协同",
    oldTools: ["Seller Central", "Ads Console", "ERP", "物流群", "表格"],
    newFlow: ["目标", "计划", "审批", "执行", "验证"],
    capabilityEyebrow: "8 CORE SYSTEMS",
    capabilityTitle: "一套真正为卖家生产环境设计的 AI 系统",
    capabilityCopy: "每个能力都来自正在运行的产品界面。少讲概念，直接看 AI 如何接住真实经营工作。",
    featureLabels: [
      "运营中枢",
      "Skill 生态",
      "知识大脑",
      "任务看板",
      "学习雷达",
      "具身交互",
      "插件与 MCP",
      "Seller Harness",
    ],
    features: {
      command: {
        index: "01",
        kicker: "卖家版 Codex",
        title: "一句经营目标，调动所有工具",
        copy: "AI 理解店铺上下文，自动拆解运营任务，在对话、任务、资料与真实业务工作台之间连续工作。",
        bullets: ["多店铺上下文", "AI 自主规划", "结果统一归档"],
      },
      skills: {
        index: "02",
        kicker: "Seller Skills",
        title: "把优秀运营方法，变成团队可复用的 Skill",
        copy: "新品上架、广告优化、自动发货、选品研究……每个 Skill 都有依赖、步骤、审批与完成标准。",
        pills: ["新品上架", "广告优化", "自动发货", "+ 自建 Skill"],
      },
      knowledge: {
        index: "03",
        kicker: "HUGO NEURAL CORE",
        title: "会生长的卖家知识大脑",
        copy: "Amazon 政策、ERP 事实、团队经验和执行结果形成可检索、可解释、可追溯的经营知识网络。",
        stats: ["117 神经元", "386 条连接", "自动路由开启"],
      },
      taskboard: {
        index: "04",
        kicker: "HUMAN × AGENT OPS",
        title: "一块看板，管理人和 AI 的所有工作",
        copy: "从发现问题到准备、执行、检查和完成。任务有负责人、证据、截止时间、成功标准与完整执行轨迹。",
        stages: ["待安排", "准备开始", "处理中", "检查结果", "已完成"],
      },
      learning: {
        index: "05",
        kicker: "LEARNING RADAR",
        title: "把点赞收藏，真正变成你的经营知识",
        copy: "公众号、B 站、抖音、视频号与团队分享先去重、提炼，再结合真实店铺数据核验。杜绝“码来主义”。",
        flow: ["点赞 / 收藏", "AI 提炼", "店铺核验", "进入知识库"],
      },
      office: {
        index: "06",
        kicker: "EMBODIED AI",
        title: "3D 办公室与桌宠，重新定义人机协作",
        copy: "AI 店长与虚拟员工把任务状态映射为可感知的空间：工作、等待审批、异常和完成，一眼可见。",
        stations: ["广告席", "Listing 席", "库存席"],
        petStatus: "正在为店铺工作",
      },
      ecosystem: {
        index: "07",
        kicker: "PLUGIN + MCP",
        title: "连接卖家生态里，你需要的一切",
        copy: "Amazon 官方、广告、领星 ERP、西柚洞察、物流、财税与本机生产力工具，在统一能力中心完成连接和治理。",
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
    platformEyebrow: "ONE COMMAND CENTER",
    platformTitle: "Stop switching tools. Run every operation from one place.",
    platformCopy:
      "Your storefront, Seller Central, ads console, ERP and providers no longer live in separate islands. One subscription brings context, tasks and execution into a single operating system.",
    oldWay: "Before: moving information between tools",
    newWay: "Now: coordinating around outcomes",
    oldTools: ["Seller Central", "Ads Console", "ERP", "Logistics chat", "Sheets"],
    newFlow: ["Goal", "Plan", "Approve", "Execute", "Verify"],
    capabilityEyebrow: "8 CORE SYSTEMS",
    capabilityTitle: "A real AI system for seller production environments",
    capabilityCopy: "Every capability below comes from a working product surface. Less concept. More real operations.",
    featureLabels: [
      "Ops cockpit",
      "Skill ecosystem",
      "Knowledge brain",
      "Task board",
      "Learning radar",
      "Embodied AI",
      "Plugins & MCP",
      "Seller Harness",
    ],
    features: {
      command: {
        index: "01",
        kicker: "CODEX FOR SELLERS",
        title: "One operating goal mobilizes every tool",
        copy: "AI understands store context, decomposes the work, and moves continuously between conversations, tasks, evidence and real business workbenches.",
        bullets: ["Multi-store context", "Agentic planning", "Unified evidence"],
      },
      skills: {
        index: "02",
        kicker: "SELLER SKILLS",
        title: "Turn your best operating playbooks into reusable Skills",
        copy: "Launches, ad optimization, FBA shipping and product research—each Skill has dependencies, steps, approvals and a definition of done.",
        pills: ["Product launch", "Ad optimization", "FBA shipping", "+ Build a Skill"],
      },
      knowledge: {
        index: "03",
        kicker: "HUGO NEURAL CORE",
        title: "A seller knowledge brain that keeps growing",
        copy: "Amazon policy, ERP facts, team experience and execution outcomes become a searchable, explainable and traceable operating graph.",
        stats: ["117 neurons", "386 synapses", "Auto-routing on"],
      },
      taskboard: {
        index: "04",
        kicker: "HUMAN × AGENT OPS",
        title: "One board for every human and AI task",
        copy: "From signal to preparation, execution, review and done. Every task has an owner, evidence, due date, success criteria and a full execution trail.",
        stages: ["Triage", "Ready", "Working", "Verify", "Done"],
      },
      learning: {
        index: "05",
        kicker: "LEARNING RADAR",
        title: "Turn saved content into knowledge you can actually use",
        copy: "WeChat, Bilibili, Douyin, video channels and team shares are deduplicated, distilled, then checked against your live store—not dumped into a read-later pile.",
        flow: ["Like / Save", "AI distills", "Store check", "Knowledge"],
      },
      office: {
        index: "06",
        kicker: "EMBODIED AI",
        title: "A 3D office and desktop companion for a new AI relationship",
        copy: "Your AI COO and virtual specialists turn working, waiting, warnings and completions into a spatial experience you can understand at a glance.",
        stations: ["Ads desk", "Listing desk", "Inventory desk"],
        petStatus: "Working on your store",
      },
      ecosystem: {
        index: "07",
        kicker: "PLUGIN + MCP",
        title: "Connect everything in the seller ecosystem",
        copy: "Amazon, Ads, Lingxing ERP, Xiyou Insights, logistics, tax and local productivity tools—all connected and governed in one capability center.",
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

function ProductFrame({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <div className={`product-frame ${className}`}>
      <div className="frame-bar">
        <span className="frame-dot is-orange" />
        <span className="frame-dot" />
        <span className="frame-dot" />
        <span className="frame-address">app.hugo.ai / seller-workspace</span>
      </div>
      <div className="frame-media">
        <img src={src} alt={alt} width="1440" height="900" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" />
      </div>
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
          <div className="context-chip"><span className="live-dot" />{t.context}<strong>AMAZON US</strong></div>
          <ProductFrame src="/product/workspace.png" alt={isZh ? "雨果AI 店长统一经营工作台" : "Hugo AI unified seller workspace"} className="hero-product" eager />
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
        <div className="switch-visual">
          <div className="switch-side is-before">
            <div className="switch-label"><span>01</span>{t.oldWay}</div>
            <div className="tool-chaos">
              {t.oldTools.map((tool, index) => <span key={tool} style={{ "--i": index } as CSSProperties}>{tool}<i /></span>)}
              <div className="chaos-lines" aria-hidden="true" />
            </div>
          </div>
          <div className="switch-arrow" aria-hidden="true"><span>→</span></div>
          <div className="switch-side is-after">
            <div className="switch-label"><span>02</span>{t.newWay}</div>
            <div className="goal-core"><Brand compact /><span className="core-ring" /><span className="core-ring ring-two" /></div>
            <div className="new-flow">
              {t.newFlow.map((item, index) => <span key={item} className={index === 3 ? "is-active" : ""}><i>{index + 1}</i>{item}</span>)}
            </div>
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
              <ProductFrame src="/product/workspace.png" alt={t.features.command.title} />
              <div className="context-stack">
                {t.features.command.bullets.map((item, index) => <span key={item}><i>{["◎", "✦", "✓"][index]}</i>{item}</span>)}
              </div>
              <div className="command-line"><span className="mini-brand">H</span><p>{isZh ? "创建一个新品上架项目，并接入竞品与关键词研究" : "Create a product launch project with competitor and keyword research"}</p><b>↑</b></div>
            </div>
          </article>

          <div className="feature-pair">
            <article className="feature-block feature-skills" id="feature-2">
              <FeatureHeading data={t.features.skills} />
              <div className="feature-visual image-card is-light">
                <img src="/product/skills.png" alt={t.features.skills.title} width="1440" height="900" loading="lazy" decoding="async" />
                <div className="skill-pills">{t.features.skills.pills.map((item, index) => <span key={item} className={index === 3 ? "is-create" : ""}>{item}</span>)}</div>
              </div>
            </article>

            <article className="feature-block feature-knowledge" id="feature-3">
              <FeatureHeading data={t.features.knowledge} />
              <div className="feature-visual neural-card">
                <img src="/product/knowledge-brain-3d.png" alt={t.features.knowledge.title} width="1440" height="920" loading="lazy" decoding="async" />
                <div className="neural-overlay" />
                <div className="neural-stats">{t.features.knowledge.stats.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            </article>
          </div>

          <article className="feature-block feature-taskboard" id="feature-4">
            <FeatureHeading data={t.features.taskboard} />
            <div className="feature-visual board-visual">
              <ProductFrame src="/product/taskboard.png" alt={t.features.taskboard.title} />
              <div className="board-stages">
                {t.features.taskboard.stages.map((stage, index) => <span key={stage} className={index === 2 ? "is-live" : ""}><i />{stage}<b>{[3, 4, 2, 1, 12][index]}</b></span>)}
              </div>
            </div>
          </article>

          <article className="feature-block feature-learning" id="feature-5">
            <FeatureHeading data={t.features.learning} />
            <div className="feature-visual learning-visual">
              <div className="radar-orb"><i /><i /><i /><span>RADAR</span></div>
              <div className="learning-flow">
                {t.features.learning.flow.map((item, index) => <span key={item} className={index === 3 ? "is-final" : ""}><i>{["♡", "✦", "◎", "⌘"][index]}</i>{item}{index < 3 ? <b>→</b> : null}</span>)}
              </div>
              <ProductFrame src="/product/learning-radar.png" alt={t.features.learning.title} className="learning-frame" />
            </div>
          </article>

          <div className="feature-pair is-lower">
            <article className="feature-block feature-office" id="feature-6">
              <FeatureHeading data={t.features.office} />
              <div className="feature-visual office-visual">
                <div className="office-sky"><i /><i /></div>
                <div className="office-floor" />
                <div className="office-stations">
                  {t.features.office.stations.map((station, index) => <div key={station} className={`office-station station-${index + 1}`}><span>{station}</span><i className="station-screen" /><b className="station-desk" /></div>)}
                </div>
                <div className="pet-presence"><span>{t.features.office.petStatus}</span><img src="/product/desktop-pet.png" alt={isZh ? "雨果AI 桌宠" : "Hugo AI desktop companion"} width="262" height="300" loading="lazy" decoding="async" /><i /></div>
                <div className="presence-panel"><span><i className="live-dot" />3 AGENTS ONLINE</span><strong>{isZh ? "虚拟团队正在协作" : "Virtual team collaborating"}</strong></div>
              </div>
            </article>

            <article className="feature-block feature-plugins" id="feature-7">
              <FeatureHeading data={t.features.ecosystem} />
              <div className="feature-visual plugin-visual">
                <img src="/product/plugins.png" alt={t.features.ecosystem.title} width="1440" height="920" loading="lazy" decoding="async" />
                <div className="connector-cloud">
                  {t.features.ecosystem.connectors.map((item, index) => <span key={item} className={index < 4 ? "is-ready" : ""}><i>{item.charAt(0)}</i>{item}<b>{index < 4 ? "✓" : "+"}</b></span>)}
                </div>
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
        <div className="footer-links"><a href="#platform">{t.nav[0][0]}</a><a href="#capabilities">{t.nav[1][0]}</a><a href="#harness">{t.nav[3][0]}</a><a href={t.langHref}>{t.lang}</a></div>
        <span>© 2026 HUGO AI</span>
      </footer>
    </main>
  );
}
