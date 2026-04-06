import type { Metadata } from 'next';
import './globals.scss';

export const metadata: Metadata = {
  title: 'Live Drops',
  description: 'Key-Drop style live drop feed',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
