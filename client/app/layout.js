import './globals.css';
import { NavigationTracker } from '@/components/NavigationTracker';
import { SiteHeader } from '@/components/SiteHeader';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata = {
  title: 'Agentic Hire AI : Multi-Agent Recruitment Platform',
  description: 'Multi-agent recruitment platform built with Spec-Driven Development (SDD)'
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f8fc' },
    { media: '(prefers-color-scheme: dark)', color: '#07111f' }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang='en' suppressHydrationWarning data-scroll-behavior='smooth'>
      <body className='surface-grid'>
        <ThemeProvider>
          <NavigationTracker />
          <SiteHeader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
