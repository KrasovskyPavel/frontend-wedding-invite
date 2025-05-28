'use client';

import {Title} from '@/components/ui/common/title';
import {routes} from '@/constants/route';
import {useAuth} from '@/hooks/useAuth';
import Link from 'next/link';

export default function Header() {
    const {isAuthenticated} = useAuth();

    const visibleRoutes = routes.filter(
        (route) => !route.private || isAuthenticated
    );

    return (
        <header className="flex justify-between gap-14 max-w-[1600px]">
            <div className="flex flex-col">
                <Title text="Илья & Алиса" size="lg" className="text-nowrap" />
                <Title text="25.06.2025" size="md" />
            </div>
            <nav className="flex flex-wrap gap-4 pt-2">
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
        </header>
    );
}
