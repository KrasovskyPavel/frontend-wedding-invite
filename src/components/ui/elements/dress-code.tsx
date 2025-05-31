'use client';
import {motion, useInView} from 'framer-motion';
import {Title} from '../common/title';
import {ColorPickerPopover} from '../../features/color-picker-popover/color-picker-popover';
import {useState, useRef} from 'react';

export default function DressCode() {
    const ref = useRef(null);
    const isInView = useInView(ref, {once: true, amount: 0.3});

    const initial = [
        ['#FAF4DA', '#FAF8CF', '#D2DEDA', '#E3EBEE', '#E2CFE2'],
        ['#FAF8CF', '#CFD5B3', '#AFC2BC', '#D7E2E8', '#C5A4BF'],
        ['#F4E8B8', '#CDDABE', '#98B2A7', '#CBDDF1', '#E2CFE2'],
        ['#F2DCC5', '#D1D3C6', '#E3ECE9', '#CED9F9', '#D9D2D9'],
        ['#F5C89F', '#DCE1C1', '#EBF1E5', '#ABC4DA', '#F6F0FE'],
    ];

    const [grid, setGrid] = useState<string[][]>(initial);

    const updateCellColor = (
        rowIndex: number,
        columnIndex: number,
        newColor: string
    ) => {
        setGrid((previousGrid) => {
            const gridCopy = previousGrid.map((row) => [...row]);
            gridCopy[rowIndex][columnIndex] = newColor;
            return gridCopy;
        });
    };

    return (
        <div
            className="bg-[#EFF4F2] rounded-[32px] scroll-mt-34 overflow-x-hidden"
            id="dress-code">
            <div
                className="flex flex-col md:flex-row max-w-[1600px] mx-auto p-4 pt-8 md:p-5 md:pt-10"
                ref={ref}>
                <motion.div
                    className="flex-1 flex flex-col"
                    initial={{opacity: 0, x: -50}}
                    animate={
                        isInView ? {opacity: 1, x: 0} : {opacity: 0, x: -50}
                    }
                    transition={{duration: 0.8}}>
                    <Title text="Дресс-код" size="xl" />
                    <span className="text-[16px] lg:text-[20px]">
                        Мы ждем и с удовольствием готовимся к нашему
                        незабываемому дню!
                    </span>
                    <span className="text-[16px] lg:text-[20px] pr-0 md:pr-[135px]">
                        Поддержите нас вашими улыбками и объятиями, а так же
                        красивыми нарядами в палитре пастельных цветов.
                    </span>
                </motion.div>
                <motion.div
                    className="flex-1 flex flex-col items-center md:items-start mt-5 md:mt-0"
                    initial={{opacity: 0, x: 50}}
                    animate={
                        isInView ? {opacity: 1, x: 0} : {opacity: 0, x: 50}
                    }
                    transition={{duration: 0.8}}>
                    <div className="grid grid-cols-5 gap-3 w-fit">
                        {grid.map((row, i) =>
                            row.map((col, j) => (
                                <ColorPickerPopover
                                    key={`${i}-${j}`}
                                    color={col}
                                    onChange={(newCol) =>
                                        updateCellColor(i, j, newCol)
                                    }
                                />
                            ))
                        )}
                    </div>
                    <span className="w-full text-[14px] text-[#838A87]">
                        Пример цветовой палитры
                    </span>
                </motion.div>
            </div>
        </div>
    );
}
