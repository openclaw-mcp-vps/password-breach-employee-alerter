import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BreachAlert — Protect Your Employees from Password Breaches",
  description: "Monitor employee emails against breach databases and send secure alerts when passwords need changing. Built for HR and IT teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e3978a5a-4c36-4dc2-b052-dbc387c06648"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
