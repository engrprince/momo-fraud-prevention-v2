import "../styles/globals.css";
import type { Metadata } from "next";
import type { Route } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mobile Money Fraud Platform",
  description: "Fraud monitoring, CRM, regulator rules, compliance reporting, and ML operations."
};

const navItems: Array<{ label: string; href: Route }> = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Institutions", href: "/institutions" },
  { label: "Transactions", href: "/transactions" },
  { label: "Fraud Alerts", href: "/fraud-alerts" },
  { label: "Complaints", href: "/complaints" },
  { label: "Settlements", href: "/settlements" },
  { label: "Rules", href: "/regulator/rules" },
  { label: "Enforcement", href: "/regulator/enforcement" },
  { label: "Compliance", href: "/compliance/reports" },
  { label: "ML Models", href: "/ml/models" },
  { label: "ML Training", href: "/ml/training" },
  { label: "Public Report", href: "/public-report" }
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <aside className="sidebar">
            <div className="brand">MoMo Fraud Platform</div>
            <nav className="nav" aria-label="Primary">
              {navItems.map(({ label, href }) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </aside>
          <main className="main">
            <header className="topbar">
              <strong>Operational Command Center</strong>
              <span className="badge active">RBAC Active</span>
            </header>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
