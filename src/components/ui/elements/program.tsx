'use client';
import {motion, useInView} from 'framer-motion';
import {Title} from '../common/title';
import {useRef} from 'react';

export default function Program() {
    const ref = useRef(null);
    const isInView = useInView(ref, {once: true, amount: 0.3});

    const initialTiming = [
        {
            time: '14:00',
            title: 'Сбор гостей',
            description: 'Просим взять с собой хорошее настроение и улыбки',
        },
        {
            time: '15:00',
            title: 'Церемония',
            description: 'Вы станете свидетелями трогательного момента',
        },
    ];

    return (
        <div
            className="bg-[#EFF4F2] rounded-[32px] overflow-x-hidden"
            id="program">
            <div
                className="flex flex-col md:flex-row max-w-[1600px] mx-auto p-4 pt-8 md:p-5 md:pt-10"
                ref={ref}>
                <motion.div
                    className="flex-1 flex flex-col"
                    initial={{opacity: 0, x: 50}}
                    animate={
                        isInView ? {opacity: 1, x: 0} : {opacity: 0, x: 50}
                    }
                    transition={{duration: 0.8}}>
                    <Title text="Программа" size="xl" />
                    {initialTiming.map(({time, title, description}) => (
                        <div
                            className="flex flex-col mb-3 last:mb-0"
                            key={title}>
                            <div className="flex gap-3">
                                <span className="font-extrabold text-[20px] lg:text-[24px]">
                                    {time}
                                </span>
                                <span className="font-bold text-[20px] lg:text-[24px]">
                                    {title}
                                </span>
                            </div>
                            <span className="text-[16px] lg:text-[20px]">
                                {description}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
