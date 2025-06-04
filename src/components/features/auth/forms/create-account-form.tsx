'use client';

import {useState} from 'react';
import {useForm} from 'react-hook-form';
import {AuthWrapper} from '../auth-wrapper';
import {useCreateUserMutation} from '@/graphql/generated/output';
import {
    createAccountSchema,
    TypeCreateAccountSchema,
} from '@/schemas/auth/create-account.schema';
import {zodResolver} from '@hookform/resolvers/zod';
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
} from '@/components/ui/common/form';
import {Input} from '@/components/ui/common/input';
import {Button} from '@/components/ui/common/button';
import {
    Alert,
    AlertDescription,
    AlertTitle,
} from '@/components/ui/common/alert';
import {CircleCheck} from 'lucide-react';
import {toast} from 'sonner';
import {authStore} from '@/store/auth/auth.store';
import {useAuth} from '@/hooks/useAuth';
import {useRouter} from 'next/navigation';

export function CreateAccountForm() {
    const router = useRouter();
    const [isSuccess, setIsSuccess] = useState(false);
    const {setAccessToken, setUserId} = authStore();
    const {auth} = useAuth();

    const form = useForm<TypeCreateAccountSchema>({
        resolver: zodResolver(createAccountSchema),
        defaultValues: {
            name: '',
            email: '',
            password: '',
        },
    });

    const [create, {loading: isLoadingCreate}] = useCreateUserMutation({
        onCompleted(data) {
            toast.success('Успешная регистрация!');
            auth();
            setAccessToken(data.register.accessToken);
            setUserId(data.register.userId);
            setIsSuccess(true);
            router.push('/');
        },
        onError(errors) {
            toast.error(errors.message);
        },
    });

    const {isValid} = form.formState;

    function onSubmit(data: TypeCreateAccountSchema) {
        create({variables: {data}});
    }

    return (
        <AuthWrapper
            heading="Регистрация в Wedding Invite"
            backButtonLabel="Есть учетная запись? Войти"
            backButtonHref="/account/login">
            {isSuccess ? (
                <div>
                    <Alert>
                        <CircleCheck className="size-4" />
                        <AlertTitle>Успешная регистрация!</AlertTitle>
                        <AlertDescription>
                            Ожидайте подтверждение на вашу почту
                        </AlertDescription>
                    </Alert>
                </div>
            ) : (
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="grig gap-y-3">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>Имя пользователя</FormLabel>
                                    <FormControl>
                                        <Input
                                            disabled={isLoadingCreate}
                                            placeholder="Имя Фамилия"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        Поле для ввода имени
                                    </FormDescription>
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({field}) => (
                                <FormItem className="mt-2">
                                    <FormLabel>Почта</FormLabel>
                                    <FormControl>
                                        <Input
                                            disabled={isLoadingCreate}
                                            placeholder="email@example.com"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        Поле для ввода почты
                                    </FormDescription>
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({field}) => (
                                <FormItem className="mt-2">
                                    <FormLabel>Пароль</FormLabel>
                                    <FormControl>
                                        <Input
                                            disabled={isLoadingCreate}
                                            placeholder="********"
                                            type="password"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        Поле для ввода пароля
                                    </FormDescription>
                                </FormItem>
                            )}
                        />
                        <Button
                            className="mt-4 w-full h-12 rounded-[30px] cursor-pointer"
                            disabled={!isValid || isLoadingCreate}>
                            Зарегистрироваться
                        </Button>
                    </form>
                </Form>
            )}
        </AuthWrapper>
    );
}
