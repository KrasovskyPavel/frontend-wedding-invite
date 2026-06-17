'use client';

import AboutTheEvent from '@/components/ui/elements/about-the-event';
import CreateSlug from '@/components/ui/elements/create-slug';
import DressCode from '@/components/ui/elements/dress-code';
import GuestQuestionnaire from '@/components/ui/elements/guest-questionnaire';
import Location from '@/components/ui/elements/location';
import Postscriptum from '@/components/ui/elements/postscriptum';
import Program from '@/components/ui/elements/program';

export default function Home() {
    return (
        <div className="flex flex-col gap-1 md:gap-1.5">
            <AboutTheEvent />
            <Location />
            <DressCode />
            <Program />
            <GuestQuestionnaire />
            <Postscriptum />
            {/* <CreateSlug /> */}
            <span className="font-cormorant font-bold text-[24px] text-[#D7E0DE] m-5">
                Создано с душой
            </span>
        </div>
    );
}
