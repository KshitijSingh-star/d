import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "YouTube UPI Superchat & Donation Platform",
  description: "Send direct UPI donations and custom superchat messages during streams.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased selection:bg-indigo-500 selection:text-white">
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute top-1/3 -right-40 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-pink-600/15 rounded-full blur-3xl animate-pulse-slow"></div>
        </div>

        <Navbar />
        <main className="flex-1 relative z-10">{children}</main>

        <footer className="w-full border-t border-white/5 py-6 text-center text-xs text-slate-500 relative z-10">
          <div className="max-w-7xl mx-auto px-4">
            Modern Streamer UPI Donation Portal • Built with Next.js & Tailwind CSS
          </div>
        </footer>
      </body>
    </html>
  );
}
