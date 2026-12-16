import './globals.css';
import Script from 'next/script';

const META_PIXEL_ID = '1185353010623357';
const META_PIXEL_CODE = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('trackSingle', '${META_PIXEL_ID}', 'PageView');
`;
export const metadata = {
  title: 'KN Trolley Bag | Travel Made Simple',
  description: 'Meet your next travel companion. Rs. 3,999 with free delivery across Nepal. Cash on Delivery.',
  icons: {
    icon: { url: '/mountain-site-icon.png', type: 'image/png', sizes: '192x192' },
    apple: '/mountain-site-icon.png',
  },
};
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en">
    <head><Script id="meta-pixel" strategy="beforeInteractive" dangerouslySetInnerHTML={{__html: META_PIXEL_CODE}} /></head>
    <body>
      <noscript><img height="1" width="1" alt="" style={{display:'none'}} src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} /></noscript>
      {children}
    </body>
  </html>
}
