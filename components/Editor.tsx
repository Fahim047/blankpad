import { useEffect, useState, useRef } from "react";
import {
  toggleWrapper,
  toggleHeading,
  insertLink,
  toggleList,
  toggleQuote,
  type FormatResult,
} from "@/lib/formatting";

interface EditorProps {
  content: string;
  setContent: (content: string) => void;
}

export default function Editor({ content, setContent }: EditorProps) {
  const [mounted, setMounted] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!textareaRef.current) return;

    const start = textareaRef.current.selectionStart;
    const end = textareaRef.current.selectionEnd;
    let result: FormatResult | null = null;

    // Helper to check for Cmd (Mac) or Ctrl (Windows)
    const isMod = e.metaKey || e.ctrlKey;

    if (isMod) {
      if (e.key === "b") {
        e.preventDefault();
        result = toggleWrapper(content, start, end, "**");
      } else if (e.key === "i") {
        e.preventDefault();
        result = toggleWrapper(content, start, end, "_");
      } else if (e.key === "u") {
        e.preventDefault();
        result = toggleWrapper(content, start, end, "<u>");
      } else if (e.shiftKey && e.key === "x") {
        // Cmd+Shift+X for Strikethrough
        e.preventDefault();
        result = toggleWrapper(content, start, end, "~~");
      } else if (e.key === "k") {
        e.preventDefault();
        result = insertLink(content, start, end);
      } else if (e.altKey && e.key === "1") {
        // Cmd+Alt+1 for H1
        e.preventDefault();
        result = toggleHeading(content, start, end, 1);
      } else if (e.altKey && e.key === "2") {
        // Cmd+Alt+2 for H2
        e.preventDefault();
        result = toggleHeading(content, start, end, 2);
      } else if (e.shiftKey && e.key === "7") {
        // Cmd+Shift+7 for Ordered List (using 7 because & is usually shift+7 but varies, standard Mac word shortcut is Cmd+Shift+7 for number list in some apps, or we can just use simple logic)
        // Actually commonly Cmd+Shift+7 is numbered list in Google Docs
        e.preventDefault();
        result = toggleList(content, start, end, "1. ");
      } else if (e.shiftKey && e.key === "8") {
        // Cmd+Shift+8 for Bullet List
        e.preventDefault();
        result = toggleList(content, start, end, "- ");
      } else if (e.shiftKey && e.key === ".") {
        // Cmd+Shift+. for Quote
        e.preventDefault();
        result = toggleQuote(content, start, end);
      }
    }

    if (result) {
      const { newContent, newSelectionStart, newSelectionEnd } = result;
      setContent(newContent);

      // We need to wait for React to flush the update to restore cursor
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = newSelectionStart;
          textareaRef.current.selectionEnd = newSelectionEnd;
        }
      });
    }
  };

  return (
    <textarea
      ref={textareaRef}
      value={content}
      onChange={(e) => setContent(e.target.value)}
      onKeyDown={handleKeyDown}
      className="w-full h-screen p-8 md:p-16 lg:p-32 text-lg md:text-xl lg:text-2xl outline-none resize-none border-none bg-transparent font-serif leading-relaxed placeholder:text-gray-300 dark:placeholder:text-gray-700 text-foreground"
      placeholder="Start typing..."
      autoFocus
      spellCheck={false}
    />
  );
}
