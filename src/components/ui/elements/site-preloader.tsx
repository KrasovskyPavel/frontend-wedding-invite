'use client';

import Image from 'next/image';
import {useEffect, useState} from 'react';
import logo from 'public/logo.png';

export default function SitePreloader({children}: {children: React.ReactNode}) {
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setShowContent(true);
        }, 2000);
        return () => clearTimeout(timeout);
    }, []);

    useEffect(() => {
        if (!showContent) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [showContent]);

    return (
        <>
            {!showContent && (
                <div className="flex flex-col fixed inset-0  items-center justify-center bg-[#EFF4F2] z-50">
                    <Image
                        className="animate-pulse"
                        src={logo}
                        width={400}
                        height={400}
                        alt="Загрузка"
                        priority
                        quality={100}
                    />
                    <span className="animate-pulse text-xl text-[#4BBB9B]">
                        Загрузка...
                    </span>
                </div>
            )}
            <div
                className={`transition-opacity duration-700 ${
                    showContent ? 'opacity-100' : 'opacity-0'
                }`}>
                {children}
            </div>
        </>
    );
}
