'use client';

import Script from 'next/script';

export default function StripeProvider({ children }) {
  return (
    <>
      <Script
        src="https://js.stripe.com/v3/"
        strategy="beforeInteractive"
      />
      {children}
    </>
  );
}
