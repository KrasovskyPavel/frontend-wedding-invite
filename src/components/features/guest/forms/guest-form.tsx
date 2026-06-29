'use client';

import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/common/form';
import {Input} from '@/components/ui/common/input';
import {Button} from '@/components/ui/common/button';
import {toast} from 'sonner';
import {
    guestFormSchema,
    type TypeGuestFormSchema,
} from '@/schemas/guest/guest-form.schema';
import {ToggleGroupSwipe} from '@/components/ui/common/toggle-group-swipe';
import {Textarea} from '@/components/ui/common/textarea';
import {CircleCheck} from 'lucide-react';
import {getGuestAnswers, saveGuestAnswers} from '@/lib/guest-answers-storage';

const WEBHOOK_URL = process.env.NEXT_PUBLIC_GSHEET_WEBHOOK_URL?.startsWith(
    'http'
)
    ? process.env.NEXT_PUBLIC_GSHEET_WEBHOOK_URL
    : process.env.NEXT_PUBLIC_GSHEET_WEBHOOK_URL
    ? `https://script.google.com/macros/s/${process.env.NEXT_PUBLIC_GSHEET_WEBHOOK_URL}/exec`
    : '';

export function GuestForm() {
    const form = useForm<TypeGuestFormSchema>({
        resolver: zodResolver(guestFormSchema),
        defaultValues: {
            name: '',
            phone: '',
            attending: true,
            attendingWedding: false,
            attendingSecondDay: true,
            alcohol: '',
            message: '',
            specialRequirements: '',
        },
    });
    const {isValid, isSubmitting} = form.formState;

    async function sendToGoogleSheet(data: TypeGuestFormSchema) {
        if (!WEBHOOK_URL) {
            return;
        }

        await fetch(WEBHOOK_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8',
            },
            body: JSON.stringify({
                ...data,
                // Keep phone as text in Google Sheets (avoid formula parsing)
                phone: `'${data.phone}`,
                createdAt: new Date().toISOString(),
            }),
        });
    }

    async function onSubmit(data: TypeGuestFormSchema) {
        const current = getGuestAnswers();
        current.push({
            id: crypto.randomUUID(),
            ...data,
        });
        saveGuestAnswers(current);

        try {
            await sendToGoogleSheet(data);
        } catch (error) {
            toast.error(
                'Ответ сохранен локально, но не отправлен в Google Таблицу'
            );
        }

        toast.success(
            'Благодарим за ответ! При желании Вы можете заполнить форму и за Ваших близких 🥰',
            {
                duration: 8000,
                position: 'top-center',
                icon: <CircleCheck className="text-[#4BBB9B] size-9 pr-3" />,
                style: {
                    marginTop: '20px',
                    fontSize: '16px',
                },
            }
        );
        form.reset();
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex flex-col mt-5 gap-5">
                <div className="flex gap-5 flex-col md:flex-row">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({field}) => (
                            <FormItem className="w-full">
                                <FormLabel>Имя и Фамилия</FormLabel>
                                <FormControl>
                                    <Input
                                        disabled={isSubmitting}
                                        placeholder="Имя и Фамилия"
                                        {...field}
                                    />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({field}) => (
                            <FormItem className="w-full">
                                <FormLabel>Контактный номер телефона</FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        onChange={(e) => {
                                            let input = e.target.value;

                                            if (!input.startsWith('+375 ')) {
                                                input = '+375 ';
                                            }

                                            const digits = input
                                                .slice(5)
                                                .replace(/\D/g, '')
                                                .slice(0, 9);

                                            let formatted = '+375 ';

                                            if (digits.length > 0)
                                                formatted += digits.substring(
                                                    0,
                                                    2
                                                );
                                            if (digits.length >= 3)
                                                formatted +=
                                                    ' ' +
                                                    digits.substring(2, 5);
                                            if (digits.length >= 6)
                                                formatted +=
                                                    '-' +
                                                    digits.substring(5, 7);
                                            if (digits.length >= 8)
                                                formatted +=
                                                    '-' +
                                                    digits.substring(7, 9);

                                            field.onChange(formatted);
                                        }}
                                        value={field.value || '+375 '}
                                        maxLength={17}
                                        placeholder="+375 29 111-11-11"
                                        disabled={isSubmitting}
                                        type="tel"
                                        inputMode="tel"
                                    />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>
                {/* Приду / Не приду */}
                <FormField
                    control={form.control}
                    name="attending"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Подтвердите ваше присутствие</FormLabel>
                            <FormControl>
                                <ToggleGroupSwipe
                                    value={field.value}
                                    onValueChange={field.onChange}
                                    className="w-full"
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="attendingWedding"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>
                                Вы будете присутствовать на венчании в г.
                                Ляховичи?
                            </FormLabel>
                            <FormControl>
                                <ToggleGroupSwipe
                                    value={field.value}
                                    onValueChange={field.onChange}
                                    className="w-full"
                                    trueLabel="Да"
                                    falseLabel="Нет"
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="attendingSecondDay"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>
                                Планируете ли остаться на 2 день с ночевкой на
                                усадьбе? Вас ждут шашлыки, баня :)
                            </FormLabel>
                            <FormControl>
                                <ToggleGroupSwipe
                                    value={field.value}
                                    onValueChange={field.onChange}
                                    className="w-full"
                                    trueLabel="Да"
                                    falseLabel="Нет"
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                {/* Как добираться до локации */}
                <FormField
                    control={form.control}
                    name="alcohol"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>
                                Как вы планируете добираться до места проведения
                                мероприятия?
                            </FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="Например: на личном авто, с родственниками, на такси и т.д."
                                    {...field}
                                    rows={2}
                                    onInput={(e) => {
                                        const target =
                                            e.target as HTMLTextAreaElement;
                                        target.style.height = 'auto';
                                        target.style.height =
                                            target.scrollHeight + 'px';
                                        field.onChange(target.value);
                                    }}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="message"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>
                                Как планируете уезжать после мероприятия?
                            </FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="Например: на личном авто, с близкими, на такси и т.д."
                                    {...field}
                                    rows={2}
                                    onInput={(e) => {
                                        const target =
                                            e.target as HTMLTextAreaElement;
                                        target.style.height = 'auto';
                                        target.style.height =
                                            target.scrollHeight + 'px';
                                        field.onChange(target.value);
                                    }}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Дополнительные пожелания */}
                <FormField
                    control={form.control}
                    name="specialRequirements"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Дополнительные пожелания</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="Например: диетические ограничения"
                                    {...field}
                                    rows={1}
                                    onInput={(e) => {
                                        const target =
                                            e.target as HTMLTextAreaElement;
                                        target.style.height = 'auto';
                                        target.style.height =
                                            target.scrollHeight + 'px';
                                        field.onChange(target.value);
                                    }}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <span>
                    *После отправки вы можете ещё раз заполнить анкету за ваших
                    близких
                </span>
                {/* Кнопка */}
                <Button
                    type="submit"
                    className="w-full h-[52px] rounded-[30px] font-manrope text-[16px] font-medium bg-[#4BBB9B]"
                    disabled={!isValid || isSubmitting}>
                    Отправить
                </Button>
            </form>
        </Form>
    );
}
