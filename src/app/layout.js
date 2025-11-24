import './globals.css';
import { Inter, Poppins } from 'next/font/google';
import { ThemeProvider } from '@/app/context/ThemeContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '600', '700'],
});

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['300', '500', '700'], // Added 700 for bolder headings
});

export const metadata = {
  metadataBase: new URL('https://ahabib.site'),
  title: {
    default: 'Abdullah Habib - Full-Stack Developer | React, Next.js & MERN Specialist',
    template: '%s | Abdullah Habib'
  },
  description:
    'Abdullah Habib is a Full-Stack Developer specializing in React, Next.js, React Native, and Electron.js. Expert in UI/UX design and MERN stack development. Explore a modern portfolio showcasing responsive web applications, mobile apps, and high-performance coding projects.',
  keywords: [
    'Abdullah Habib',
    'Full Stack Developer',
    'React Developer',
    'Next.js Developer',
    'React Native Developer',
    'Electron.js Developer',
    'MERN Stack',
    'Frontend Developer',
    'Mobile App Developer',
    'Web Developer Portfolio',
    'JavaScript Developer',
    'UI UX Design',
    'UI UX Designer',
    'Modern Web Development',
    'Cross-Platform Development'
  ],
  authors: [{ name: 'Abdullah Habib', url: 'https://ahabib.site' }],
  creator: 'Abdullah Habib',
  publisher: 'Abdullah Habib',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Abdullah Habib - Full-Stack Developer & UI/UX Designer',
    description:
      'Explore Abdullah Habib\'s portfolio featuring React, Next.js, React Native, Electron.js, and MERN stack projects with a focus on performance, clean design, and innovation.',
    url: 'https://ahabib.site',
    siteName: 'Abdullah Habib Portfolio',
    images: [
      {
        url: '/abdullahhabib.jpeg',
        width: 1200,
        height: 630,
        alt: 'Abdullah Habib - Full Stack Developer & UI/UX Designer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdullah Habib - Full-Stack Developer & UI/UX Designer',
    description: 'Explore Abdullah Habib\'s portfolio featuring React, Next.js, React Native, Electron.js, and MERN stack projects with stunning UI/UX design.',
    images: ['/abdullahhabib.jpeg'],
    creator: '@abdullahhabib', // Placeholder, can be updated if user provides handle
  },
  icons: {
    icon: '/abdullahhabib.jpeg',
    shortcut: '/abdullahhabib.jpeg',
    apple: '/abdullahhabib.jpeg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://ahabib.site',
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
};



import CustomCursor from '@/app/components/CustomCursor';

// ... (existing imports)

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
        {/* ... */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Abdullah Habib',
              url: 'https://ahabib.site',
              image: 'https://ahabib.site/abdullahhabib.jpeg',
              sameAs: [
                'https://github.com/abdullahhabibpro',
                'https://linkedin.com/in/abdullahhabib',
                // Add other social links here
              ],
              jobTitle: 'Full-Stack Developer & UI/UX Designer',
              worksFor: {
                '@type': 'Organization',
                name: 'Freelance',
              },
              description: 'Full-Stack Developer and UI/UX Designer specializing in React, Next.js, React Native, Electron.js, and MERN stack with expertise in creating stunning user experiences.',
            }),
          }}
        />
      </body>
    </html>
  );
}