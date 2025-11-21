import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const _geist = Geist({
  subsets: ["latin"],
  variable: '--font-geist-sans',
  fallback: ['system-ui', 'arial'],
})
const _geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: '--font-geist-mono',
  fallback: ['monospace'],
})

export const metadata: Metadata = {
  title: 'Brivx Intelligence Marketing Dashboard',
  description: ' Assessment for FrontEnd ',
  metadataBase: new URL('https://marketing-dashboard.vercel.app'),

}



export default function RootLayout( 
  {
  children,
}: Readonly<{
  children: React.ReactNode
}>
) {
  return (
    <html lang="en" className={`${_geist.variable} ${_geistMono.variable}`}>
      <head>
    
      </head>
      <body className={`font-sans antialiased`}>
      <div className="flex items-center justify-center flex-col gap-10">
          {children}
      </div>
      </body>
    </html>
  )
}
