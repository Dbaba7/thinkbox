import type { Metadata, Viewport } from 'next';
import './globals.css';
import './system/globals.css';

export const metadata: Metadata = {
  title: {
    default: 'ThinkBox — Explore Everything',
    template: '%s | ThinkBox',
  },
  description:
    "ThinkBox is a children's encyclopedia and learning app for ages 6 to 14: nine subjects, read-aloud articles, quizzes, a Grade 3–12 curriculum, an offline dictionary and a friendly AI guide.",
  applicationName: 'ThinkBox',
  icons: { icon: '/ThinkBox/Think%20Box%20Logo.png' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#9ac83c',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light">
      <body className="thinkbox-body">{children}</body>
    </html>
  );
}
