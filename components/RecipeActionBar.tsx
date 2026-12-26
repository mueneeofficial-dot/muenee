"use client";

import { useState } from "react";

interface RecipeActionBarProps {
  currentSlug: string;
}

export function RecipeActionBar({ currentSlug }: RecipeActionBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/recipe/${currentSlug}`
        : `https://muenee.vercel.app/recipe/${currentSlug}`;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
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
    <button
      type="button"
      onClick={handleCopyLink}
      aria-live="polite"
      className="
        inline-flex
        shrink-0
        items-center
        gap-2
        rounded-full
        border
        border-orange-200
        bg-white
        px-4
        py-2
        text-sm
        font-bold
        text-gray-800
        shadow-sm
        transition
        hover:border-orange-300
        hover:bg-orange-50
        dark:border-slate-700
        dark:bg-slate-800
        dark:text-gray-100
        dark:hover:border-orange-500/40
        dark:hover:bg-slate-700
      "
    >
      <span aria-hidden="true">{copied ? "✅" : "🔗"}</span>
      <span>{copied ? "คัดลอกลิงก์แล้ว" : "คัดลอกลิงก์"}</span>
    </button>
  );
}
