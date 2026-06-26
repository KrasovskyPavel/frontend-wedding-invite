'use client';

import Image from 'next/image';
import {Title} from '../common/title';
import {motion} from 'framer-motion';
import {useRef} from 'react';
import {extractCoords} from '@/lib/extractCoords';
import {MapPin} from 'lucide-react';
import {SITE_CONTENT} from '@/constants/site-content';

export default function Location() {
    const ref = useRef(null);

    return (
        <div
            className="bg-[#EFF4F2] rounded-[32px] overflow-x-hidden "
            id="location">
            <div
                className="max-w-[1600px] mx-auto p-4 pt-8 md:p-5 md:pt-10"
                ref={ref}>
                <Title text="Локация" size="xl" />
                <div className="flex flex-col gap-6">
                    {SITE_CONTENT.locations.map((location, index) => (
                        <div
                            className="flex flex-col md:flex-row gap-3 md:gap-10"
                            key={location.name}>
                            <motion.div
                                className="flex-1 aspect-square relative w-full h-full max-h-[362px] rounded-[16px] md:rounded-[22px] overflow-hidden"
                                initial={{opacity: 0, x: -50}}
                                animate={{opacity: 1, x: 0}}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.4 + index * 0.2,
                                }}>
                                <Image
                                    src={location.photo}
                                    fill
                                    sizes="100%"
                                    quality={100}
                                    alt={location.name}
                                    className="object-cover"
                                    priority={index === 0}
                                />
                            </motion.div>
                            <motion.div
                                className="flex-1 flex flex-col"
                                initial={{opacity: 0, x: 50}}
                                animate={{opacity: 1, x: 0}}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.4 + index * 0.2,
                                }}>
                                <span className="text-[16px] lg:text-[20px] font-bold">
                                    {location.name}
                                </span>
                                <span className="text-[16px] lg:text-[20px]">
                                    {location.address}
                                </span>
                                <a
                                    href={location.mapLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="relative w-60 h-30 mt-4 block rounded-[16px] overflow-hidden border border-[#ccc] group transition">
                                    <Image
                                        src={`https://static-maps.yandex.ru/1.x/?lang=ru_RU&ll=${extractCoords(
                                            location.mapLink
                                        )}&z=15&l=map&size=600,300`}
                                        alt={`Карта локации: ${location.name}`}
                                        quality={100}
                                        fill
                                        className="object-cover transition duration-500 blur-xs group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                        <MapPin className="w-10 h-10 text-[#4BBB9B] drop-shadow-md" />
                                        <span className="font-manrope text-[14px]">
                                            Посмотреть на карте
                                        </span>
                                    </div>
                                </a>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
