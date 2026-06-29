'use client';

import * as React from 'react';
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import {motion} from 'framer-motion';
import {cn} from '@/lib/utils';

interface ToggleGroupSwipeProps {
    value: boolean;
    onValueChange: (val: boolean) => void;
    className?: string;
    trueLabel?: string;
    falseLabel?: string;
}

export function ToggleGroupSwipe({
    value,
    onValueChange,
    className,
    trueLabel = 'Приду',
    falseLabel = 'Не приду',
}: ToggleGroupSwipeProps) {
    const [containerWidth, setContainerWidth] = React.useState(0);
    const containerRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (containerRef.current) {
            const resizeObserver = new ResizeObserver(([entry]) => {
                setContainerWidth(entry.contentRect.width);
            });
            resizeObserver.observe(containerRef.current);
            return () => resizeObserver.disconnect();
        }
    }, []);

    const index = value ? 0 : 1;
    const toggleWidth = containerWidth / 2;
    const left = index * toggleWidth;

    return (
        <div
            ref={containerRef}
            className={cn(
                'relative flex w-full bg-[#D7E0DE] rounded-full p-1 h-[52px] overflow-hidden',
                className
            )}>
            {containerWidth > 0 && (
                <motion.div
                    layout
                    transition={{type: 'spring', stiffness: 300, damping: 30}}
                    className="absolute inset-0 m-1 w-1/2 bg-[#4BBB9B] rounded-full z-0"
                    style={{left}}
                />
            )}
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
                        'cursor-pointer w-1/2 text-center py-2 rounded-full text-[16px] font-normal font-manrope transition-colors',
                        value === true ? 'text-[#FAFAFA]' : 'text-[#140F05]'
                    )}>
                    {trueLabel}
                </ToggleGroupPrimitive.Item>
                <ToggleGroupPrimitive.Item
                    value="false"
                    className={cn(
                        'cursor-pointer w-1/2 text-center py-2 rounded-full text-[16px] font-normal font-manrope transition-colors',
                        value === false ? 'text-[#FAFAFA]' : 'text-[#140F05]'
                    )}>
                    {falseLabel}
                </ToggleGroupPrimitive.Item>
            </ToggleGroupPrimitive.Root>
        </div>
    );
}
