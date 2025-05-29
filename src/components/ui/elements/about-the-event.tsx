'use client';

import Image from 'next/image';
import {Title} from '../common/title';
import newlyweds from 'public/newlyweds.png';
import {motion} from 'framer-motion';

export default function AboutTheEvent() {
    return (
        <div className="bg-[#EFF4F2] rounded-bl-[32px] rounded-br-[32px] overflow-x-hidden">
            <div className="flex flex-col-reverse md:flex-row max-w-[1600px] mx-auto p-4 md:p-5 gap-3 md:gap-10">
                <motion.div
                    className="flex-1 flex flex-col justify-center"
                    initial={{opacity: 0, x: -50}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 1}}>
                    <Title text="Дорогие" size="xl" />
                    <Title text="родные и близкие!" size="xl" />
                    <span className="text-[16px] lg:text-[20px]">
                        В нашей жизни предстоят счастливые перемены!
                    </span>
                    <span className="text-[16px] lg:text-[20px]">
                        Будем рады разделить с Вами чудесный праздник в день
                        нашей свадьбы, которая состоится <b>25.06.2025</b>
                    </span>
                </motion.div>
                <motion.div
                    className="relative flex-1"
                    initial={{opacity: 0, x: 50}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 1}}>
                    <div className="aspect-square relative w-full h-full max-h-[670px] rounded-[16px] md:rounded-[22px] overflow-hidden">
                        <Image
                            src={newlyweds}
                            fill
                            sizes='100%'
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
