"use client";
import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { Reveal, Status } from "./ui";
const orgs = [["Greenview Hostel", "Administrator", "Manage all 3 sample issues"], ["Maple Apartments", "Resident", "Report and track your own issues"]];
const all = ["Centralized issue reporting", "Organization management", "Multiple memberships", "Status tracking", "Image attachments", "Issue prioritization", "Transparent resolution", "Administrator workspace"];
export default function Features() {
  const [o, setO] = useState(0);
  return <section id="features" className="mx-auto max-w-6xl px-5 py-20">
    <h2 className="mb-8 text-4xl font-bold">Built around how communities work</h2>
    <div className="grid gap-5 md:grid-cols-5">
      <Reveal className="rounded-2xl bg-ink p-7 text-white md:col-span-3">
        <h3 className="text-2xl font-semibold">One account, a role in each place</h3>
        <div className="my-5 flex flex-wrap gap-2">{orgs.map((x, i) => <button key={x[0]} aria-pressed={o === i} onClick={() => setO(i)} className={`rounded-lg px-4 py-2 text-sm ${o === i ? "bg-white text-ink" : "bg-white/10"}`}>{x[0]}</button>)}</div>
        <p className="text-lg">{orgs[o][1]}</p><p className="text-white/60">{orgs[o][2]}</p>
      </Reveal>
      <Reveal delay={.1} className="rounded-2xl border border-ink/10 bg-white p-7 md:col-span-2">
        <h3 className="mb-4 text-2xl font-semibold">Show the problem</h3>
        <div className="grid h-28 place-items-center rounded-lg border border-dashed border-ink/20 text-sm text-ink/60"><ImageIcon aria-hidden />leak-block-b.jpg</div>
        <p className="mt-4 flex justify-between text-sm">High priority <Status s="Open" /></p>
      </Reveal>
    </div>
    <ul className="mt-8 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">{all.map((f, i) => <li key={f}><Reveal delay={i * .05} className="border-t border-ink/15 py-4 font-medium">{f}</Reveal></li>)}</ul>
  </section>;
}
