// Types & Interfaces
import type { ReactNode } from 'react';
import type { Metadata } from 'next';

// Styles
import '@/styles/normalize.scss';
import '@/styles/globals.scss';

// Config
import localFont from 'next/font/local';

// Components
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import StoreHydration from '@/components/layout/StoreHydration';

const inter = localFont({
  src: [
    {
      path: '../fonts/Inter-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/Inter-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../fonts/Inter-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
});

interface RootLayoutProps {
  children: ReactNode;
}

export const metadata: Metadata = {
  title: 'KDM',
  description: 'Магазин одежды KDM',
};

function RootLayout(props: Readonly<RootLayoutProps>) {
  const { children } = props;

  return (
    <html lang='ru'>
      <body className={inter.variable}>
        <StoreHydration />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

export default RootLayout;
