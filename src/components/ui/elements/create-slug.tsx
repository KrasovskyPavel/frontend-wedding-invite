'use client';

import {Title} from '../common/title';
import {useState} from 'react';
import {Button} from '../common/button';
import {Input} from '../common/input';
import {toast} from 'sonner';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/common/dialog';
import {Copy} from 'lucide-react';
import {SITE_CONTENT} from '@/constants/site-content';
import {getAppUrl} from '@/lib/get-app-url';

export default function CreateSlug() {
    const appUrl = getAppUrl();

    const [isEditing, setIsEditing] = useState(false);

    const [slug, setSlug] = useState(SITE_CONTENT.publicSlug);
    const [initialSlug, setInitialSlug] = useState<string>(
        SITE_CONTENT.publicSlug
    );

    const handleSave = async () => {
        setInitialSlug(slug);
        setIsEditing(false);
        toast.success('Ссылка обновлена локально');
    };

    const cancelEditing = () => {
        if (initialSlug) {
            setSlug(initialSlug);
        }
        setIsEditing(false);
    };

    const handleCopyLink = async () => {
        const link = `${appUrl}/${slug}`;
        try {
            await navigator.clipboard.writeText(link);
            toast.success('Ссылка скопирована в буфер обмена', {
                position: 'top-center',
                style: {marginTop: '30px'},
            });
        } catch (error) {
            toast.error('Не удалось скопировать ссылку');
        }
    };

    return (
        <div
            className="bg-[#EFF4F2] rounded-[32px] overflow-x-hidden"
            id="postscriptum">
            <div className="flex flex-col md:flex-row max-w-[1600px] mx-auto p-4 pt-8 md:p-5 md:pt-10">
                <div className="flex-1 flex flex-col">
                    <Title
                        text="Адрес страницы для гостей"
                        size="xl"
                        className="text-[32px]/[32px]"
                    />
                    {isEditing ? (
                        <>
                            <span className="text-[14px] lg:text-[16px]">
                                Вашe персональное название страницы в адресной
                                строке сайта
                            </span>
                            <Input
                                className="mt-3"
                                value={slug}
                                placeholder="pavel-diana_23.07.2026"
                                onChange={(e) => {
                                    const raw = e.target.value;

                                    const safeSlug = raw
                                        .toLowerCase()
                                        .replace(/\s+/g, '-') // пробелы на дефисы
                                        .replace(/[^a-z0-9-_\.]/g, ''); // всё кроме латиницы, цифр, - _ .

                                    setSlug(safeSlug);
                                }}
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
                            <div className="flex gap-2 mt-2">
                                <Button
                                    className="w-max"
                                    onClick={() => setIsEditing(true)}>
                                    Редактировать
                                </Button>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="w-max">
                                            Cсылка для гостей
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="bg-[#EFF4F2] sm:max-w-[425px]">
                                        <DialogHeader>
                                            <DialogTitle>
                                                Ссылка для гостей
                                            </DialogTitle>
                                        </DialogHeader>
                                        <div className="flex flex-col gap-4 py-4">
                                            <div className="flex items-center gap-2">
                                                <Input
                                                    readOnly
                                                    value={`${appUrl}/${slug}`}
                                                    className="flex-1"
                                                />
                                                <Button
                                                    size="icon"
                                                    variant="outline"
                                                    onClick={handleCopyLink}>
                                                    <Copy className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
