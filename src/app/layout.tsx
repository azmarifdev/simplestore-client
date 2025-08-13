import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import ErrorBoundary from '../components/ErrorBoundary';
import Navbar from './components/Navbar';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'SimpleStore - Your Online Shopping Destination',
    description: 'Discover amazing products at great prices. Shop electronics, fashion, home & garden, and more.',
    keywords: 'ecommerce, online shopping, electronics, fashion, home, garden',
    authors: [{ name: 'SimpleStore Team' }],
    viewport: 'width=device-width, initial-scale=1',
    robots: 'index, follow',
    openGraph: {
        title: 'SimpleStore - Your Online Shopping Destination',
        description: 'Discover amazing products at great prices.',
        type: 'website',
        locale: 'en_US',
        siteName: 'SimpleStore',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'SimpleStore - Your Online Shopping Destination',
        description: 'Discover amazing products at great prices.',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link rel="icon" href="/favicon.ico" />
                <meta name="theme-color" content="#3b82f6" />
            </head>
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}>
                <ErrorBoundary>
                    <AuthProvider>
                        <CartProvider>
                            <Navbar />
                            <main>{children}</main>
                            <Toaster
                                position="top-right"
                                toastOptions={{
                                    duration: 4000,
                                    style: {
                                        background: '#363636',
                                        color: '#fff',
                                    },
                                    success: {
                                        duration: 3000,
                                        style: {
                                            background: '#10b981',
                                        },
                                    },
                                    error: {
                                        duration: 5000,
                                        style: {
                                            background: '#ef4444',
                                        },
                                    },
                                }}
                            />
                        </CartProvider>
                    </AuthProvider>
                </ErrorBoundary>
            </body>
        </html>
    );
}
