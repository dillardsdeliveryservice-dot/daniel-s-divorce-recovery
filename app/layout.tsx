import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "Daniel's Divorce Recovery — Daniel Dillard",
  description:
    "A practical and personal guide for dads trying to rebuild their identity, regain their confidence, and stay connected with their children after divorce. $9.99 on Kindle.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
