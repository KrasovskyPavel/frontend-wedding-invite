'use client';

import AboutTheEvent from '@/components/ui/elements/about-the-event';
import CreateSlug from '@/components/ui/elements/create-slug';
import DressCode from '@/components/ui/elements/dress-code';
import GuestQuestionnaire from '@/components/ui/elements/guest-questionnaire';
import Location from '@/components/ui/elements/location';
import Postscriptum from '@/components/ui/elements/postscriptum';
import Program from '@/components/ui/elements/program';
import {authStore} from '@/store/auth/auth.store';
import {Metadata} from 'next';
import {useRouter} from 'next/navigation';
import {useEffect, useState} from 'react';

export const metadata: Metadata = {
    title: 'Wedding Invite',
    description: 'Made with love❤️',
};

export default function Home() {
    const router = useRouter();
    const {isAuthenticated} = authStore();
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        setIsReady(true);
    }, [isAuthenticated]);

    useEffect(() => {
        if (isReady && !isAuthenticated) {
            router.replace('/account/login');
        }
    }, [isReady, isAuthenticated]);

    if (!isAuthenticated) return null;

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
