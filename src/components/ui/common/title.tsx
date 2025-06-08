import clsx from 'clsx';
import React from 'react';

type TitleSize = 'sm' | 'md' | 'lg' | 'xl';

interface Props {
    size?: TitleSize;
    className?: string;
    text: string;
}

export const Title: React.FC<Props> = ({text, size = 'sm', className}) => {
    const mapTagBySize = {
        sm: 'h4',
        md: 'h3',
        lg: 'h2',
        xl: 'h1',
    } as const;

    const mapClassNameBySize = {
        sm: 'text-[16px]',
        md: 'text-[24px]',
        lg: 'text-[32px]',
        xl: 'text-[32px]/[15px] mb-5 lg:text-[60px]/[50px]',
    } as const;

    return React.createElement(
        mapTagBySize[size],
        {
            className: clsx(
                mapClassNameBySize[size],
                'font-cormorant font-bold',
                className
            ),
        },
        text
    );
};
