"use client";

import { useRef, useState, type ComponentPropsWithoutRef } from "react";

const LANG_LABEL: Record<string, string> = {
  bash: "Bash",
  sh: "Shell",
  shell: "Shell",
  javascript: "JavaScript",
  js: "JavaScript",
  typescript: "TypeScript",
  ts: "TypeScript",
  tsx: "TSX",
  jsx: "JSX",
  nginx: "Nginx",
  sql: "SQL",
  json: "JSON",
  python: "Python",
  py: "Python",
  java: "Java",
  yaml: "YAML",
  css: "CSS",
  html: "HTML",
};

/** 替换 MDX 里的 <pre>：顶栏显示语言，右侧一键复制 */
export default function CodeBlock(props: ComponentPropsWithoutRef<"pre"> & { "data-language"?: string }) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const lang = props["data-language"];
  const label = lang && lang !== "plaintext" ? (LANG_LABEL[lang] ?? lang) : null;

  const copy = async () => {
    const text = preRef.current?.innerText ?? "";
    try {
      await navigator.clipboard.writeText(text.replace(/\n$/, ""));
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    setTimeout(() => setCopied("idle"), 1800);
  };

  return (
    <div className="code-block">
      <pre ref={preRef} {...props} />
      <div className="code-bar">
        {label && <span aria-hidden="true">{label}</span>}
        <button type="button" className="code-copy" onClick={copy} aria-label={label ? `复制 ${label} 代码` : "复制代码"}>
          {copied === "ok" ? "已复制" : copied === "fail" ? "复制失败" : "复制"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied === "ok" ? "代码已复制" : copied === "fail" ? "复制失败" : ""}
        </span>
      </div>
    </div>
  );
}
