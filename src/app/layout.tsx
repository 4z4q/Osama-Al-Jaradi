import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Osama Al-Jaradi | مندوب أقمشة وأثواب",
  description:
    "أسامة الجرادي، مندوب أقمشة وأثواب بخبرة سنة، يوفر أجود أنواع الأقمشة والأثواب للعملاء المحليين مع خدمة سريعة وأسعار مناسبة.",
  keywords:
    "أسامة الجرادي, أقمشة, أثواب, مندوب أقمشة, توريد أقمشة, بيع أقمشة, أثواب سعودية, منتجات محلية, جودة عالية, خدمة سريعة",
  authors: [{ name: "Osama Al-Jaradi" }],
  openGraph: {
    title: "Osama Al-Jaradi | توريد أقمشة وأثواب بجودة موثوقة",
    description:
      "تعرّف على أسامة الجرادي، مندوب الأقمشة والأثواب المحلي، مع خدمة سريعة وأسعار مناسبة لجميع العملاء.",
    url: "https://osama-aljaradi.vercel.app/", // ضع رابط الموقع الفعلي
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar">
      <body className={`${cairo.className} antialiased`}>{children}</body>
    </html>
  );
}
