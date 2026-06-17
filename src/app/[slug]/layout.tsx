import type {PropsWithChildren} from 'react';
import Header from '@/components/layout/header/header';
import SitePreloader from '@/components/ui/elements/site-preloader';
import {Metadata, ResolvingMetadata} from 'next';
import {SITE_CONTENT} from '@/constants/site-content';
import {getAppUrl} from '@/lib/get-app-url';

const appUrl = getAppUrl();

type Props = {
    params: Promise<{slug: string}>;
};

export async function generateMetadata(
    {params}: Props,
    _parent: ResolvingMetadata
): Promise<Metadata> {
    const {slug} = await params;
    if (!slug) return {};

    return {
        title: `${SITE_CONTENT.coupleNames} — Wedding Invite`,
        description:
            'Дорогие родные и близкие! Приглашаем вас на нашу свадьбу!',
        metadataBase: new URL(appUrl),
        openGraph: {
            title: `${SITE_CONTENT.coupleNames} — Wedding Invite`,
            description:
                'Дорогие родные и близкие! Приглашаем вас на нашу свадьбу!',
            images: [SITE_CONTENT.headerPhoto],
            url: `${appUrl}/${slug}`,
        },
        twitter: {
            card: 'summary_large_image',
            title: `${SITE_CONTENT.coupleNames} — Wedding Invite`,
            description: SITE_CONTENT.headerDescription,
            images: [SITE_CONTENT.headerPhoto],
        },
    };
}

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
