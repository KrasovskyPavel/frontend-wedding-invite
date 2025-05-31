'use client';

import {Popover, PopoverContent, PopoverTrigger} from '@radix-ui/react-popover';
import {HexColorPicker} from 'react-colorful';
import * as React from 'react';

interface ColorPickerPopoverProps {
    color: string;
    onChange: (newColor: string) => void;
}

export function ColorPickerPopover({color, onChange}: ColorPickerPopoverProps) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <button
                    type="button"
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
