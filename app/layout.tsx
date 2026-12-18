import type { Metadata, Viewport } from "next";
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
  title: "Payfold — Payroll and HR for Indian businesses",
  description:
    "Payroll and HR software for Indian businesses: salary structures, leave and attendance, monthly payroll with approval, and payslips. Early access is open.",
  openGraph: {
    title: "Payfold — Payroll and HR for Indian businesses",
    description:
      "Salary structures, leave and attendance, monthly payroll with approval, and payslips in one place. Early access is open.",
    type: "website",
    siteName: "Payfold",
  },
  twitter: {
    card: "summary_large_image",
    title: "Payfold — Payroll and HR for Indian businesses",
    description:
      "Payroll and HR for Indian businesses. Early access is open.",
  },
};

export const viewport: Viewport = { themeColor: "#0B6150" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
