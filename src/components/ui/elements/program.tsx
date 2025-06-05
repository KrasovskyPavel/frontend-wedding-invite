'use client';
import {motion, useInView} from 'framer-motion';
import {Title} from '../common/title';
import {useEffect, useRef, useState} from 'react';
import {
    useGetProgramQuery,
    useUpdateProgramMutation,
} from '@/graphql/generated/output';
import {useQueryVariables} from '@/hooks/useQueryVariables';
import {Button} from '../common/button';
import {Input} from '../common/input';
import {Textarea} from '../common/textarea';
import {authStore} from '@/store/auth/auth.store';
import {formatTimeInput} from '@/utils/format-tipe-input';
import {toast} from 'sonner';
import {errorHandler} from '@/utils/error-handler';

export default function Program() {
    const {isAuthenticated} = authStore();
    const ref = useRef(null);
    const isInView = useInView(ref, {once: true, amount: 0.3});

    const [isEditing, setIsEditing] = useState(false);
    const {variables, shouldFetch} = useQueryVariables();

    const [program, setProgram] = useState<
        Array<{
            __typename?: string;
            time: string;
            title: string;
            description: string;
        }>
    >([]);

    const [initialProgram, setInitialProgram] = useState<Array<{
        time: string;
        title: string;
        description: string;
    }> | null>(null);

    const {data} = useGetProgramQuery({
        variables,
        fetchPolicy: 'network-only',
        skip: !shouldFetch,
    });

    const [updateProgram] = useUpdateProgramMutation();

    useEffect(() => {
        if (data?.getProgram) {
            setInitialProgram(data.getProgram);
            setProgram(data.getProgram);
        }
    }, [data]);

    const handleSave = async () => {
        try {
            const {data} = await updateProgram({
                variables: {
                    input: {
                        program: program.map(({__typename, ...item}) => ({
                            ...item,
                            description: String(item.description),
                        })),
                    },
                },
            });

            if (data?.updateProgram) {
                setInitialProgram(data.updateProgram);
                setProgram(data.updateProgram);
                setIsEditing(false);
            }
        } catch (error) {
            toast.error(errorHandler(error));
        }
    };

    const cancelEditing = () => {
        if (initialProgram) {
            setProgram(initialProgram);
        }
        setIsEditing(false);
    };

    const addNewItem = () => {
        setProgram([
            ...program,
            {
                time: '00:00',
                title: 'Название',
                description: 'Описание',
            },
        ]);
    };

    const updateItem = (
        index: number,
        field: 'time' | 'title' | 'description',
        value: string
    ) => {
        let newValue = value;

        if (field === 'time') {
            newValue = formatTimeInput(value).slice(0, 5); // ограничиваем длину 5 символов
        }

        const newProgram = [...program];
        newProgram[index] = {
            ...newProgram[index],
            [field]: newValue,
        };
        setProgram(newProgram);
    };

    const removeItem = (index: number) => {
        const newProgram = program.filter((_, i) => i !== index);
        setProgram(newProgram);
    };

    return (
        <div
            className="bg-[#EFF4F2] rounded-[32px] overflow-x-hidden"
            id="program">
            <div
                className="flex flex-col md:flex-row max-w-[1600px] mx-auto p-4 pt-8 md:p-5 md:pt-10"
                ref={ref}>
                <motion.div
                    className="flex-1 flex flex-col"
                    initial={{opacity: 0, x: 50}}
                    animate={
                        isInView ? {opacity: 1, x: 0} : {opacity: 0, x: 50}
                    }
                    transition={{duration: 0.8}}>
                    <Title text="Программа" size="xl" />
                    {isEditing ? (
                        <>
                            {program.map((item, index) => (
                                <div
                                    className="flex flex-col mb-6 p-4 bg-white rounded-lg"
                                    key={index}>
                                    <div className="flex flex-col md:flex-row gap-3 mb-3">
                                        <Input
                                            value={item.time}
                                            onChange={(e) =>
                                                updateItem(
                                                    index,
                                                    'time',
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Время"
                                            className="w-[100px]"
                                        />
                                        <Input
                                            value={item.title}
                                            onChange={(e) =>
                                                updateItem(
                                                    index,
                                                    'title',
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Название"
                                        />
                                        <Button
                                            variant="secondary"
                                            onClick={() => removeItem(index)}>
                                            Удалить
                                        </Button>
                                    </div>
                                    <Textarea
                                        value={item.description}
                                        onChange={(e) =>
                                            updateItem(
                                                index,
                                                'description',
                                                e.target.value
                                            )
                                        }
                                        placeholder="Описание"
                                    />
                                </div>
                            ))}
                            <div className="flex gap-3 mt-4">
                                <Button onClick={addNewItem}>
                                    Добавить пункт
                                </Button>
                                <Button onClick={handleSave}>Сохранить</Button>
                                <Button
                                    variant="secondary"
                                    onClick={cancelEditing}>
                                    Отмена
                                </Button>
                            </div>
                        </>
                    ) : (
                        <>
                            {program.map(
                                ({time, title, description}, index) => (
                                    <div
                                        className="flex flex-col mb-3 last:mb-0"
                                        key={index}>
                                        <div className="flex gap-3">
                                            <span className="font-extrabold text-[20px] lg:text-[24px]">
                                                {time}
                                            </span>
                                            <span className="font-bold text-[20px] lg:text-[24px]">
                                                {title}
                                            </span>
                                        </div>
                                        <span className="text-[16px] lg:text-[20px]">
                                            {description}
                                        </span>
                                    </div>
                                )
                            )}
                            {isAuthenticated && (
                                <Button
                                    className="mt-4 w-max"
                                    onClick={() => setIsEditing(true)}>
                                    Редактировать
                                </Button>
                            )}
                        </>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
