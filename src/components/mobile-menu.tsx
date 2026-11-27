"use client";

import { useEffect, useRef } from "react";

export default function MobileMenu({
  children,
}: {
  children: React.ReactNode;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = () => {
      if (menu.current) menu.current.open = false;
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target))
        close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        close();
        menu.current.querySelector("summary")?.focus();
      }
    };
    window.addEventListener("scroll", close, { passive: true });
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <details
      className="mobile-menu"
      ref={menu}
      onClick={(event) => {
        if (
          event.target instanceof Element &&
          event.target.closest("a") &&
          menu.current
        )
          menu.current.open = false;
      }}
    >
      <summary>
        Menu <span aria-hidden="true">＋</span>
      </summary>
      {children}
    </details>
  );
}
