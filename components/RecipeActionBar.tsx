"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface RecipeActionBarProps {
  currentSlug: string;
  recipeSlugs: string[];
  categoryHref?: string;
}

export function RecipeActionBar({
  currentSlug,
  recipeSlugs,
  categoryHref = "/category",
}: RecipeActionBarProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);

  const handleReroll = () => {
    const candidates = recipeSlugs.filter((slug) => slug !== currentSlug);
    if (candidates.length === 0) return;

    setIsSpinning(true);
    const nextSlug = candidates[Math.floor(Math.random() * candidates.length)];
    router.push(`/recipe/${nextSlug}`);
  };

  const handleCopyLink = async () => {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/recipe/${currentSlug}`
        : `https://muenee.vercel.app/recipe/${currentSlug}`;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Fallback สำหรับกรณี HTTP หรือเบราว์เซอร์จำกัด Clipboard API
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }

    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleReroll}
        disabled={isSpinning || recipeSlugs.length <= 1}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span aria-hidden="true">{isSpinning ? "⏳" : "🎲"}</span>
        <span>{isSpinning ? "กำลังสุ่ม..." : "สุ่มอีกครั้ง"}</span>
      </button>

      <button
        type="button"
        onClick={handleCopyLink}
        aria-live="polite"
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-50"
      >
        <span aria-hidden="true">{copied ? "✅" : "🔗"}</span>
        <span>{copied ? "คัดลอกลิงก์แล้ว" : "คัดลอกลิงก์"}</span>
      </button>

      <a
        href={categoryHref}
        className="inline-flex items-center justify-center rounded-xl px-3 py-2.5 text-sm font-medium text-stone-600 transition hover:bg-stone-100 hover:text-stone-900"
      >
        ดูหมวดหมู่
      </a>
    </div>
  );
}
