export const metadata = {
  title: "Admin | SANGHA BRO'S CONCRETE INC.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="wrap section" style={{ minHeight: "60vh" }}>{children}</div>;
}
