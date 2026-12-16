"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollUpButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#home"
      aria-label="Scroll to top"
      className={`fixed right-5 bottom-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-surface/90 text-accent shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-accent hover:text-dark-ink ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </a>
  );
}
