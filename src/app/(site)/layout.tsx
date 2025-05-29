import type {PropsWithChildren} from 'react';
import Header from '@/components/layout/header/header';

export default function SiteLayout({children}: PropsWithChildren<unknown>) {
    return (
        <div className="flex h-full flex-col mx-auto">
            <div className="fixed inset-y-0 z-50 pt-7 h-fit w-full bg-[#EFF4F2]">
                <Header />
            </div>
            <main className="mt-28">{children}</main>
        </div>
    );
}
