import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'KJB Consulting — European Food, Wine & Nutrition for Ireland',
  description: 'KJB Consulting connects Irish retailers, wholesalers and foodservice buyers with outstanding European producers — quality products, transparent sourcing, dedicated support.',
  keywords: 'European food, Irish wholesale, Portuguese food, wine Ireland, nutrition Ireland, seafood Ireland',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
