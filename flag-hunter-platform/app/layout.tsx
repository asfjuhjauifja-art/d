import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"FLAG HUNTER | Cybersecurity Academy", description:"منصة تدريب CTF واختبار أمني أخلاقي داخل مختبرات مصرح بها." };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}