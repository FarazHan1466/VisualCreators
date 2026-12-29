import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://farazhan1466.github.io/Visual-Creators'),
  title: 'HDV · HAN DĪD Visuals — Visual Creators',
  // ...rest of your metadata stays the same
  description:
    '3D architectural exterior visualization, Blender modeling, 2D CAD drafting, and matte-minimalist graphic design.',
  keywords: [
    'HAN DĪD Visuals',
    'HDV',
    '3D Architectural Visualization',
    'Blender Exterior Modeling',
    'AutoCAD Drafting',
    'Graphic Design',
    'Matte Minimalist Branding',
  ],
  authors: [{ name: 'Faraz Ahmed Han' }],
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  openGraph: {
    title: 'HDV · HAN DĪD Visuals — Visual Creators',
    description:
      '3D architectural exterior visualization, Blender modeling, and matte-minimalist graphic design crafted with precision and quiet strength.',
    url: 'https://farazhan1466.github.io/Visual-Creators/',
    siteName: 'HAN DĪD Visuals',
    type: 'website',
    images: [
      {
        url: '/images/logo.png',
        width: 512,
        height: 512,
        alt: 'HDV · HAN DĪD Visuals Logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'HDV · HAN DĪD Visuals — Visual Creators',
    description:
      '3D architectural exterior visualization, Blender modeling, and matte-minimalist graphic design.',
    images: ['/images/logo.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className="bg-[#0a0a0a] text-[#e5e5e5] antialiased overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}