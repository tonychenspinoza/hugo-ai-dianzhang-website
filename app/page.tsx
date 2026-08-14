/* eslint-disable @next/next/no-img-element -- Static product screenshots are already optimized and vinext does not support next/image in dev. */
import { MobileMenu } from "./MobileMenu";

const workflowSteps = [
  {
    number: "01",
    title: "提出经营目标",
    copy: "用业务语言描述目标，AI 自动理解店铺、站点、约束与当前经营上下文。",
  },
  {
    number: "02",
    title: "审阅执行方案",
    copy: "系统把目标拆成清晰步骤，标注依据、预计影响、费用与风险。",
  },
  {
    number: "03",
    title: "授权真实执行",
    copy: "所有店铺写入都经过你的批准，由受控执行层完成，不越过权限边界。",
  },
  {
    number: "04",
    title: "回读验证结果",
    copy: "执行不是终点。系统回读真实状态，在观察窗口后核验效果并沉淀证据。",
  },
];

const capabilities = [
  {
    tag: "增长",
    title: "广告经营",
    copy: "定位 ACOS 异常，生成关键词、竞价与预算调整方案；批准后执行并持续观察。",
    metric: "ACOS",
    value: "−18.4%",
  },
  {
    tag: "商品",
    title: "Listing 管理",
    copy: "读取商品与类目要求，批量审阅内容和属性变更，发布后回读确认。",
    metric: "待审变更",
    value: "06",
  },
  {
    tag: "履约",
    title: "库存与订单",
    copy: "统一查看 FBA 库存与订单状态，提前识别断货风险，安全处理可执行事项。",
    metric: "风险预警",
    value: "03",
  },
  {
    tag: "洞察",
    title: "市场与选品",
    copy: "连接西柚洞察与真实经营数据，让选品结论可追溯、有来源、能继续行动。",
    metric: "证据来源",
    value: "12",
  },
];

const integrations = [
  "Amazon SP-API",
  "Amazon Ads",
  "领星 ERP",
  "西柚洞察",
  "MCP",
  "本地文件",
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="雨果AI 店长首页">
          <span className="brand-mark" aria-hidden="true">
            H
          </span>
          <span>雨果AI 店长</span>
        </a>
        <nav className="desktop-nav" aria-label="主导航">
          <a href="#product">产品</a>
          <a href="#workflow">工作方式</a>
          <a href="#capabilities">经营能力</a>
          <a href="#safety">安全</a>
        </nav>
        <a className="nav-cta" href="#access">
          了解内测 <span aria-hidden="true">↗</span>
        </a>
        <MobileMenu />
      </header>

      <section className="hero" id="top">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <p className="eyebrow reveal">AMAZON US · LOCAL-FIRST AI COO</p>
        <h1 className="reveal reveal-delay-1">
          把经营目标，
          <span>变成被验证的结果。</span>
        </h1>
        <p className="hero-copy reveal reveal-delay-2">
          雨果AI 店长是面向亚马逊卖家的 AI 经营工作台。
          <br />
          它理解店铺上下文，组织专业 Skill，在你授权后执行，并对结果负责。
        </p>
        <div className="hero-actions reveal reveal-delay-3">
          <a className="button button-primary" href="#product">
            查看产品 <span aria-hidden="true">↓</span>
          </a>
          <a className="button button-secondary" href="#workflow">
            它如何工作 <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="trust-line reveal reveal-delay-3" aria-label="产品原则">
          <span><i className="signal signal-blue" />本地优先</span>
          <span><i className="signal signal-orange" />写入前审批</span>
          <span><i className="signal signal-green" />执行后核验</span>
        </div>
      </section>

      <section className="product-stage" id="product" aria-label="雨果AI 店长产品界面">
        <div className="stage-glow stage-glow-blue" aria-hidden="true" />
        <div className="stage-glow stage-glow-orange" aria-hidden="true" />
        <div className="product-window">
          <div className="window-bar">
            <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
            <span>雨果AI 店长 · Amazon US</span>
            <span className="verified-state"><i /> AI 已就绪</span>
          </div>
          <img
            src="/hugo-ai-workspace.png"
            alt="雨果AI 店长经营工作台，包含经营对话、任务、连接与店铺状态"
          />
          <div className="float-card float-card-left">
            <span className="float-icon">⌁</span>
            <span><small>广告经营方案</small><strong>6 项调整待审阅</strong></span>
          </div>
          <div className="float-card float-card-right">
            <span className="status-ring">✓</span>
            <span><small>回读核验</small><strong>结果已确认</strong></span>
          </div>
        </div>
      </section>

      <section className="integration-strip" aria-label="支持的连接">
        <p>连接你已经在用的经营系统</p>
        <div className="integration-list">
          {integrations.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <section className="statement section-shell">
        <p className="section-kicker">WHY HUGO AI</p>
        <div className="statement-grid">
          <h2>不是多一个聊天框。<br />是多一支能交付的经营团队。</h2>
          <div>
            <p>
              报表告诉你发生了什么，聊天机器人告诉你可以怎么做。
              雨果AI 店长继续向前一步：把判断变成方案，把方案变成受控执行，
              再把执行变成可验证的经营结果。
            </p>
            <p className="statement-note">每个结论有来源 · 每次变更可审阅 · 每项结果能回查</p>
          </div>
        </div>
      </section>

      <section className="workflow-section section-shell" id="workflow">
        <div className="section-heading">
          <div>
            <p className="section-kicker">OPERATING LOOP</p>
            <h2>从一句目标，到一次完整闭环。</h2>
          </div>
          <p>复杂经营事项被拆成人人看得懂的步骤。你掌握决策权，AI 负责推进工作。</p>
        </div>
        <div className="workflow-grid">
          {workflowSteps.map((step, index) => (
            <article className="workflow-card" key={step.number}>
              <div className="step-line">
                <span>{step.number}</span>
                {index < workflowSteps.length - 1 && <i aria-hidden="true" />}
              </div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
        <div className="activity-console" aria-label="经营任务执行过程示例">
          <div className="console-top">
            <span><i className="signal signal-orange" />广告经营 · US 店铺</span>
            <span className="console-id">RUN_240815_01</span>
          </div>
          <div className="console-body">
            <div className="console-query">
              <small>经营目标</small>
              <p>分析最近 14 天 ACOS 上升原因，并给出可审阅的调整方案。</p>
            </div>
            <div className="console-events">
              <p><span className="event-done">✓</span> 已读取 Amazon Ads 与领星广告报告 <time>2.4s</time></p>
              <p><span className="event-done">✓</span> 已定位 3 组异常关键词 <time>1.7s</time></p>
              <p><span className="event-live" /> 正在估算调整后的预算与风险 <time>运行中</time></p>
            </div>
            <div className="console-result">
              <small>下一步</small>
              <strong>审阅 6 项调整</strong>
              <a href="#capabilities">打开方案 <span>↗</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="capabilities-section section-shell" id="capabilities">
        <div className="section-heading">
          <div>
            <p className="section-kicker">BUSINESS SKILLS</p>
            <h2>真正懂跨境经营的执行能力。</h2>
          </div>
          <p>把最佳实践版本化为 Skill。今天解决高频任务，明天沉淀成你的经营方法。</p>
        </div>
        <div className="capability-grid">
          {capabilities.map((item) => (
            <article className="capability-card" key={item.title}>
              <div className="capability-top">
                <span>{item.tag}</span>
                <i aria-hidden="true">↗</i>
              </div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <div className="mini-metric">
                <small>{item.metric}</small>
                <strong>{item.value}</strong>
                <div className="metric-bars" aria-hidden="true"><i /><i /><i /><i /><i /></div>
              </div>
            </article>
          ))}
        </div>
        <div className="feature-panels">
          <article className="feature-panel feature-panel-large">
            <div className="feature-copy">
              <p className="section-kicker">ONE CONTROL PLANE</p>
              <h3>从经营建议到团队执行，始终在同一个工作区。</h3>
              <p>任务、负责人、审批、观察窗口和结果不再散落在聊天、表格与后台之间。</p>
            </div>
            <div className="feature-image-wrap taskboard-image">
              <img
                src="/hugo-ai-taskboard.png"
                alt="雨果AI 店长任务看板"
              />
            </div>
          </article>
          <article className="feature-panel feature-panel-dark">
            <div className="feature-copy">
              <p className="section-kicker">SKILL SYSTEM</p>
              <h3>你的经营方法，可以被复用、升级和审计。</h3>
              <p>导入专业 Skill，连接真实工具，让团队经验成为稳定可重复的执行路径。</p>
            </div>
            <div className="feature-image-wrap skill-image">
              <img
                src="/hugo-ai-skills.png"
                alt="雨果AI 店长 Skill 能力库"
              />
            </div>
          </article>
        </div>
      </section>

      <section className="safety-section" id="safety">
        <div className="safety-inner section-shell">
          <div className="safety-copy">
            <p className="section-kicker">CONTROL BY DESIGN</p>
            <h2>敢于执行，<br />因为每一步都受控。</h2>
            <p>
              AI 无权绕过 Seller Harness 直接修改店铺。
              所有写操作都经过策略校验、人工审批、幂等执行与结果回读。
            </p>
            <div className="safety-principles">
              <span>01 <b>凭证加密留在本地</b></span>
              <span>02 <b>高风险动作必须审批</b></span>
              <span>03 <b>完整保留执行与证据链</b></span>
            </div>
          </div>
          <div className="control-orbit" aria-label="安全执行架构示意">
            <div className="orbit orbit-outer" />
            <div className="orbit orbit-inner" />
            <div className="orbit-node orbit-node-one">Policy</div>
            <div className="orbit-node orbit-node-two">Approval</div>
            <div className="orbit-node orbit-node-three">Verify</div>
            <div className="orbit-core">
              <span className="brand-mark">H</span>
              <strong>Seller<br />Harness</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="local-section section-shell">
        <div className="local-number">LOCAL<br />FIRST</div>
        <div className="local-copy">
          <p className="section-kicker">YOUR BUSINESS, YOUR CONTEXT</p>
          <h2>真实经营数据，不该变成另一个黑箱。</h2>
          <p>
            项目、消息、Skill 与工作区配置由本地数据层持有；店铺凭证加密保存，
            界面只能通过受控边界调用。没有真实连接时，系统会明确说明缺失条件，
            不会编造一份看起来漂亮的“经营数据”。
          </p>
          <div className="local-tags">
            <span>Windows 桌面端</span><span>Amazon US</span><span>可扩展 MCP</span>
          </div>
        </div>
      </section>

      <section className="final-cta section-shell" id="access">
        <div className="cta-light" aria-hidden="true" />
        <p className="section-kicker">EARLY ACCESS</p>
        <h2>让 AI 开始经营，<br />而不只是回答。</h2>
        <p>雨果AI 店长 Windows 版正在内测。第一阶段聚焦 Amazon 美国站。</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#top">返回顶部 <span>↑</span></a>
          <a className="button button-secondary" href="#capabilities">查看经营能力 <span>↗</span></a>
        </div>
      </section>

      <footer>
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">H</span>
          <span>雨果AI 店长</span>
        </a>
        <p>面向 Amazon 美国站的本地优先 AI 经营工作台</p>
        <span>© 2026 HUGO AI</span>
      </footer>
    </main>
  );
}
