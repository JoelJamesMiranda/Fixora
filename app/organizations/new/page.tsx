import AuthForm from "@/components/AuthForm";
export default function NewOrg() {
  return <AuthForm title="Create an organization" note="You will be its administrator." action="Create organization"
    fields={[{ name: "org", label: "Organization name" }, { name: "type", label: "Type (college, hostel, apartment, office)" }]} />;
}
