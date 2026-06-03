import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Dashboard | Learning Hub",
  description:
    "A futuristic dark-mode student learning dashboard built with Next.js 15, Tailwind CSS, and Framer Motion",
  keywords: ["dashboard", "learning", "student", "courses", "education"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://student-dashboard.com",
    title: "Student Dashboard",
    description: "A futuristic dark-mode student learning dashboard",
    images: [
      {
        url: "https://student-dashboard.com/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-slate-950 text-slate-50 antialiased">{children}</body>
    </html>
  );
}
