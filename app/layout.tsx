import type { Metadata, Viewport } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import 'katex/dist/katex.min.css';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'GATE ECE Study OS',
  description:
    'Offline-first GATE ECE preparation environment with official syllabus engine, topic workspace, PYQ practice, FSRS revision, and visual lab.',
  openGraph: {
    title: 'GATE ECE Study OS',
    description:
      'Offline-first GATE ECE preparation environment with official syllabus engine, topic workspace, PYQ practice, FSRS revision, and visual lab.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GATE ECE Study OS',
    description:
      'Offline-first GATE ECE preparation environment with official syllabus engine, topic workspace, PYQ practice, FSRS revision, and visual lab.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="bg-slate-50 text-slate-900 font-sans antialiased selection:bg-sky-100 selection:text-sky-900"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
