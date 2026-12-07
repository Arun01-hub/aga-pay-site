import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aga-pay.aganox.in"),
  title: "aga-pay — Payroll and HR for Indian businesses",
  description:
    "Payroll and HR software for Indian businesses: salary structures, leave and attendance, monthly payroll with approval, and payslips. Early access is open.",
  openGraph: {
    title: "aga-pay — Payroll and HR for Indian businesses",
    description:
      "Salary structures, leave and attendance, monthly payroll with approval, and payslips in one place. Early access is open.",
    type: "website",
    siteName: "aga-pay",
  },
  twitter: {
    card: "summary_large_image",
    title: "aga-pay — Payroll and HR for Indian businesses",
    description:
      "Payroll and HR for Indian businesses. Early access is open.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
