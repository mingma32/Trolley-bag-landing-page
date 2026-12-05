import './globals.css';
export const metadata = {
  title: 'KN Trolley Bag | Travel Made Simple',
  description: 'Meet your next travel companion. Rs. 3,999 with free delivery across Nepal. Cash on Delivery.',
  icons: {
    icon: { url: '/mountain-site-icon.png', type: 'image/png', sizes: '192x192' },
    apple: '/mountain-site-icon.png',
  },
};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
