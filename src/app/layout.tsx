import type { Metadata } from "next";
import { AppProviders } from "@/components/providers/app-providers";
import "@/styles/globals.css";
import { AppShell } from "@/components/layout/app-shell";

export const metadata: Metadata = {
  title: "روند | مدیریت کسب‌وکار",
  description: "مدیریت محصولات، مشتریان، فاکتورها، موجودی و خدمات کسب‌وکار",
  applicationName: "روند",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <AppProviders>
          <AppShell>{children}</AppShell>
        </AppProviders>
      </body>
    </html>
  );
}
