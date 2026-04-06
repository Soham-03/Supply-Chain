import "./globals.css";
import type { Metadata } from "next";
import Sidebar from "@/components/SideBar";

export const metadata: Metadata = {
  title: "Supply Chain Risk Dashboard",
  description: "Fuzzy Logic based supply chain disruption risk assessment",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <Sidebar />
          <div className="main-area">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}