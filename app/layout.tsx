import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Build With AI",
  description: "University initiative assistant powered by trusted campaign data.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-white">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-semibold">Build With AI</Link>
            <div className="flex gap-6 text-sm text-slate-700">
              <Link href="/assistant">Assistant</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-10">{children}</main>
      </body>
    </html>
  );
}
