import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Noor — Islamic Knowledge & Guidance',
  description: 'A thoughtful home for Islamic learning, worship, and guidance.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
