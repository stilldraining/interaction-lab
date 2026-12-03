"use client";

import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { useState, type ReactNode } from "react";
import { NotificationStack } from "@/components/lab-vendor/easeui/compare/notification-stack";

type Task = { id: string; dot: string; tint: string; model: string; title: string; body: ReactNode };

const Code = ({ children }: { children: string }) => (
  <code className="rounded bg-[#212023] px-1 py-px font-mono text-[12px] text-[#cdcdcf] ring-1 ring-[#2b2a2d]">
    {children}
  </code>
);

const TASKS: Task[] = [
  { id: "1", dot: "#e0495e", tint: "#2d1b1c", model: "Haiku 5.5", title: "Fix a failing test", body: <><Code>checkout.spec.ts</Code> breaks on a rounding error. Paste the trace and get a one-line patch.</> },
  { id: "2", dot: "#a78bfa", tint: "#221c33", model: "Opus 5.5", title: "Review a pull request", body: <><Code>#482</Code> touches auth and billing. A short summary first, then the risky lines to check.</> },
  { id: "3", dot: "#4cc9e8", tint: "#1b2a30", model: "Sonnet 5.5", title: "Update dependencies", body: <>12 packages have patch releases. Bump them, run <Code>pnpm test</Code> and flag anything that breaks.</> },
  { id: "4", dot: "#e6a93a", tint: "#2d2616", model: "Haiku 5.5", title: "Write a migration", body: <>Add a nullable <Code>archived_at</Code> column to <Code>projects</Code>, backfill it in batches and keep it reversible.</> },
  { id: "5", dot: "#3bbc51", tint: "#1d2b1e", model: "Opus 5.5", title: "Profile a slow query", body: <>The dashboard takes 4s to load. Find the query behind it and suggest the right index.</> },
];

export default function Page() {
  const [tasks, setTasks] = useState(TASKS);
  const skip = () => setTasks((t) => t.slice(1));

  const items = tasks.map((t) => ({
    id: t.id,
    title: t.title,
    content: (
      <div className="flex h-full w-full flex-col">
        <div className="flex items-center justify-between">
          <span
            className="flex size-[38px] items-center justify-center rounded-[9px] ring-1 ring-white/10"
            style={{ background: t.tint }}
          >
            <span className="size-2 rounded-full" style={{ background: t.dot }} />
          </span>
          <span className="text-[12px] text-[#515054]">{t.model}</span>
        </div>
        <div className="mt-[14px] text-[14px] font-medium text-[#ececf0]">{t.title}</div>
        <p className="mt-[4px] text-[13px] leading-5 text-[#858488]">{t.body}</p>
        <div className="mt-auto flex items-center justify-between">
          <button
            type="button"
            onClick={skip}
            className="h-[33px] rounded-full bg-[#201f22] px-4 text-[13px] font-medium text-[#8a8a8e]"
          >
            Skip
          </button>
          <button
            type="button"
            className="flex h-[33px] items-center gap-1.5 rounded-full bg-[#ebeaed] px-3.5 text-[13px] font-medium text-[#111]"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
            Done
          </button>
        </div>
      </div>
    ),
  }));

  return (
    <main
      className="fixed inset-0 bg-[#0d0d0e]"
      style={{ fontFamily: "'Geist Variable', sans-serif", backgroundColor: "#0d0d0e" }}
    >
      <div className="absolute left-[179.5px] top-[152px] w-[361px]">
        <NotificationStack
          items={items}
          fan={false}
          maxVisible={3}
          className="block"
          cardClassName="h-[248px] w-[361px] rounded-2xl bg-[#161518] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.45)] ring-0"
          sheetClassNames={[
            "inset-x-[11px] -top-[13px] h-[248px] rounded-2xl bg-[#141316] shadow-none",
            "inset-x-[22px] -top-[26px] h-[248px] rounded-2xl bg-[#131215] shadow-none",
          ]}
        />
      </div>
    </main>
  );
}
