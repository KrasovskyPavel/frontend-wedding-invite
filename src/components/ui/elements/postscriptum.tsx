'use client';
import {motion, useInView} from 'framer-motion';
import {Title} from '../common/title';
import {useRef} from 'react';

export default function Postscriptum() {
    const ref = useRef(null);
    const isInView = useInView(ref, {once: true, amount: 0.3});

    return (
        <div
            className="bg-[#EFF4F2] rounded-[32px] overflow-x-hidden"
            id="postscriptum">
            <div
                className="flex flex-col md:flex-row max-w-[1600px] mx-auto p-4 pt-8 md:p-5 md:pt-10"
                ref={ref}>
                <motion.div
                    className="flex-1 flex flex-col"
                    initial={{opacity: 0, x: -50}}
                    animate={
                        isInView ? {opacity: 1, x: 0} : {opacity: 0, x: -50}
                    }
                    transition={{duration: 0.8}}>
                    <Title text="Постскриптум" size="xl" />
                    <span className="text-[16px] lg:text-[20px]">
                        Приятным комплиментом для нас вместо цветов будет
                        бутылочка алкоголя
                    </span>
                </motion.div>
            </div>
        </div>
    );
}
