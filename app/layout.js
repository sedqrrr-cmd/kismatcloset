import './globals.css';
import RootLayoutWrapper from '@/app/providers';

export const metadata = {
  title: 'KISMAT CLOSET',
  description: 'Your Premium Fashion E-Commerce Platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <RootLayoutWrapper>{children}</RootLayoutWrapper>
      </body>
    </html>
  );
}