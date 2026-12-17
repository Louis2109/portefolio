import type { Metadata } from 'next';
import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Lando Loic | Software Engineer, Cybersecurity & Digital Marketing',
  description:
    "Discover Lando Loic's professional portfolio, combining software engineering, cybersecurity, artificial intelligence and digital marketing.",
  openGraph: {
    title: 'Lando Loic | Software Engineer, Cybersecurity & Digital Marketing',
    description:
      "Discover Lando Loic's professional portfolio, combining software engineering, cybersecurity, artificial intelligence and digital marketing.",
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${outfit.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-[#0b0b0d] text-white antialiased selection:bg-[#dc2626] selection:text-white">
        {children}
      </body>
    </html>
  );
}
