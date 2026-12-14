
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Button, Status, State } from "./ui";
import StarBorder from "./Motion/StarBorder";

const flow: [State, string][] = [
  ["Open", "Reported by a resident"],
  ["In progress", "Plumber assigned"],
  ["Resolved", "Leak fixed and closed"],
];

export default function Hero() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step < 2) {
      const t = setTimeout(() => setStep(step + 1), 2200);
      return () => clearTimeout(t);
    }
  }, [step]);

  const rows: [string, State][] = [
    ["Water leakage in Block B", flow[step][0]],
    ["Wi-Fi not working in Room 204", "In progress"],
    ["Broken classroom projector", "Open"],
  ];

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
      <div>
        <h1 className="text-5xl font-bold leading-[1.05] sm:text-6xl">
          {"Every issue deserves a resolution.".split(" ").map((w, i) => (
            <motion.span
              key={i}
              className="mr-[.25em] inline-block"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ delay: i * .1, duration: .5 }}
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <p className="my-6 max-w-lg text-lg text-ink/70">
          {"One platform to report problems, coordinate action, and make your community better. Fixora connects people with the administrators who can make things happen.".split(" ").map((w, i) => (
            <motion.span
              key={i}
              className="mr-[.25em] inline-block"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ delay: i * .02, duration: .5 }}
            >
              {w}
            </motion.span>
          ))
          }
        </p>

        <div className="flex gap-3">
          <StarBorder
            as="a" href="/register" color="#18181b" trailColor="#18181b" duration={6} direction="clockwise" stars={1} trailLength={0.8} thickness={1} radius={30} glow={1} hover="lap" sparkle clickPulse theme="dark"
          >
            Get started
          </StarBorder>

          <Button href="#how" ghost >Explore how it works</Button>
        </div>
      </div>

      <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-2xl shadow-brand/10">
        <p className="mb-3 font-semibold">
          Greenview Hostel{" "}
          <span className="font-normal text-ink/50">sample data</span>
        </p>

        {rows.map(([t, s], i) => (
          <div
            key={t}
            className={`flex items-center justify-between gap-3 rounded-lg p-3 text-sm ${i ? "" : "bg-brand/5"
              }`}
          >
            {t}
            <Status s={s} />
          </div>
        ))}

        <ol className="mt-4 border-t border-ink/10 pt-4 text-sm">
          {flow.map(([s, text], i) => (
            <motion.li
              key={s}
              animate={{ opacity: i <= step ? 1 : .25 }}
              className="flex gap-3 py-1"
            >
              <span className="text-brand">●</span>
              {text}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
