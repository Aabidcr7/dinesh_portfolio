import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { HydrationFix } from "@/components/HydrationFix";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dinesh V - Founder & CTO | Python Full Stack Developer | DevOps & Cloud Engineer",
  description: "Founder & Chief Technology Officer with 4+ years of experience in Python development, DevOps automation, and cloud engineering. Leading Uprootinnovation and driving technology innovation.",
  keywords: ["Founder", "CTO", "Python", "Full Stack Developer", "DevOps", "Cloud Engineer", "Flask", "React", "Azure", "AWS", "Docker", "Kubernetes", "Terraform", "Technology Leadership", "Entrepreneurship"],
  authors: [{ name: "Dinesh V" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Dinesh V - Founder & CTO | Full Stack Developer & DevOps Engineer",
    description: "Founder & CTO at Uprootinnovation with 4+ years of experience in Python development, DevOps automation, and cloud engineering",
    url: "https://dinesh-portfolio.vercel.app",
    siteName: "Dinesh V Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinesh V - Founder & CTO | Full Stack Developer & DevOps Engineer",
    description: "Founder & Chief Technology Officer with expertise in Python development, DevOps automation, and cloud engineering",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <HydrationFix />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
