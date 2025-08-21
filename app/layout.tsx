import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'GENYON — Sistema biológico inteligente',
  description: 'GLP-1 natural. Medicina antes da medicina.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}