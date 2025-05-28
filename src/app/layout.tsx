import type {Metadata} from 'next';
import {Geist, Geist_Mono, Cormorant_Garamond, Manrope} from 'next/font/google';
import {ApolloClientProvider} from '@/providers/apollo-client-provider';
import {Toaster} from '@/components/ui/common/sonner';
import '../styles/globals.css';

const cormorant = Cormorant_Garamond({
    variable: '--font-cormorant',
    subsets: ['latin', 'cyrillic'],
    weight: ['400', '500', '600', '700'],
    display: 'swap',
});

const manrope = Manrope({
    variable: '--font-manrope',
    subsets: ['latin', 'cyrillic'],
    weight: ['400', '500', '600', '700'],
    display: 'swap',
});

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Wedding Invite',
    description: 'Made with love❤️',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} ${manrope.variable}  antialiased`}>
                <ApolloClientProvider>
                    {children}
                    <Toaster />
                </ApolloClientProvider>
            </body>
        </html>
    );
}
