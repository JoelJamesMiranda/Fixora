"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Logo } from "./ui";
type Field = { name: string; label: string; type?: string };
export default function AuthForm({ title, note, fields, action, children }: { title: string; note: string; fields: Field[]; action: string; children?: React.ReactNode }) {
  const [sent, setSent] = useState(false);
  return <main className="grid min-h-screen place-items-center px-5 py-10">
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm rounded-2xl border border-ink/10 bg-white p-8">
      <Logo /><h1 className="mt-6 text-3xl font-bold">{title}</h1><p className="mt-2 text-sm text-ink/60">{note}</p>
      {/* Replace this handler with the real API call */}
      <form className="my-6 space-y-4" onSubmit={e => { e.preventDefault(); setSent(true); }}>
        {fields.map(f => <label key={f.name} className="block text-sm font-medium">{f.label}
          <input required name={f.name} type={f.type ?? "text"} className="mt-1 w-full rounded-lg border border-ink/20 px-3 py-2" /></label>)}
        <button className="w-full rounded-lg bg-brand py-2.5 font-semibold text-white">{action}</button>
        {sent && <p role="status" className="text-sm text-progress">Preview only: no backend is connected, so nothing was saved.</p>}
      </form>
      <div className="space-y-2 text-sm text-brand">{children}<Link href="/" className="block">Back to home</Link></div>
    </motion.div>
  </main>;
}
