import { notFound } from "next/navigation";
import { Logo } from "@/components/ui";
const pages: Record<string, [string, string]> = {
  about: ["About Fixora", "Fixora connects people who report problems with the administrators who can fix them."],
  contact: ["Contact", "Contact details have not been added yet."],
  privacy: ["Privacy Policy", "The privacy policy has not been written yet."],
  terms: ["Terms of Service", "The terms have not been written yet."],
};
export default async function Info({ params }: { params: Promise<{ info: string }> }) {
  const p = pages[(await params).info];
  if (!p) notFound();
  return <main className="mx-auto max-w-2xl px-5 py-16"><Logo /><h1 className="mt-10 mb-4 text-4xl font-bold">{p[0]}</h1><p>{p[1]}</p></main>;
}
