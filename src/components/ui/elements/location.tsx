'use client';

import Image from 'next/image';
import {Title} from '../common/title';
import location from 'public/location.png';
import {motion, useInView} from 'framer-motion';
import {useRef} from 'react';

export default function Location() {
    const ref = useRef(null);
    const isInView = useInView(ref, {once: true, amount: 0.3});

    return (
        <div
            className="bg-[#EFF4F2] rounded-[32px] overflow-x-hidden "
            id="location">
            <div
                className="max-w-[1600px] mx-auto p-4 pt-8 md:p-5 md:pt-10"
                ref={ref}>
                <Title text="Локация" size="xl" />
                <div className="flex flex-col md:flex-row gap-3 md:gap-10">
                    <motion.div
                        className="flex-1 aspect-square relative w-full h-full max-h-[362px] rounded-[16px] md:rounded-[22px] overflow-hidden"
                        initial={{opacity: 0, x: -50}}
                        animate={
                            isInView ? {opacity: 1, x: 0} : {opacity: 0, x: -50}
                        }
                        transition={{duration: 0.8}}>
                        <Image
                            src={location}
                            fill
                            sizes="100%"
                            quality={100}
                            alt="location"
                            className="object-cover"
                            priority
                        />
                    </motion.div>
                    <motion.div
                        className="flex-1 flex flex-col"
                        initial={{opacity: 0, x: 50}}
                        animate={
                            isInView ? {opacity: 1, x: 0} : {opacity: 0, x: 50}
                        }
                        transition={{duration: 0.8}}>
                        <span className="text-[16px] lg:text-[20px] font-bold">
                            Усадьба Eden
                        </span>
                        <span className="text-[16px] lg:text-[20px]">
                            Минский район, агрогородок Сенница, Наубережная
                            улица 1
                        </span>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
