import type { Metadata } from "next";
import { QueryProvider } from "@/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kartala Frontend Test 2025",
  description:
    "User Table & User Detail - Built with Next.js 16, TypeScript, TanStack Query, Tailwind CSS",
  keywords: ["next.js", "react", "typescript", "tanstack-query"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
