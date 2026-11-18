
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "CourseHub — Онлайн-курси",
  description: "Каталог онлайн-курсів та реєстрація",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>
        <header className="header">
          <Link href="/" className="logo">CourseHub</Link>
          <nav>
            <Link href="/">Головна</Link>
            <Link href="/catalog">Каталог курсів</Link>
            <Link href="/form">Реєстрація</Link>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="footer">
          © 2026 CourseHub. Навчання без меж.
        </footer>
      </body>
    </html>
  );
}
