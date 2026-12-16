import type { ReactNode } from 'react';
import Script from 'next/script';
import '../../globals.css';
import { getSite } from '@/lib/content';
import { themeCss } from '@/lib/core/tokens';
import { resolveRoute } from '@/lib/route';
import { CONFIG } from '@/lib/config';

export default async function SiteLayout({ children, params }: { children: ReactNode; params: Promise<{ slug?: string[] }> }) {
  const site = await getSite();
  const { slug } = await params;
  const locale = resolveRoute(site, slug)?.locale ?? site.meta.defaultLocale;
  const { gaId, gtmId } = site.integrations;
  return (
    <html lang={locale}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss(site.theme) }} />
      </head>
      <body className="bg-background font-body text-text antialiased">
        {children}
        {CONFIG.badge ? <span className="wb-badge">Built with Baddy site builder</span> : null}
        <Script src="/site.js" strategy="afterInteractive" />
        {gtmId ? <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}</Script> : null}
        {gaId ? <><Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" /><Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}</Script></> : null}
      </body>
    </html>
  );
}
