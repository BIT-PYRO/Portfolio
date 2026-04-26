import './globals.css'

export const metadata = {
  title: 'Kartik Sharma — Full Stack Developer',
  description:
    'Portfolio of Kartik Sharma — Full Stack Developer, FPGA Hardware Engineer, and Android Developer based in Jaipur, Rajasthan.',
  keywords: [
    'Kartik Sharma',
    'Full Stack Developer',
    'Next.js',
    'Django',
    'FPGA',
    'Android Developer',
    'Jaipur',
  ],
  authors: [{ name: 'Kartik Sharma' }],
  openGraph: {
    title: 'Kartik Sharma — Full Stack Developer',
    description: 'Building robust systems — from web stacks to silicon.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  )
}
