import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ROYAL CASINO | Free Play",
  description: "منصة ألعاب ترفيهية مجانية بنقاط افتراضية غير قابلة للتحويل إلى أموال."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}