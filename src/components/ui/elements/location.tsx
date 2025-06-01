'use client';

import Image from 'next/image';
import {Title} from '../common/title';
import location from 'public/location.png';
import {motion, useInView} from 'framer-motion';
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

export default function Location() {
    const {isAuthenticated} = authStore();
    const ref = useRef(null);
    const isInView = useInView(ref, {once: true, amount: 0.3});

    const [isEditing, setIsEditing] = useState(false);
    const {variables, shouldFetch} = useQueryVariables();

    const [name, setName] = useState('');
    const [address, setAddress] = useState('');

    const [initialLocationInfo, setInitialLocationInfo] = useState<{
        name: string;
        address: string;
    } | null>(null);

    const {data} = useGetLocationInfoQuery({
        variables,
        fetchPolicy: 'network-only',
        skip: !shouldFetch,
    });

    useEffect(() => {
        if (data?.getLocationInfo) {
            const {name, address} = data.getLocationInfo;

            setInitialLocationInfo({
                name,
                address,
            });

            setName(name);
            setAddress(address);
        }
    }, [data]);

    const [updateLocationInfo] = useUpdateLocationInfoMutation();

    const handleSave = async () => {
        const {data} = await updateLocationInfo({
            variables: {
                input: {
                    name,
                    address,
                    mapLink: '',
                    photo: '',
                },
            },
        });

        if (data?.updateLocationInfo) {
            const {name, address} = data.updateLocationInfo;

            setInitialLocationInfo({
                name,
                address,
            });

            setName(name);
            setAddress(address);
        }

        setIsEditing(false);
    };

    const cancelEditing = () => {
        if (initialLocationInfo) {
            setName(initialLocationInfo.name);
            setAddress(initialLocationInfo.address);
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
                        animate={
                            isInView ? {opacity: 1, x: 0} : {opacity: 0, x: -50}
                        }
                        transition={{duration: 0.8}}>
                        <Image
                            src={location}
                            fill
                            sizes="100%"
                            quality={100}
                            alt="location"
                            className="object-cover"
                            priority
                        />
                    </motion.div>
                    <motion.div
                        className="flex-1 flex flex-col"
                        initial={{opacity: 0, x: 50}}
                        animate={
                            isInView ? {opacity: 1, x: 0} : {opacity: 0, x: 50}
                        }
                        transition={{duration: 0.8}}>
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
