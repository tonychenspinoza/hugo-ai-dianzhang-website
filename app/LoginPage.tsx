import { LoginForm } from "./LoginForm";

type Locale = "zh" | "en";

const copy = {
  zh: {
    title: "欢迎回到雨果AI",
    subtitle: "你的 AI 卖家操作系统",
    social: { chatgpt: "使用 ChatGPT 继续", google: "使用 Google 继续", github: "使用 GitHub 继续" },
    or: "或使用你的账户",
    email: "邮箱",
    phone: "手机号",
    emailLabel: "邮箱地址",
    emailPlaceholder: "name@company.com",
    phoneLabel: "手机号码",
    phonePlaceholder: "+86 138 0000 0000",
    continue: "继续",
    noAccount: "还没有账户？",
    signup: "创建账户",
    note: "邮箱、手机、Google 与 GitHub 登录界面已就绪，正式启用需要对应账户服务或 OAuth 凭证。ChatGPT 登录使用部署平台的安全账户流程。",
    terms: "继续即表示你同意《服务条款》和《隐私政策》",
    back: "返回官网",
    lang: "EN",
    langHref: "/en/login",
    homeHref: "/",
    statusReady: "选择一种方式继续",
    statusPending: "此登录方式等待接入账户服务；当前页面不会收集或发送你的信息。",
  },
  en: {
    title: "Welcome back to Hugo AI",
    subtitle: "Your AI operating system for commerce",
    social: { chatgpt: "Continue with ChatGPT", google: "Continue with Google", github: "Continue with GitHub" },
    or: "or use your account",
    email: "Email",
    phone: "Phone",
    emailLabel: "Email address",
    emailPlaceholder: "name@company.com",
    phoneLabel: "Phone number",
    phonePlaceholder: "+1 415 000 0000",
    continue: "Continue",
    noAccount: "New to Hugo AI?",
    signup: "Create an account",
    note: "The email, phone, Google and GitHub surfaces are ready for account-service or OAuth credentials. ChatGPT uses the hosting platform’s secure account flow.",
    terms: "By continuing, you agree to the Terms and Privacy Policy",
    back: "Back to website",
    lang: "中文",
    langHref: "/login",
    homeHref: "/en",
    statusReady: "Choose a method to continue",
    statusPending: "This method is awaiting the account service. No information was collected or sent.",
  },
} as const;

function LoginBrand() {
  return <span className="login-brand"><span><i />H</span><strong>HUGO AI</strong></span>;
}

export function LoginPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <main className={`login-page ${locale === "zh" ? "locale-zh" : "locale-en"}`}>
      <div className="login-grid" aria-hidden="true" />
      <header className="login-header">
        <a href={t.homeHref} aria-label={t.back}><LoginBrand /></a>
        <div><a href={t.homeHref}>← {t.back}</a><a href={t.langHref}>{t.lang}</a></div>
      </header>
      <div className="login-orb login-orb-one" aria-hidden="true" />
      <div className="login-orb login-orb-two" aria-hidden="true" />
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-intro">
          <span className="login-mini-logo"><i />H</span>
          <h1 id="login-title">{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
        <LoginForm locale={locale} copy={t} />
      </section>
      <footer className="login-footer"><span>© 2026 HUGO AI</span><span>SELLER OS · PRIVATE BETA</span></footer>
    </main>
  );
}
