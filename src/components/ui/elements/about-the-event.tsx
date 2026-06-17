'use client';

import Image from 'next/image';
import {useEffect} from 'react';
import {Title} from '../common/title';
import {motion} from 'framer-motion';
import {headerInfoStore} from '@/store/header-info/header-info.store';
import {SITE_CONTENT} from '@/constants/site-content';

export default function AboutTheEvent() {
    const {setCoupleNames: storeCoupleNames, setDate: storeDate} =
        headerInfoStore();

    useEffect(() => {
        storeCoupleNames(SITE_CONTENT.coupleNames);
        storeDate(SITE_CONTENT.weddingDate);
    }, [storeCoupleNames, storeDate]);

    return (
        <div className="pt-28 bg-[#EFF4F2] rounded-bl-[32px] rounded-br-[32px] overflow-x-hidden">
            <div className="flex flex-col-reverse md:flex-row max-w-[1600px] mx-auto p-4 md:p-5 gap-3 md:gap-10">
                <motion.div
                    className="flex-1 flex flex-col justify-center space-y-2"
                    initial={{opacity: 0, x: -50}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 0.8, delay: 2}}>
                    <Title text="Дорогие" size="xl" className="mb-0" />
                    <Title text="родные и близкие!" size="xl" />
                    <span className="text-[16px] lg:text-[20px]">
                        {SITE_CONTENT.headerTitle}
                    </span>
                    <span className="text-[16px] lg:text-[20px]">
                        {SITE_CONTENT.headerDescription}
                    </span>
                </motion.div>

                <motion.div
                    className="relative flex-1"
                    initial={{opacity: 0, x: 50}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 0.8, delay: 2}}>
                    <div className="aspect-square relative w-full h-full max-h-[670px] rounded-[16px] md:rounded-[22px] overflow-hidden">
                        <Image
                            src={SITE_CONTENT.headerPhoto}
                            fill
                            sizes="100%"
                            quality={100}
                            alt="photo"
                            className="object-cover"
                            priority
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
