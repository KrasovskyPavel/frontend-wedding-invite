import type {PropsWithChildren} from 'react';
import Header from '@/components/layout/header/header';

export default function SiteLayout({children}: PropsWithChildren<unknown>) {
    return (
        <div className="flex h-full flex-col max-w-[1600px] mx-auto">
            <div className="fixed inset-y-0 z-50 h-18 mt-10 w-full">
                <Header />
            </div>
            <main className="mt-28">{children}</main>
        </div>
    );
}
