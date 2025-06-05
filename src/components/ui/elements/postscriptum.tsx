'use client';
import {motion, useInView} from 'framer-motion';
import {Title} from '../common/title';
import {useEffect, useRef, useState} from 'react';
import {authStore} from '@/store/auth/auth.store';
import {useQueryVariables} from '@/hooks/useQueryVariables';
import {
    useGetPostscriptumQuery,
    useUpdatePostscriptumMutation,
} from '@/graphql/generated/output';
import {Button} from '../common/button';
import {Textarea} from '../common/textarea';
import {toast} from 'sonner';
import {errorHandler} from '@/utils/error-handler';

export default function Postscriptum() {
    const {isAuthenticated} = authStore();
    const ref = useRef(null);
    const isInView = useInView(ref, {once: true, amount: 0.3});

    const [isEditing, setIsEditing] = useState(false);
    const {variables, shouldFetch} = useQueryVariables();

    const [postscriptum, setPostscriptum] = useState('');

    const [initialPostscriptum, setInitialPostscriptum] = useState<string>('');

    const {data} = useGetPostscriptumQuery({
        variables,
        fetchPolicy: 'network-only',
        skip: !shouldFetch,
    });

    useEffect(() => {
        if (data?.getPostscriptum) {
            const {postscriptum} = data.getPostscriptum;

            setInitialPostscriptum(postscriptum);

            setPostscriptum(postscriptum);
        }
    }, [data]);

    const [updatePostscriptum] = useUpdatePostscriptumMutation();

    const handleSave = async () => {
        try {
            const {data} = await updatePostscriptum({
                variables: {
                    input: {
                        postscriptum,
                    },
                },
            });

            if (data?.updatePostscriptum) {
                const {postscriptum} = data.updatePostscriptum;

                setInitialPostscriptum(postscriptum);
                setPostscriptum(postscriptum);
                setIsEditing(false);
            }
        } catch (error) {
            toast.error(errorHandler(error));
        }
    };

    const cancelEditing = () => {
        if (initialPostscriptum) {
            setPostscriptum(initialPostscriptum);
        }
        setIsEditing(false);
    };

    return (
        <div
            className="bg-[#EFF4F2] rounded-[32px] overflow-x-hidden"
            id="postscriptum">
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
                    <Title text="Постскриптум" size="xl" />
                    {isEditing ? (
                        <>
                            <span className="text-[14px] lg:text-[16px]">
                                Текст постскриптума
                            </span>
                            <Textarea
                                className="mt-3"
                                value={postscriptum}
                                placeholder="Приятным комплиментом для нас вместо цветов будет бутылочка алкоголя"
                                onChange={(e) =>
                                    setPostscriptum(e.target.value)
                                }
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
                                {postscriptum}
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
    );
}
