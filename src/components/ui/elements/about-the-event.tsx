'use client';

import Image from 'next/image';
import {useEffect, useState} from 'react';
import {Title} from '../common/title';
import newlyweds from 'public/newlyweds.png';
import {motion} from 'framer-motion';
import {Button} from '@/components/ui/common/button';
import {Input} from '@/components/ui/common/input';
import {authStore} from '@/store/auth/auth.store';
import {
    useGetHeaderInfoQuery,
    useUpdateHeaderInfoMutation,
} from '@/graphql/generated/output';
import {Textarea} from '../common/textarea';
import {useQueryVariables} from '@/hooks/useQueryVariables';
import {headerInfoStore} from '@/store/header-info/header-info.store';

export default function AboutTheEvent() {
    const {isAuthenticated} = authStore();
    const {setCoupleNames: storeCoupleNames, setDate: storeDate} =
        headerInfoStore();
    const [isEditing, setIsEditing] = useState(false);

    const {variables, shouldFetch} = useQueryVariables();

    const [initialHeaderInfo, setInitialHeaderInfo] = useState<{
        coupleNames: string;
        date: string;
        headerTitle: string;
        headerDescription: string;
    } | null>(null);

    const [headerTitle, setHeaderTitle] = useState('');
    const [headerDescription, setHeaderDescription] = useState('');
    const [coupleNames, setCoupleNames] = useState('');
    const [date, setDate] = useState('');
    const [photoUrl, setPhotoUrl] = useState('');

    const {data} = useGetHeaderInfoQuery({
        variables,
        fetchPolicy: 'network-only',
        skip: !shouldFetch,
    });

    useEffect(() => {
        if (data?.getHeaderInfo) {
            const {
                coupleNames,
                date,
                headerTitle,
                headerDescription,
                photoUrl,
            } = data.getHeaderInfo;

            setInitialHeaderInfo({
                coupleNames,
                date,
                headerTitle,
                headerDescription,
            });

            setCoupleNames(coupleNames);
            storeCoupleNames(coupleNames);
            setDate(date);
            storeDate(date);
            setHeaderTitle(headerTitle);
            setHeaderDescription(headerDescription);
            setPhotoUrl(photoUrl);
        }
    }, [data]);

    const [updateHeaderInfo] = useUpdateHeaderInfoMutation();

    const handleSave = async () => {
        const {data} = await updateHeaderInfo({
            variables: {
                input: {
                    coupleNames,
                    date,
                    headerTitle,
                    headerDescription,
                },
            },
        });

        if (data?.updateHeaderInfo) {
            const {coupleNames, date, headerTitle, headerDescription} =
                data.updateHeaderInfo;

            setInitialHeaderInfo({
                coupleNames,
                date,
                headerTitle,
                headerDescription,
            });

            setCoupleNames(coupleNames);
            storeCoupleNames(coupleNames);
            setDate(date);
            storeDate(date);
            setHeaderTitle(headerTitle);
            setHeaderDescription(headerDescription);
        }

        setIsEditing(false);
    };

    const cancelEditing = () => {
        if (initialHeaderInfo) {
            setCoupleNames(initialHeaderInfo.coupleNames);
            setDate(initialHeaderInfo.date);
            setHeaderTitle(initialHeaderInfo.headerTitle);
            setHeaderDescription(initialHeaderInfo.headerDescription);
        }
        setIsEditing(false);
    };

    return (
        <div className="pt-28 bg-[#EFF4F2] rounded-bl-[32px] rounded-br-[32px] overflow-x-hidden">
            <div className="flex flex-col-reverse md:flex-row max-w-[1600px] mx-auto p-4 md:p-5 gap-3 md:gap-10">
                <motion.div
                    className="flex-1 flex flex-col justify-center space-y-2"
                    initial={{opacity: 0, x: -50}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 1}}>
                    <Title text="Дорогие" size="xl" />
                    <Title text="родные и близкие!" size="xl" />

                    {isEditing ? (
                        <>
                            <span className="text-[14px] lg:text-[16px]">
                                Ваши имена
                            </span>
                            <Input
                                value={coupleNames}
                                placeholder="Илья & Алиса"
                                onChange={(e) => setCoupleNames(e.target.value)}
                            />
                            <span className="text-[14px] lg:text-[16px]">
                                Дата Вашей свадьбы
                            </span>
                            <Input
                                value={date}
                                placeholder="25.06.2025"
                                onChange={(e) => setDate(e.target.value)}
                            />
                            <span className="text-[14px] lg:text-[16px]">
                                Первая строка
                            </span>
                            <Input
                                value={headerTitle}
                                placeholder="В нашей жизни предстоят счастливые перемены!"
                                onChange={(e) => setHeaderTitle(e.target.value)}
                            />
                            <span className="text-[14px] lg:text-[16px]">
                                Остальной текст
                            </span>
                            <Textarea
                                value={headerDescription}
                                placeholder="Будем рады разделить с Вами чудесный праздник в день нашей свадьбы, которая состоится 21.06.2025"
                                onChange={(e) =>
                                    setHeaderDescription(e.target.value)
                                }
                            />
                            <div className="flex gap-2 pt-2">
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
                            <span className="text-[16px] lg:text-[20px]">
                                {headerTitle}
                            </span>
                            <span className="text-[16px] lg:text-[20px]">
                                {headerDescription}
                            </span>
                            {isAuthenticated && (
                                <Button
                                    className="mt-2 w-max"
                                    onClick={() => setIsEditing(true)}>
                                    Редактировать
                                </Button>
                            )}
                        </>
                    )}
                </motion.div>

                <motion.div
                    className="relative flex-1"
                    initial={{opacity: 0, x: 50}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 1}}>
                    <div className="aspect-square relative w-full h-full max-h-[670px] rounded-[16px] md:rounded-[22px] overflow-hidden">
                        <Image
                            src={`${process.env.NEXT_PUBLIC_IMAGE_SERVER_URL}/${photoUrl}`}
                            fill
                            sizes="100%"
                            quality={100}
                            alt="photo"
                            className="object-cover"
                            priority
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
