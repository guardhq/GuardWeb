import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata, Viewport } from 'next';
import { Fira_Code, Inter, Poppins } from 'next/font/google';
import { appDescription, appName, appTagline, siteUrl } from '@/lib/shared';
import { SmoothScroll } from '@/components/motion/smooth-scroll';
import './global.css';

const body = Inter({ subsets: ['latin'], variable: '--font-body' });
// Poppins' round geometry matches the logo's soft shield and the chunky emoji glyphs
const display = Poppins({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-display-face' });
const mono = Fira_Code({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-code' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${appName}: Discord moderation bot with AutoMod, anti-raid and anti-nuke`,
    template: `%s · ${appName}`,
  },
  description: appDescription,
  applicationName: appName,
  keywords: [
    'Discord moderation bot', 'Discord AutoMod', 'anti-raid bot', 'anti-nuke bot', 'Discord verification bot', 'captcha bot',
    'hacked account protection', 'Discord scam links', 'Discord honeypot', 'Discord audit logs', 'ban appeals', 'Guard bot',
  ],
  authors: [{ name: 'Aniket', url: 'https://github.com/aniket091' }],
  creator: 'Aniket',
  category: 'technology',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: {
    type: 'website',
    siteName: appName,
    locale: 'en_US',
    url: '/',
    title: `${appName}: ${appTagline}`,
    description: appDescription,
    images: [{ url: '/media/guard-overview.png', width: 1920, height: 1080, alt: `${appName}: ${appTagline}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${appName}: ${appTagline}`,
    description: appDescription,
    images: ['/media/guard-overview.png'],
  },
};

export const viewport: Viewport = {
  // Also the color of the side bar on the preview Discord shows when someone posts a link to the site
  themeColor: '#3c45d1',
  colorScheme: 'dark',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${mono.variable} dark font-sans`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <RootProvider theme={{ forcedTheme: 'dark', defaultTheme: 'dark' }}>
          <a href="#main" className="key key-sm sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100]">Skip to content</a>
          <SmoothScroll />
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
