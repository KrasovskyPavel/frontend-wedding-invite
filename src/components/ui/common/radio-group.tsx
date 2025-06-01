import * as React from 'react';
import {
    Root as RadioGroupRoot,
    Item as RadioGroupItemRoot,
} from '@radix-ui/react-radio-group';
import {cn} from '@/lib/utils';

export function RadioGroup({
    children,
    ...props
}: React.ComponentProps<typeof RadioGroupRoot>) {
    return (
        <RadioGroupRoot
            className={cn('flex flex-wrap gap-x-6 gap-y-2', props.className)}
            {...props}>
            {children}
        </RadioGroupRoot>
    );
}

export function RadioGroupItem({
    children,
    className,
    ...props
}: React.ComponentProps<typeof RadioGroupItemRoot>) {
    return (
        <label className="flex items-center cursor-pointer space-x-2 min-w-[120px]">
            <RadioGroupItemRoot
                className="w-4 h-4 bg-[#D7E0DE] border-3 border-[#D7E0DE] rounded-full flex-shrink-0
                    data-[state=checked]:bg-[#4BBB9B]"
                {...props}
            />
            <span className="pl-[5px] text-[16px] font-medium font-manrope leading-none cursor-pointer">
                {children}
            </span>
        </label>
    );
}
