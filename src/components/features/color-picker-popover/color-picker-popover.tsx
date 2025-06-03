'use client';

import {Popover, PopoverContent, PopoverTrigger} from '@radix-ui/react-popover';
import {HexColorPicker} from 'react-colorful';
import * as React from 'react';
import {useAuth} from '@/hooks/useAuth';

interface ColorPickerPopoverProps {
    color: string;
    onChange: (newColor: string) => void;
    isAuthenticated: boolean;
}

export function ColorPickerPopover({
    color,
    onChange,
    isAuthenticated,
}: ColorPickerPopoverProps) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    disabled={!isAuthenticated}
                    aria-label="Выбрать цвет"
                    className="cursor-pointer rounded-full border-1 border-[#838A87] size-16"
                    style={{
                        backgroundColor: color,
                    }}
                />
            </PopoverTrigger>
            <PopoverContent
                side="bottom"
                align="start"
                className="p-2 bg-white rounded-md shadow-lg">
                <HexColorPicker color={color} onChange={onChange} />
            </PopoverContent>
        </Popover>
    );
}
