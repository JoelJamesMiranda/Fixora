import Link from "next/link";
import AuthForm from "@/components/AuthForm";
export default function Register() {
  return <AuthForm title="Create your account" note="Use it for every organization you belong to." action="Create account"
    fields={[{ name: "name", label: "Full name" }, { name: "email", label: "Email", type: "email" }, { name: "password", label: "Password", type: "password" }]}>
    <Link className="block" href="/login/resident">I already have an account</Link>
  </AuthForm>;
}
