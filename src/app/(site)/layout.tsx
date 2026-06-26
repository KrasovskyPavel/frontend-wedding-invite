import type {PropsWithChildren} from 'react';
import Header from '@/components/layout/header/header';
import SitePreloader from '@/components/ui/elements/site-preloader';
import {getAppUrl} from '@/lib/get-app-url';
import {Metadata} from 'next';
import {SITE_CONTENT} from '@/constants/site-content';

const appUrl = getAppUrl();

export const metadata: Metadata = {
    title: 'Приглашение на свадьбу',
    description: 'Дорогие родные и близкие! Приглашаем вас на нашу свадьбу!',
    metadataBase: new URL(appUrl),
    openGraph: {
        type: 'website',
        siteName: 'Wedding Invite',
        title: 'Приглашение на свадьбу',
        description:
            'Дорогие родные и близкие! Приглашаем вас на нашу свадьбу!',
        images: [SITE_CONTENT.headerPhoto],
        url: appUrl,
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Приглашение на свадьбу',
        description:
            'Дорогие родные и близкие! Приглашаем вас на нашу свадьбу!',
        images: [SITE_CONTENT.headerPhoto],
    },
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
