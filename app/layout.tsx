import "./globals.css";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
const d = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display" });
const b = Instrument_Sans({ subsets: ["latin"], variable: "--f-body" });
export const metadata = { title: "Fixora", description: "Report problems, coordinate action, resolve issues." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${d.variable} ${b.variable}`}><body>{children}</body></html>;
}
