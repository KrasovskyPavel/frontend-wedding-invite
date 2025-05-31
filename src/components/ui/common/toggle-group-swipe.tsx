'use client';

import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import {motion} from 'framer-motion';
import {cn} from '@/lib/utils';

const options = ['true', 'false'] as const;

interface ToggleGroupSwipeProps {
    value: boolean;
    onValueChange: (val: boolean) => void;
    className?: string;
}

export function ToggleGroupSwipe({
    value,
    onValueChange,
    className,
}: ToggleGroupSwipeProps) {
    const index = value ? 0 : 1;

    return (
        <div
            className={cn(
                'relative flex w-full bg-gray-200 rounded-full p-1',
                className
            )}>
            <motion.div
                layout
                transition={{type: 'spring', stiffness: 300, damping: 30}}
                className="absolute top-0 bottom-0 w-1/2 m-1 bg-[#4BBB9B] rounded-full z-0"
                style={{
                    left: `${index * 49.5}%`,
                }}
            />
            <ToggleGroupPrimitive.Root
                type="single"
                value={value.toString()}
                onValueChange={(val) => {
                    if (val !== null) {
                        onValueChange(val === 'true');
                    }
                }}
                className="relative z-10 flex w-full">
                <ToggleGroupPrimitive.Item
                    value="true"
                    className={cn(
                        'w-1/2 text-center py-2 rounded-full font-semibold transition-colors',
                        value === true ? 'text-white' : 'text-black/70'
                    )}>
                    Приду
                </ToggleGroupPrimitive.Item>
                <ToggleGroupPrimitive.Item
                    value="false"
                    className={cn(
                        'w-1/2 text-center py-2 rounded-full font-semibold transition-colors',
                        value === false ? 'text-white' : 'text-black/70'
                    )}>
                    Не приду
                </ToggleGroupPrimitive.Item>
            </ToggleGroupPrimitive.Root>
        </div>
    );
}
