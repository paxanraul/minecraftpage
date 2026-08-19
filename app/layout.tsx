import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Наш маленький мир 💗",
  description: "Маленький романтический Minecraft-мир, созданный с любовью.",
  openGraph: {
    title: "Наш маленький мир 💗",
    description: "Маленький романтический Minecraft-мир, созданный с любовью.",
    images: [{ url: "/og.png", width: 1731, height: 908, alt: "Наш маленький мир — создан с любовью" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Наш маленький мир 💗",
    description: "Маленький романтический Minecraft-мир, созданный с любовью.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
