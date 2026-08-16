"use client";

import { useRef } from "react";

type MenuLink = readonly [string, string];

export function MobileMenu({
  links,
  login,
  language,
}: {
  links: readonly MenuLink[];
  login: { label: string; href: string };
  language: { label: string; href: string };
}) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const close = () => menuRef.current?.removeAttribute("open");

  return (
    <details className="mobile-menu" ref={menuRef}>
      <summary aria-label="Open navigation"><span /><span /></summary>
      <nav aria-label="Mobile navigation">
        {links.map(([label, href], index) => (
          <a href={href} key={href} onClick={close}><span>0{index + 1}</span>{label}</a>
        ))}
        <div>
          <a href={language.href} onClick={close}>{language.label}</a>
          <a className="mobile-login" href={login.href} onClick={close}>{login.label}<span>↗</span></a>
        </div>
      </nav>
    </details>
  );
}
