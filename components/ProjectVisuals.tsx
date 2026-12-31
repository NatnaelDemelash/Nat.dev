"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { AlertTriangle, Bot, Check, FileSpreadsheet, Mail, Mic, Play, Send, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const shell = "flex h-full w-full flex-col rounded-2xl border border-line-strong bg-surface p-4 md:p-6";
const label = "font-mono text-[11px] uppercase tracking-widest text-muted";

/* ---------- Busywork: describe a task, run it, break it ---------- */
const STEPS = [
  { icon: Mail, name: "Read orders" },
  { icon: Bot, name: "Pull details" },
  { icon: FileSpreadsheet, name: "Fill sheet" },
  { icon: Send, name: "Chase unpaid" },
];

export function BusyworkVisual() {
  const [step, setStep] = useState(-1);
  const [broken, setBroken] = useState(false);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (step >= STEPS.length) {
      setRunning(false);
      return;
    }
    const wait = broken && step === 2 ? 1900 : 750;
    const t = setTimeout(() => setStep((s) => s + 1), wait);
    return () => clearTimeout(t);
  }, [running, step, broken]);

  const start = (withFailure: boolean) => {
    setBroken(withFailure);
    setStep(0);
    setRunning(true);
  };
  const failing = broken && running && step === 2;
  const done = step >= STEPS.length;

  return (
    <div className={shell}>
      <p className={label}>What do you hate doing?</p>
      <p className="mt-2 rounded-xl bg-surface-2 p-3 text-sm leading-relaxed md:text-base">
        Every Friday I copy orders from email into a spreadsheet and chase the unpaid ones.
      </p>
      <div className="my-auto grid grid-cols-4 gap-2 py-6 md:gap-4">
        {STEPS.map(({ icon: Icon, name }, i) => {
          const active = running && step === i;
          const finished = step > i;
          const bad = failing && i === 2;
          return (
            <div key={name} className="relative flex flex-col items-center gap-2 text-center">
              {i > 0 && (
                <span className="absolute top-6 right-1/2 h-px w-full bg-line-strong md:top-7" aria-hidden>
                  <span className={cn("block h-full bg-emerald-500 transition-all duration-500", step >= i ? "w-full" : "w-0")} />
                </span>
              )}
              <span
                className={cn(
                  "relative z-10 grid size-12 place-items-center rounded-2xl border bg-surface transition-all duration-300 md:size-14",
                  bad ? "border-amber-500 text-amber-500" : finished ? "border-emerald-500 text-emerald-500" : active ? "scale-110 border-accent" : "border-line-strong"
                )}
              >
                {bad ? <AlertTriangle className="size-5" /> : finished ? <Check className="size-5" /> : <Icon className="size-5" />}
              </span>
              <span className="text-xs leading-tight text-muted">{name}</span>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => start(false)} disabled={running} className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-fg disabled:opacity-50">
          <Play className="size-3.5" /> Run
        </button>
        <button onClick={() => start(true)} disabled={running} className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm font-medium disabled:opacity-50">
          <Zap className="size-3.5" /> Break it
        </button>
        <span role="status" className="text-sm text-muted">
          {failing ? "Sheet is locked. Retrying…" : done ? (broken ? "Recovered. Nothing lost." : "Done. Friday is yours.") : running ? "Working…" : "Press a button"}
        </span>
      </div>
    </div>
  );
}

/* ---------- Paper Trail: every number points to its source ---------- */
const FIELDS = [
  { id: "vendor", name: "Supplier", value: "Northwind Paper", ok: true },
  { id: "qty", name: "Quantity", value: "40 boxes", ok: true },
  { id: "total", name: "Total", value: "$1,280", ok: false },
];

export function PaperTrailVisual() {
  const [active, setActive] = useState("total");
  const mark = (id: string) =>
    cn("rounded px-1 transition-colors duration-200", active === id ? (id === "total" ? "bg-amber-300 text-black" : "bg-emerald-300 text-black") : "");

  return (
    <div className={cn(shell, "gap-4 sm:flex-row md:gap-6")}>
      <div className="flex-1 rounded-lg bg-[#f4f3ee] p-4 text-[#222] md:p-5" aria-label="Sample invoice">
        <p className="font-display text-lg font-semibold"><span className={mark("vendor")}>Northwind Paper</span></p>
        <p className="mt-0.5 text-xs text-black/60">Invoice 2041</p>
        <div className="mt-5 space-y-2 border-y border-black/15 py-3 text-xs">
          <p className="flex justify-between"><span>A4 paper</span><span className={mark("qty")}>40 boxes</span></p>
          <p className="flex justify-between"><span>Unit price</span><span>$32</span></p>
        </div>
        <p className="mt-3 flex justify-between text-sm font-semibold"><span>Total</span><span className={mark("total")}>$1,280</span></p>
      </div>
      <div className="flex flex-1 flex-col">
        <p className={label}>Point at a value</p>
        <div className="mt-3 space-y-2">
          {FIELDS.map((f) => (
            <button
              key={f.id}
              onMouseEnter={() => setActive(f.id)}
              onFocus={() => setActive(f.id)}
              onClick={() => setActive(f.id)}
              className={cn("flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition-colors", active === f.id ? "border-accent bg-surface-2" : "border-line")}
            >
              <span><span className="block text-xs text-muted">{f.name}</span>{f.value}</span>
              {f.ok ? <Check className="size-4 text-emerald-500" /> : <AlertTriangle className="size-4 text-amber-500" />}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          {active === "total" ? "The order said $1,200. Held for approval." : "Matches the purchase order."}
        </p>
      </div>
    </div>
  );
}

/* ---------- Front Desk: a voice agent that books while it talks ---------- */
const TALK = [
  { who: "Caller", text: "Can I see the dentist on Thursday?" },
  { who: "Front Desk", text: "I have 10:30 or 2:00. Which suits you?" },
  { who: "Caller", text: "2:00, please." },
  { who: "Front Desk", text: "Booked. I'll text you a reminder." },
];

export function FrontDeskVisual() {
  const [n, setN] = useState(TALK.length);
  useEffect(() => {
    if (n >= TALK.length) return;
    const t = setTimeout(() => setN((v) => v + 1), 1200);
    return () => clearTimeout(t);
  }, [n]);
  const booked = n >= TALK.length;

  return (
    <div className={shell}>
      <div className="flex items-center justify-between gap-3">
        <button onClick={() => setN(0)} className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-fg">
          <Mic className="size-3.5" /> Play call
        </button>
        <span className="flex h-6 items-center gap-0.5" aria-hidden>
          {[8, 16, 11, 22, 14, 19, 9, 15].map((h, i) => (
            <motion.span key={i} className="w-1 rounded-full bg-emerald-500" animate={{ height: booked ? 4 : [4, h, 6, h, 4] }} transition={booked ? { duration: 0.2 } : { duration: 0.9, repeat: Infinity, delay: i * 0.07 }} />
          ))}
        </span>
      </div>
      <div className="my-4 min-h-[172px] flex-1 space-y-2">
        {TALK.slice(0, n).map((t) => (
          <p key={t.text} className={cn("w-fit max-w-[88%] rounded-2xl px-3 py-2 text-sm", t.who === "Caller" ? "bg-surface-2" : "ml-auto bg-accent text-accent-fg")}>
            {t.text}
          </p>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        {["10:30 AM", "1:00 PM", "2:00 PM"].map((time, i) => {
          const taken = i === 2 && booked;
          return (
            <span key={time} className={cn("rounded-lg border py-2 transition-colors duration-500", taken ? "border-emerald-500 bg-emerald-500/15" : i === 1 ? "border-line text-subtle line-through" : "border-line-strong")}>
              {time}{taken && " ✓"}
            </span>
          );
        })}
      </div>
    </div>
  );
}
