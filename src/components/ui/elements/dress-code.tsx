'use client';
import {motion, useInView} from 'framer-motion';
import {Title} from '../common/title';
import {ColorPickerPopover} from '../../features/color-picker-popover/color-picker-popover';
import {useState, useRef, useEffect} from 'react';
import {authStore} from '@/store/auth/auth.store';
import {useQueryVariables} from '@/hooks/useQueryVariables';
import {originalColors} from '@/constants/colors';
import {
    useGetPaletteQuery,
    useUpdatePaletteMutation,
} from '@/graphql/generated/output';
import {Button} from '../common/button';
import {toast} from 'sonner';
import {errorHandler} from '@/utils/error-handler';

export default function DressCode() {
    const {isAuthenticated} = authStore();
    const ref = useRef(null);
    const isInView = useInView(ref, {once: true, amount: 0.3});

    const [isEditing, setIsEditing] = useState(false);
    const {variables, shouldFetch} = useQueryVariables();

    const [colors, setColors] = useState<string[]>(originalColors);
    const [initialColors, setInitialColors] = useState<string[]>([]);

    const {data} = useGetPaletteQuery({
        variables,
        fetchPolicy: 'network-only',
        skip: !shouldFetch,
    });

    useEffect(() => {
        if (data?.getPalette) {
            const {palette} = data.getPalette;

            setInitialColors(palette);

            setColors(palette);
        }
    }, [data]);

    const [updatePalette] = useUpdatePaletteMutation();

    const handleSave = async () => {
        try {
            const {data} = await updatePalette({
                variables: {
                    input: {
                        palette: colors,
                    },
                },
            });

            if (data?.updatePalette) {
                const {palette} = data.updatePalette;

                setInitialColors(palette);
                setColors(palette);
                setIsEditing(false);
            }
        } catch (error) {
            toast.error(errorHandler(error));
        }
    };

    const updateCellColor = (index: number, newColor: string) => {
        setColors((prev) => {
            const updated = [...prev];
            updated[index] = newColor;
            return updated;
        });
        setIsEditing(true);
    };

    const cancelEditing = () => {
        if (initialColors.length > 0) {
            setColors(initialColors);
        }
        setIsEditing(false);
    };

    const resetColors = () => {
        setColors(originalColors);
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
                        {colors.map((color, index) => (
                            <ColorPickerPopover
                                isAuthenticated={isAuthenticated}
                                key={index}
                                color={color}
                                onChange={(newColor) =>
                                    updateCellColor(index, newColor)
                                }
                            />
                        ))}
                    </div>
                    <span className="w-full text-[14px] text-[#838A87]">
                        Пример цветовой палитры
                    </span>
                    {isEditing && (
                        <div className="flex gap-2 pt-2 mt-3">
                            <Button onClick={handleSave}>Сохранить</Button>
                            <Button variant="secondary" onClick={cancelEditing}>
                                Отмена
                            </Button>
                            <Button
                                className="hover:bg-red-100"
                                variant="secondary"
                                onClick={resetColors}>
                                Сброс
                            </Button>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
