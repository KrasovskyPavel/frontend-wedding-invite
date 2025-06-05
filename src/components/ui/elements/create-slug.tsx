'use client';

import {motion} from 'framer-motion';
import {Title} from '../common/title';
import {useEffect, useState} from 'react';
import {authStore} from '@/store/auth/auth.store';
import {useQueryVariables} from '@/hooks/useQueryVariables';
import {
    useGetSlugQuery,
    useUpdatePostscriptumMutation,
    useUpdateSlugMutation,
} from '@/graphql/generated/output';
import {Button} from '../common/button';
import {Input} from '../common/input';
import {toast} from 'sonner';
import {errorHandler} from '@/utils/error-handler';

export default function CreateSlug() {
    const {isAuthenticated} = authStore();

    const [isEditing, setIsEditing] = useState(false);
    const {variables, shouldFetch} = useQueryVariables();

    const [slug, setSlug] = useState('');
    const [initialSlug, setInitialSlug] = useState<string>('');

    const {data} = useGetSlugQuery({
        variables,
        fetchPolicy: 'network-only',
        skip: !shouldFetch,
    });

    useEffect(() => {
        if (data?.getSlug) {
            const {publicSlug} = data.getSlug;
            setInitialSlug(publicSlug);
            setSlug(publicSlug);
        }
    }, [data]);

    const [updateSlug] = useUpdateSlugMutation();

    const handleSave = async () => {
        try {
            const {data} = await updateSlug({
                variables: {
                    input: {
                        publicSlug: slug,
                    },
                },
            });

            if (data?.updateSlug) {
                const {publicSlug} = data.updateSlug;
                setInitialSlug(publicSlug);
                setSlug(publicSlug);
                setIsEditing(false);
            }
        } catch (error) {
            toast.error(errorHandler(error));
        }
    };

    const cancelEditing = () => {
        if (initialSlug) {
            setSlug(initialSlug);
        }
        setIsEditing(false);
    };

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div
            className="bg-[#EFF4F2] rounded-[32px] overflow-x-hidden"
            id="postscriptum">
            <div className="flex flex-col md:flex-row max-w-[1600px] mx-auto p-4 pt-8 md:p-5 md:pt-10">
                <div className="flex-1 flex flex-col">
                    <Title text="Адрес страницы для гостей" size="xl" />
                    {isEditing ? (
                        <>
                            <span className="text-[14px] lg:text-[16px]">
                                Вашe персональное название страницы в адресной
                                строке сайта
                            </span>
                            <Input
                                className="mt-3"
                                value={slug}
                                placeholder="pavel&diana_23.07.2026"
                                onChange={(e) => setSlug(e.target.value)}
                            />
                            <div className="flex gap-2 pt-2 mt-3">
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
                                {slug}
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
                </div>
            </div>
        </div>
    );
}
