"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, MoreHorizontal, Check } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { stripMarkdown } from "@/lib/formatting";

interface MenuProps {
  content: string;
}

export default function Menu({ content }: MenuProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [copiedType, setCopiedType] = useState<"text" | "markdown" | null>(
    null
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (copiedType) {
      const timeout = setTimeout(() => setCopiedType(null), 2000);
      return () => clearTimeout(timeout);
    }
  }, [copiedType]);

  if (!mounted) {
    return null;
  }

  const wordCount = content
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length;

  const handleExport = (extension: "txt" | "md") => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `blankpad-export.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopy = (type: "text" | "markdown") => {
    const textToCopy = type === "text" ? stripMarkdown(content) : content;
    navigator.clipboard.writeText(textToCopy);
    setCopiedType(type);
  };

  return (
    <div
      className={cn(
        "fixed bottom-8 right-8 flex flex-col items-end gap-4 transition-opacity duration-300",
        isOpen ? "opacity-100" : "opacity-30 hover:opacity-100"
      )}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {isOpen && (
        <div className="flex flex-col items-end gap-2 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="bg-white dark:bg-zinc-800 shadow-lg rounded-lg p-3 flex flex-col gap-2 min-w-[180px] border border-zinc-200 dark:border-zinc-700">
            <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono px-2 py-1 border-b border-zinc-100 dark:border-zinc-700 mb-1">
              {wordCount} words
            </div>

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="flex items-center gap-2 text-sm px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-md transition-colors text-left w-full text-zinc-700 dark:text-zinc-200"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-4 h-4" /> Light Mode
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" /> Dark Mode
                </>
              )}
            </button>

            <div className="my-1 border-b border-zinc-100 dark:border-zinc-700" />

            <button
              onClick={() => handleExport("txt")}
              className="flex items-center gap-2 text-sm px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-md transition-colors text-left w-full text-zinc-700 dark:text-zinc-200"
            >
              <span className="w-4 h-4 flex items-center justify-center font-bold text-xs border border-current rounded-[3px]">
                ↓
              </span>
              Export .txt
            </button>
            <button
              onClick={() => handleExport("md")}
              className="flex items-center gap-2 text-sm px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-md transition-colors text-left w-full text-zinc-700 dark:text-zinc-200"
            >
              <span className="w-4 h-4 flex items-center justify-center font-bold text-xs border border-current rounded-[3px]">
                ↓
              </span>
              Export .md
            </button>

            <div className="my-1 border-b border-zinc-100 dark:border-zinc-700" />

            <button
              onClick={() => handleCopy("text")}
              className="flex items-center gap-2 text-sm px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-md transition-colors text-left w-full text-zinc-700 dark:text-zinc-200"
            >
              {copiedType === "text" ? (
                <Check className="w-4 h-4" />
              ) : (
                <span className="w-4 h-4 flex items-center justify-center font-bold text-xs border border-current rounded-[3px] border-dashed">
                  T
                </span>
              )}
              {copiedType === "text" ? "Copied!" : "Copy as Text"}
            </button>
            <button
              onClick={() => handleCopy("markdown")}
              className="flex items-center gap-2 text-sm px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-md transition-colors text-left w-full text-zinc-700 dark:text-zinc-200"
            >
              {copiedType === "markdown" ? (
                <Check className="w-4 h-4" />
              ) : (
                <span className="w-4 h-4 flex items-center justify-center font-bold text-xs border border-current rounded-[3px] border-dashed">
                  M
                </span>
              )}
              {copiedType === "markdown" ? "Copied!" : "Copy as Markdown"}
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 bg-white dark:bg-zinc-800 shadow-md rounded-full flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors border border-zinc-200 dark:border-zinc-700"
        aria-label="Menu"
      >
        <MoreHorizontal className="w-6 h-6" />
      </button>
    </div>
  );
}
