"use client";

import { useRef } from "react";

const links = [
  ["产品", "#product"],
  ["工作方式", "#workflow"],
  ["经营能力", "#capabilities"],
  ["安全", "#safety"],
];

export function MobileMenu() {
  const menuRef = useRef<HTMLDetailsElement>(null);

  return (
    <details className="mobile-menu" ref={menuRef}>
      <summary aria-label="打开导航">菜单</summary>
      <nav aria-label="移动端导航">
        {links.map(([label, href]) => (
          <a
            href={href}
            key={href}
            onClick={() => menuRef.current?.removeAttribute("open")}
          >
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}
