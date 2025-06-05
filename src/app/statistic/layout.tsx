import {ArrowLeft} from 'lucide-react';
import Link from 'next/link';
import type {PropsWithChildren} from 'react';

export default function SiteLayout({children}: PropsWithChildren<unknown>) {
    return (
        <div className="flex h-full flex-col mx-auto bg-[#EFF4F2]">
            <div className="fixed inset-y-0 z-50 pt-7 h-fit w-full bg-[#EFF4F2]">
                <div className="flex flex-start gap-10 max-w-[1600px] bg-[#EFF4F2] mx-auto px-4 md:px-">
                    <Link href="/">
                        <ArrowLeft />
                    </Link>
                    <Link href="#table">Ответы гостей</Link>
                    <Link href="#statistic">Статистика ответов</Link>
                </div>
            </div>
            <main>{children}</main>
        </div>
    );
}
