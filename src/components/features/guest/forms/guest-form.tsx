'use client';

import {useForm} from 'react-hook-form';
import {useLoginUserMutation} from '@/graphql/generated/output';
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
import {useRouter} from 'next/navigation';
import {useAuth} from '@/hooks/useAuth';
import {
    guestFormSchema,
    type TypeGuestFormSchema,
} from '@/schemas/guest/guest-form.schema';
import {RadioGroup, RadioGroupItem} from '@/components/ui/common/radio-group';
import {ToggleGroupSwipe} from '@/components/ui/common/toggle-group-swipe';

export function GuestForm() {
    const router = useRouter();
    const {auth} = useAuth();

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

    const [login, {loading: isLoadingLogin}] = useLoginUserMutation({
        onCompleted() {
            auth();
            toast.success('Успешная авторизация!');
            router.push('/dashboard');
        },
        onError(errors) {
            toast.error(errors.message);
        },
    });

    const {isValid} = form.formState;

    function onSubmit(data: TypeGuestFormSchema) {
        console.log(data);
    }

    console.log(form.formState.errors);

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex flex-col">
                <div className="flex gap-5">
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
                                        disabled={isLoadingLogin}
                                        placeholder="+375"
                                        {...field}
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
                            <FormControl>
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    value={field.value}
                                    defaultValue="champagne"
                                    className="flex flex-wrap gap-4">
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
                                    <RadioGroupItem value="cognac">
                                        Коньяк
                                    </RadioGroupItem>
                                    <RadioGroupItem value="gin">
                                        Джин
                                    </RadioGroupItem>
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
                <FormField
                    control={form.control}
                    name="message"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>
                                Ваш предпочтительный вид алкоголя
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Опишите ваш вариант"
                                    {...field}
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
                                <Input
                                    placeholder="Например, диетические ограничения"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Кнопка */}
                <Button
                    type="submit"
                    className="w-full bg-[#4BBB9B]"
                    disabled={!form.formState.isValid}>
                    Отправить
                </Button>
            </form>
        </Form>
    );
}
