import type { Metadata } from "next";
import { BackgroundMusic } from "./components/BackgroundMusic";
import "./globals.css";
import "./minecraft-exact.css";

// The whole site is client-side interactive but has no request-time data, so
// it can be safely pre-rendered for static hosting such as GitHub Pages.
export const dynamic = "force-static";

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
      <body>
        <BackgroundMusic />
        {children}
      </body>
    </html>
  );
}
