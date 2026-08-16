"use client";

import { useState } from "react";

type Copy = {
  social: { chatgpt: string; google: string; github: string };
  or: string;
  email: string;
  phone: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  continue: string;
  noAccount: string;
  signup: string;
  note: string;
  terms: string;
  statusReady: string;
  statusPending: string;
};

export function LoginForm({ locale, copy }: { locale: "zh" | "en"; copy: Copy }) {
  const [method, setMethod] = useState<"email" | "phone">("email");
  const [status, setStatus] = useState(copy.statusReady);

  const pending = () => setStatus(copy.statusPending);

  return (
    <div className="login-form-shell">
      <div className="social-login-grid">
        <a className="social-login is-chatgpt" href={`/signin-with-chatgpt?return_to=${locale === "zh" ? "/" : "/en"}`}>
          <i className="social-icon chatgpt-icon">✦</i><span>{copy.social.chatgpt}</span><b>↗</b>
        </a>
        <button className="social-login" type="button" onClick={pending}>
          <i className="social-icon google-icon">G</i><span>{copy.social.google}</span><b>↗</b>
        </button>
        <button className="social-login" type="button" onClick={pending}>
          <i className="social-icon github-icon">GH</i><span>{copy.social.github}</span><b>↗</b>
        </button>
      </div>
      <div className="login-divider"><span>{copy.or}</span></div>
      <div className="login-method-tabs" role="tablist" aria-label={copy.or}>
        <button type="button" role="tab" aria-selected={method === "email"} onClick={() => { setMethod("email"); setStatus(copy.statusReady); }}>{copy.email}</button>
        <button type="button" role="tab" aria-selected={method === "phone"} onClick={() => { setMethod("phone"); setStatus(copy.statusReady); }}>{copy.phone}</button>
      </div>
      <form className="account-form" onSubmit={(event) => { event.preventDefault(); pending(); }}>
        <label>
          <span>{method === "email" ? copy.emailLabel : copy.phoneLabel}</span>
          <input type={method === "email" ? "email" : "tel"} autoComplete={method === "email" ? "email" : "tel"} required placeholder={method === "email" ? copy.emailPlaceholder : copy.phonePlaceholder} />
        </label>
        <button type="submit">{copy.continue}<span>→</span></button>
      </form>
      <p className="login-status" role="status"><i />{status}</p>
      <p className="login-signup">{copy.noAccount} <button type="button" onClick={pending}>{copy.signup}</button></p>
      <details className="login-implementation-note"><summary>{locale === "zh" ? "登录实现说明" : "Implementation note"}</summary><p>{copy.note}</p></details>
      <p className="login-terms">{copy.terms}</p>
    </div>
  );
}
