import type { Metadata } from 'next';
import '@/globals.css';

export const metadata: Metadata = {
  title: 'Rick and Morty App',
  description: 'Explore characters from the Rick and Morty universe.',
}
interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({children}:RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
