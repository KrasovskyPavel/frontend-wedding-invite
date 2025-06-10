import AboutTheEvent from '@/components/ui/elements/about-the-event';
import CreateSlug from '@/components/ui/elements/create-slug';
import DressCode from '@/components/ui/elements/dress-code';
import GuestQuestionnaire from '@/components/ui/elements/guest-questionnaire';
import Location from '@/components/ui/elements/location';
import Postscriptum from '@/components/ui/elements/postscriptum';
import Program from '@/components/ui/elements/program';
import {getHeaderInfo} from '@/lib/get-header-info';
import {Metadata, ResolvingMetadata} from 'next';

type Props = {
    params: Promise<{publicSlug: string}>;
};

export async function generateMetadata(
    {params}: Props,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const {publicSlug} = await params;
    if (!publicSlug) return {};

    const header = await getHeaderInfo(publicSlug);

    if (!header) return {};

    return {
        title: `${header.coupleNames} — Wedding Invite`,
        description:
            'Дорогие родные и близкие! Приглашаем вас на нашу свадьбу!',
        openGraph: {
            title: `${header.coupleNames} — Wedding Invite`,
            description:
                'Дорогие родные и близкие! Приглашаем вас на нашу свадьбу!',
            images: header.photoUrl ? [header.photoUrl] : [],
            url: `${process.env.NEXT_PUBLIC_CLIENT_URL}/${publicSlug}`,
        },
        twitter: {
            card: 'summary_large_image',
            title: `${header.coupleNames} — Wedding Invite`,
            description: header.headerDescription || '',
            images: header.photoUrl ? [header.photoUrl] : [],
        },
    };
}

export default function Home() {
    return (
        <div className="flex flex-col gap-1 md:gap-1.5">
            <AboutTheEvent />
            <Location />
            <DressCode />
            <Program />
            <GuestQuestionnaire />
            <Postscriptum />
            <CreateSlug />
            <span className="font-cormorant font-bold text-[24px] text-[#D7E0DE] m-5">
                Создано с душой
            </span>
        </div>
    );
}
