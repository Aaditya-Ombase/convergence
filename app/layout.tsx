import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Convergence — Your passion deserves a place to go.', description: 'A place for curious students to find their people, explore their interests, and build something together.', icons: { icon: '/favicon.svg' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body>{children}</body></html>; }
