'use client';

import { SessionProvider } from 'next-auth/react';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';

export default function RootLayoutWrapper({ children }) {
  return (
    <SessionProvider>
      <CartProvider>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </CartProvider>
    </SessionProvider>
  );
}
