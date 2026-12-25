"use client";
import { useEffect, useState } from "react";
export function ReadingProgress() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setW(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <div aria-hidden className="fixed top-0 left-0 h-[3px] z-[60]" style={{ width: `${w}%`, background: "linear-gradient(90deg,#8B7CFF,#38C9D9)" }} />;
}
export function CopyLink() {
  const [done, setDone] = useState(false);
  return (
    <button className="chip hover:border-[#38C9D9]" onClick={async () => {
      try { await navigator.clipboard.writeText(window.location.href); setDone(true); setTimeout(() => setDone(false), 2000); } catch { setDone(false); }
    }}>{done ? "Link copied" : "Copy link"}</button>
  );
}
