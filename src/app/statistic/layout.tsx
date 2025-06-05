import {ArrowLeft} from 'lucide-react';
import Link from 'next/link';
import type {PropsWithChildren} from 'react';

export default function SiteLayout({children}: PropsWithChildren<unknown>) {
    return (
        <div className="flex h-full flex-col mx-auto bg-[#EFF4F2]">
            <div className="fixed inset-y-0 z-50 pt-7 h-fit w-full bg-[#EFF4F2]">
                <Link
                    href="/"
                    className="flex justify-between gap-2 max-w-[1600px] bg-[#EFF4F2] mx-auto px-4 md:px-5">
                    <ArrowLeft />
                </Link>
            </div>
            <main>{children}</main>
        </div>
    );
}
