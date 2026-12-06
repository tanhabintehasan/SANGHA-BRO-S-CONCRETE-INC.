import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "./content.js";

export async function requireAdmin() {
  const token = cookies().get("sbc_admin")?.value;
  if (!(await verifyToken(token))) redirect("/admin/login");
}

export async function isAdmin() {
  const token = cookies().get("sbc_admin")?.value;
  return verifyToken(token);
}

export function AdminNav({ active }) {
  const links = [
    ["Dashboard", "/admin"],
    ["Leads Inbox", "/admin/leads"],
    ["Pages", "/admin/pages"],
    ["Services & Locations", "/admin/content"],
    ["Global Settings", "/admin/settings"],
    ["Schema Markup", "/admin/schema"],
    ["View Site", "/"],
    ["Log Out", "/api/admin/logout"],
  ];
  return (
    <nav className="admin-nav">
      {links.map(([label, href]) => (
        <a key={href} href={href} style={label === active ? { borderColor: "var(--gold)", color: "var(--gold-dark)", fontWeight: 700 } : {}}>
          {label}
        </a>
      ))}
    </nav>
  );
}
