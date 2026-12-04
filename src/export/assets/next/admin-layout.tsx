import type { ReactNode } from 'react';
import './admin.css';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><meta name="robots" content="noindex, nofollow" /></head>
      <body>{children}</body>
    </html>
  );
}
