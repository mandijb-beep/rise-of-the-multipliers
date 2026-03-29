import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Yarn Whisperer',
  description: 'A cozy planner for knitters and crocheters.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
