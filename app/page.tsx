"use client";

import Editor from "@/components/Editor";
import Menu from "@/components/Menu";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export default function Home() {
  const [content, setContent] = useLocalStorage("blankpad-content", "");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative">
      <Editor content={content} setContent={setContent} />
      <Menu content={content} />
    </main>
  );
}
