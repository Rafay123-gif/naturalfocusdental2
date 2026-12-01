import './globals.css';
import App from '../src/App';

export const metadata = {
  title: 'Natural Focus | Dental, Esthetics & Wellness',
  description:
    'Natural Focus brings dental, airway, esthetic, and wellness care together to support your health, function, and natural confidence.',
  openGraph: {
    title: 'Natural Focus | Dental, Esthetics & Wellness',
    description:
      'More Than Dentistry, Care For The Whole You. Integrated Dental, Airway, Face & Wellness in Frisco, TX.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FEFAE0] text-[#283618] antialiased selection:bg-[#0E3C2C] selection:text-[#FEFAE0]">
        <App />
        {children}
      </body>
    </html>
  );
}
