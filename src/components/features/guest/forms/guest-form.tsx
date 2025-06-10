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
import {RadioGroup, RadioGroupItem} from '@/components/ui/common/radio-group';
import {ToggleGroupSwipe} from '@/components/ui/common/toggle-group-swipe';
import {Textarea} from '@/components/ui/common/textarea';
import {useQueryVariables} from '@/hooks/useQueryVariables';
import {CircleCheck} from 'lucide-react';
import {motion, AnimatePresence} from 'framer-motion';
import {useCreateGuestAnswersMutation} from '@/graphql/generated/output';

export function GuestForm() {
    const {variables} = useQueryVariables();

    const form = useForm<TypeGuestFormSchema>({
        resolver: zodResolver(guestFormSchema),
        defaultValues: {
            name: '',
            phone: '',
            attending: true,
            alcohol: 'champagne',
            message: '',
            specialRequirements: '',
        },
    });

    const [createGuestAnswers, {loading: isLoadingLogin}] =
        useCreateGuestAnswersMutation({
            onCompleted() {
                toast.success(
                    'Благодарим за ответ! При желании Вы можете заполнить форму и за Ваших близких 🥰',
                    {
                        duration: 8000,
                        position: 'top-center',
                        icon: (
                            <CircleCheck className="text-[#4BBB9B] size-9 pr-3" />
                        ),
                        style: {
                            marginTop: '20px',
                            fontSize: '16px',
                        },
                    }
                );
                form.reset();
            },
            onError(errors) {
                toast.error(errors.message, {position: 'top-center'});
            },
        });

    const {isValid} = form.formState;

    function onSubmit(data: TypeGuestFormSchema) {
        createGuestAnswers({
            variables: {
                input: data,
                userId: variables.userId,
                publicSlug: variables.publicSlug,
            },
        });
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
                                        disabled={isLoadingLogin}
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
                                        disabled={isLoadingLogin}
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
                {/* Радиогруппа алкоголь */}
                <FormField
                    control={form.control}
                    name="alcohol"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>
                                Какой вид алкоголя предпочитаете?
                            </FormLabel>
                            <FormControl className="mt-2">
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    value={field.value}
                                    defaultValue="champagne"
                                    className="flex flex-wrap flex-col md:flex-row gap-4">
                                    <RadioGroupItem value="champagne">
                                        Шампанское
                                    </RadioGroupItem>
                                    <RadioGroupItem value="red">
                                        Вино красное
                                    </RadioGroupItem>
                                    <RadioGroupItem value="white">
                                        Вино белое
                                    </RadioGroupItem>
                                    <RadioGroupItem value="vodka">
                                        Водка
                                    </RadioGroupItem>
                                    <RadioGroupItem value="whiskey">
                                        Виски
                                    </RadioGroupItem>
                                    {/* <RadioGroupItem value="cognac">
                                        Коньяк
                                    </RadioGroupItem>
                                    <RadioGroupItem value="gin">
                                        Джин
                                    </RadioGroupItem> */}
                                    <RadioGroupItem value="none">
                                        Не пью алкоголь
                                    </RadioGroupItem>
                                    <RadioGroupItem value="other">
                                        Другое
                                    </RadioGroupItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Поле «Другое» */}
                <AnimatePresence>
                    {form.watch('alcohol') === 'other' && (
                        <motion.div
                            initial={{opacity: 0, y: -10}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: -10}}
                            transition={{duration: 0.2}}>
                            <FormField
                                control={form.control}
                                name="message"
                                render={({field}) => (
                                    <FormItem>
                                        <FormControl>
                                            <Input
                                                placeholder="Ваш предпочтительный вид алкоголя"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Дополнительные пожелания */}
                <FormField
                    control={form.control}
                    name="specialRequirements"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Дополнительные пожелания</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="Например, диетические ограничения"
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
                    disabled={!isValid}>
                    Отправить
                </Button>
            </form>
        </Form>
    );
}
