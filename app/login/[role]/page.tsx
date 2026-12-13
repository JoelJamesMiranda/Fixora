import Link from "next/link";
import { notFound } from "next/navigation";
import AuthForm from "@/components/AuthForm";

export default async function Login({ params }: { params: Promise<{ role: string }> }) {
  const { role } = await params;
  if (role !== "resident" && role !== "admin") notFound();
  
  const admin = role === "admin";
  return <AuthForm title={admin ? "Administrator login" : "Resident login"} note="One Fixora account. Your access depends on your role in each organization." action="Log in"
    fields={[{ name: "email", label: "Email", type: "email" }, { name: "password", label: "Password", type: "password" }]}>
    <Link className="block" href="/register">Create an account</Link>
    <Link className="block" href={`/login/${admin ? "resident" : "admin"}`}>Continue as {admin ? "resident" : "administrator"} instead</Link>
  </AuthForm>;
}
