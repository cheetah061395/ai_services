import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Login from '../components/Login';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Homepage App',
  description: 'A Next.js app with login functionality',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="bg-white border-b border-[#eaeaea] sticky top-0 z-[100]">
          <div className="max-w-[1200px] mx-auto px-8 py-4 flex items-center justify-between">
            <div className="flex-1">
              <a href="/" className="text-3xl font-bold text-[#0070f3] hover:text-[#0051cc] transition-colors duration-200">
                Apex AI
              </a>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <a href="/about" className="text-[#333] hover:text-[#0070f3] font-medium transition-colors duration-200">
                About Us
              </a>
              <a href="/solutions" className="text-[#333] hover:text-[#0070f3] font-medium transition-colors duration-200">
                Solutions
              </a>
            </nav>
            
            <div className="flex items-center justify-end flex-1">
              <Login />  
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}