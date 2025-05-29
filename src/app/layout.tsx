import type {Metadata} from 'next';
import {Cormorant_Garamond, Manrope} from 'next/font/google';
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
    weight: ['400', '500', '600', '700', '800'],
    display: 'swap',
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
                className={` ${cormorant.variable} ${manrope.variable}  antialiased`}>
                <ApolloClientProvider>
                    {children}
                    <Toaster />
                </ApolloClientProvider>
            </body>
        </html>
    );
}
