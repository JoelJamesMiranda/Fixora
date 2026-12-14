"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export const Logo = () =>
  <Link href="/" className="font-display text-xl font-bold">Fix<span className="text-brand">ora</span></Link>;

export const Button = ({ href, children, ghost }: { href: string; children: React.ReactNode; ghost?: boolean }) =>
  <Link
    href={href}
    className={`inline-flex items-center justify-center rounded-2xl px-5 py-2.5 text-center text-sm font-semibold ${
        ghost
            ? "border border-ink/20 bg-white hover:bg-gray-100"
            : "bg-brand text-white hover:bg-blue-800"
    }`}
>
    {children}
</Link>;

const S = { 
  Open: "text-open bg-open/10", 
  "In progress": "text-progress bg-progress/10",
  Resolved: "text-done bg-done/10" 
};

export type State = keyof typeof S;

export const Status = ({ s }: { s: State }) =>
  <motion.span 
    key={s} 
    initial={{ scale: .8, opacity: 0 }} 
    animate={{ scale: 1, opacity: 1 }} 
    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${S[s]}`}
  >
      {s}
  </motion.span>;

export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const off = useReducedMotion();
  return <motion.div 
    className={className} 
    initial={off ? false : { opacity: 0, y: 20 }} 
    whileInView={{ opacity: 1, y: 0 }} 
    viewport={{ once: true }} 
    transition={{ delay }}
  >
    {children}
  </motion.div>;
}
