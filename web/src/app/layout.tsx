import type {Metadata, Viewport} from 'next'
import {Cinzel, Manrope} from 'next/font/google'
import Script from 'next/script'
import {Footer, Header, WhatsAppButton} from '@/components/SiteChrome'
import {getSettings} from '@/lib/site'
import './globals.css'

const display = Cinzel({subsets: ['latin'], weight: ['500', '700'], variable: '--font-display', display: 'swap'})
const body = Manrope({subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body', display: 'swap'})

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  return {
    metadataBase: new URL(s.siteUrl || 'https://godzinktattoos.com'),
    applicationName: s.siteName,
    icons: s.favicon ? {icon: s.favicon, apple: s.favicon} : undefined,
  }
}

export const viewport: Viewport = {themeColor: '#0c0b0a', colorScheme: 'dark'}

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const settings = await getSettings()
  const gtm = process.env.NODE_ENV === 'production' ? settings.gtmId : null
  return (
    <html lang={settings.language || 'en-IN'} className={`${display.variable} ${body.variable}`}>
      <body>
        {gtm && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
          </Script>
        )}
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header settings={settings} />
        <main id="main">{children}</main>
        <Footer settings={settings} />
        <WhatsAppButton settings={settings} />
      </body>
    </html>
  )
}
