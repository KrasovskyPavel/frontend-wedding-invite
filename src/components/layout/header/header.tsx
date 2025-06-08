'use client';

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/common/sheet';
import {Title} from '@/components/ui/common/title';
import {routes} from '@/constants/route';
import {useAuth} from '@/hooks/useAuth';
import {headerInfoStore} from '@/store/header-info/header-info.store';
import {Menu} from 'lucide-react';
import Link from 'next/link';

export default function Header() {
    const {isAuthenticated} = useAuth();

    const {coupleNames, date} = headerInfoStore();

    const visibleRoutes = routes.filter(
        (route) => !route.private || isAuthenticated
    );

    return (
        <header className="flex justify-between gap-2 max-w-[1600px] bg-[#EFF4F2] mx-auto px-4 md:px-5">
            <div className="flex flex-col">
                <Title text={coupleNames} size="lg" className="text-nowrap" />
                <Title text={date} size="md" />
            </div>
            <nav className="hidden md:flex flex-wrap gap-4 md:pt-2">
                {visibleRoutes.map((route) => (
                    <Link
                        className="relative font-manrope h-fit after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
                        key={route.path}
                        href={route.path}>
                        <span className="inline-block w-[12px] h-[12px] rounded-full bg-current mr-3" />
                        {route.label}
                    </Link>
                ))}
            </nav>
            <Sheet>
                <SheetTrigger className="cursor-pointer flex md:hidden items-center justify-center mt-7 w-8 h-8">
                    <Menu color="#140F05" size={30} />
                </SheetTrigger>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle className="font-cormorant text-[32px]">
                            Навигация
                        </SheetTitle>
                        <SheetDescription className="font-manrope text-[16px]">
                            Выберите раздел, куда хотите перейти
                        </SheetDescription>
                    </SheetHeader>
                    <nav className="flex flex-col gap-4 pl-4">
                        {visibleRoutes.map((route) => (
                            <Link
                                className="relative font-manrope font-[16px] h-fit"
                                key={route.path}
                                href={route.path}>
                                <span className="inline-block w-[12px] h-[12px] rounded-full bg-current mr-3" />
                                {route.label}
                            </Link>
                        ))}
                    </nav>
                </SheetContent>
            </Sheet>
        </header>
    );
}
