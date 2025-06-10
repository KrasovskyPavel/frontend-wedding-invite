import type {PropsWithChildren} from 'react';
import Header from '@/components/layout/header/header';
import SitePreloader from '@/components/ui/elements/site-preloader';
import {Metadata, ResolvingMetadata} from 'next';
import {getHeaderInfo} from '@/lib/get-header-info';

type Props = {
    params: Promise<{slug: string}>;
};

export async function generateMetadata(
    {params}: Props,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const {slug} = await params;
    if (!slug) return {};

    const header = await getHeaderInfo(slug);

    if (!header) return {};

    return {
        title: `${header.coupleNames} — Wedding Invite`,
        description:
            'Дорогие родные и близкие! Приглашаем вас на нашу свадьбу!',
        metadataBase: new URL(process.env.NEXT_PUBLIC_CLIENT_URL!),
        openGraph: {
            title: `${header.coupleNames} — Wedding Invite`,
            description:
                'Дорогие родные и близкие! Приглашаем вас на нашу свадьбу!',
            images: header.photoUrl ? [header.photoUrl] : [],
            url: `${process.env.NEXT_PUBLIC_CLIENT_URL}/${slug}`,
        },
        twitter: {
            card: 'summary_large_image',
            title: `${header.coupleNames} — Wedding Invite`,
            description: header.headerDescription || '',
            images: header.photoUrl ? [header.photoUrl] : [],
        },
    };
}

export default function SiteLayout({
    children,
    params,
}: PropsWithChildren<{params: {slug: string}}>) {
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
