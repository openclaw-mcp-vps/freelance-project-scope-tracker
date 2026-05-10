import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScopeGuard – Track Scope Creep in Freelance Projects",
  description: "Monitor project requirement changes, calculate billable hours for scope changes, and generate professional invoices. Stop losing money to scope creep."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ed92c12a-3e96-488e-903a-38e85a2d21d1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
