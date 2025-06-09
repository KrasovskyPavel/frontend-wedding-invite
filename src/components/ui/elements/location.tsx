'use client';

import Image from 'next/image';
import {Title} from '../common/title';
import {motion} from 'framer-motion';
import {useEffect, useRef, useState} from 'react';
import {authStore} from '@/store/auth/auth.store';
import {useQueryVariables} from '@/hooks/useQueryVariables';
import {
    useGetLocationInfoQuery,
    useUpdateLocationInfoMutation,
} from '@/graphql/generated/output';
import {Input} from '../common/input';
import {Button} from '../common/button';
import {Textarea} from '../common/textarea';
import {uploadWeddingPhoto} from '@/utils/uploadFile';
import {toast} from 'sonner';
import Loader from './loader';
import {errorHandler} from '@/utils/error-handler';
import {extractCoords} from '@/lib/extractCoords';
import {MapPin} from 'lucide-react';

export default function Location() {
    const {isAuthenticated} = authStore();
    const ref = useRef(null);

    const [isEditing, setIsEditing] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const {variables, shouldFetch} = useQueryVariables();

    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [photoUrl, setPhotoUrl] = useState('');
    const [mapLink, setMapLink] = useState('');

    const [initialLocationInfo, setInitialLocationInfo] = useState<{
        name: string;
        address: string;
        photoUrl: string;
        mapLink: string;
    } | null>(null);

    const {data} = useGetLocationInfoQuery({
        variables,
        fetchPolicy: 'network-only',
        skip: !shouldFetch,
    });

    useEffect(() => {
        if (data?.getLocationInfo) {
            const {name, address, photo, mapLink} = data.getLocationInfo;

            setInitialLocationInfo({
                name,
                address,
                photoUrl: photo,
                mapLink,
            });

            setName(name);
            setAddress(address);
            setPhotoUrl(photo);
            setMapLink(mapLink ?? '');
        }
    }, [data]);

    const [updateLocationInfo] = useUpdateLocationInfoMutation();

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            setIsUploading(true);
            const url = await uploadWeddingPhoto(file, 'location');

            if (url) {
                setPhotoUrl(url);
                await updateLocationInfo({
                    variables: {
                        input: {
                            name,
                            address,
                            photo: url,
                            mapLink: '',
                        },
                    },
                });
            }
        } catch (error) {
            console.error('Ошибка загрузки файла:', error);
            toast.error('Ошибка загрузки файла');
        } finally {
            setTimeout(() => setIsUploading(false), 2000);
        }
    };

    const handleSave = async () => {
        try {
            const {data} = await updateLocationInfo({
                variables: {
                    input: {
                        name,
                        address,
                        photo: photoUrl,
                        mapLink,
                    },
                },
            });

            if (data?.updateLocationInfo) {
                const {name, address, photo} = data.updateLocationInfo;

                setInitialLocationInfo({
                    name,
                    address,
                    photoUrl: photo,
                    mapLink,
                });

                setName(name);
                setAddress(address);
                setPhotoUrl(photo);
                setIsEditing(false);
            }
        } catch (error) {
            toast.error(errorHandler(error));
        }
    };

    const cancelEditing = () => {
        if (initialLocationInfo) {
            setName(initialLocationInfo.name);
            setAddress(initialLocationInfo.address);
            setPhotoUrl(initialLocationInfo.photoUrl);
        }
        setIsEditing(false);
    };

    return (
        <div
            className="bg-[#EFF4F2] rounded-[32px] overflow-x-hidden "
            id="location">
            <div
                className="max-w-[1600px] mx-auto p-4 pt-8 md:p-5 md:pt-10"
                ref={ref}>
                <Title text="Локация" size="xl" />
                <div className="flex flex-col md:flex-row gap-3 md:gap-10">
                    <motion.div
                        className="flex-1 aspect-square relative w-full h-full max-h-[362px] rounded-[16px] md:rounded-[22px] overflow-hidden"
                        initial={{opacity: 0, x: -50}}
                        animate={{opacity: 1, x: 0}}
                        transition={{duration: 0.8, delay: 2}}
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
                                alt="location"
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
                    </motion.div>
                    <motion.div
                        className="flex-1 flex flex-col"
                        initial={{opacity: 0, x: 50}}
                        animate={{opacity: 1, x: 0}}
                        transition={{duration: 0.8, delay: 2}}>
                        {isEditing ? (
                            <>
                                <span className="text-[14px] lg:text-[16px]">
                                    Название места
                                </span>
                                <Input
                                    className="mt-3"
                                    value={name}
                                    placeholder="Ресторан 'У моря'"
                                    onChange={(e) => setName(e.target.value)}
                                />
                                <span className="text-[14px] lg:text-[16px] mt-3">
                                    Адрес
                                </span>
                                <Textarea
                                    className="mt-3"
                                    value={address}
                                    placeholder="ул. Морская, 123"
                                    onChange={(e) => setAddress(e.target.value)}
                                />
                                <span className="text-[14px] lg:text-[16px] mt-3">
                                    Ссылка на Яндекс.Карты
                                </span>
                                <Input
                                    className="mt-3"
                                    value={mapLink}
                                    placeholder="https://yandex.by/maps/-/CHSjiRiC"
                                    onChange={(e) => setMapLink(e.target.value)}
                                />
                                <div className="flex gap-2 pt-2 mt-3">
                                    <Button onClick={handleSave}>
                                        Сохранить
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        onClick={cancelEditing}>
                                        Отмена
                                    </Button>
                                </div>
                            </>
                        ) : (
                            <>
                                <span className="text-[16px] lg:text-[20px] font-bold">
                                    {name}
                                </span>
                                <span className="text-[16px] lg:text-[20px]">
                                    {address}
                                </span>
                                <a
                                    href={mapLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="relative w-60 h-30 mt-4 block rounded-[16px] overflow-hidden border border-[#ccc] group transition">
                                    <Image
                                        src={`https://static-maps.yandex.ru/1.x/?lang=ru_RU&ll=${extractCoords(
                                            mapLink
                                        )}&z=15&l=map&size=600,300`}
                                        alt="Карта локации"
                                        quality={100}
                                        fill
                                        className="object-cover transition duration-500 blur-xs group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                        <MapPin className="w-10 h-10 text-[#4BBB9B] drop-shadow-md" />
                                        <span className="font-manrope text-[14px]">
                                            Посмотреть на карте
                                        </span>
                                    </div>
                                </a>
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
                </div>
            </div>
        </div>
    );
}
