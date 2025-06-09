'use client';

import Image from 'next/image';
import {useEffect, useState} from 'react';
import {Title} from '../common/title';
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
import {uploadWeddingPhoto} from '@/utils/uploadFile';
import {toast} from 'sonner';
import Loader from './loader';
import {errorHandler} from '@/utils/error-handler';

export default function AboutTheEvent() {
    const {isAuthenticated} = authStore();

    const {setCoupleNames: storeCoupleNames, setDate: storeDate} =
        headerInfoStore();
    const [isEditing, setIsEditing] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isUploading, setIsUploading] = useState(false);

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
        try {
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

                setIsEditing(false);
            }
        } catch (error) {
            toast.error(errorHandler(error));
        }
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

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            setIsUploading(true);
            const url = await uploadWeddingPhoto(file, 'headerPhoto');

            if (url) {
                setPhotoUrl(url);
            }
        } catch (error) {
            console.error('Ошибка загрузки файла:', error);
            toast.error('Ошибка загрузки файла');
        } finally {
            setTimeout(() => setIsUploading(false), 2000);
        }
    };

    return (
        <div className="pt-28 bg-[#EFF4F2] rounded-bl-[32px] rounded-br-[32px] overflow-x-hidden">
            <div className="flex flex-col-reverse md:flex-row max-w-[1600px] mx-auto p-4 md:p-5 gap-3 md:gap-10">
                <motion.div
                    className="flex-1 flex flex-col justify-center space-y-2"
                    initial={{opacity: 0, x: -50}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 0.8, delay: 2}}>
                    <Title text="Дорогие" size="xl" className="mb-0" />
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
                    transition={{duration: 0.8, delay: 2}}>
                    <div
                        className="aspect-square relative w-full h-full max-h-[670px] rounded-[16px] md:rounded-[22px] overflow-hidden"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}>
                        {isUploading || !photoUrl ? (
                            <Loader />
                        ) : (
                            <Image
                                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${photoUrl}`}
                                fill
                                sizes="100%"
                                quality={100}
                                alt="photo"
                                className={`object-cover transition duration-500 ${
                                    isHovered ? 'blur-sm scale-105' : ''
                                }`}
                                priority
                            />
                        )}
                        {isAuthenticated && isHovered && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <label className="cursor-pointer font-manrope bg-white text-black px-4 py-2 rounded-lg hover:bg-[#4BBB9B] hover:text-white transition-colors">
                                    Загрузить фото
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept="image/*"
                                        onChange={handleFileUpload}
                                    />
                                </label>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
