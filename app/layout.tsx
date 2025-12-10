// app/layout.tsx (Modified)

import { Inter } from 'next/font/google'; // Assuming you kept the Inter font

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter', 
});

// Import the Header component
import Header from './components/Header'; 
// Note: You must also import your global CSS file here:
import './globals.css'; 

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <div className="layout-container">
          {/* 1. The main navigation bar */}
          <Header /> 
          
          {/* 2. The dynamic page content */}
          <main className="content-area">
            {children}
          </main>
          
          {/* Optional: Add a Footer component here */}
        </div>
      </body>
    </html>
  );
}