import './globals.css';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import CosmicBadge from '@/components/CosmicBadge';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: 'Pollinations Feed Curator',
  description: 'Real-time AI image feed curator powered by Cosmic',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans min-h-screen flex flex-col bg-background text-foreground`}>
        <Header />
        {children}
        <CosmicBadge />
      </body>
    </html>
  );
}