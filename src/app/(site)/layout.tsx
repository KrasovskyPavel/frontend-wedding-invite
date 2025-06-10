import type {PropsWithChildren} from 'react';
import Header from '@/components/layout/header/header';
import SitePreloader from '@/components/ui/elements/site-preloader';
import {Metadata} from 'next';

export const metadata: Metadata = {
    title: 'Wedding Invite',
    description: 'Made with love❤️',
    metadataBase: new URL(process.env.NEXT_PUBLIC_CLIENT_URL!),
};

export default function SiteLayout({children}: PropsWithChildren<unknown>) {
    return (
        <SitePreloader>
            <div className="flex h-full flex-col mx-auto">
                <div className="fixed inset-y-0 z-50 md:pt-7 h-fit w-full bg-[#EFF4F2]">
                    <Header />
                </div>
                <main>{children}</main>
            </div>
        </SitePreloader>
    );
}
