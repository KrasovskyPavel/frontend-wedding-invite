'use client';

import {useForm} from 'react-hook-form';
import {AuthWrapper} from '../auth-wrapper';
import {useLoginUserMutation} from '@/graphql/generated/output';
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
import {toast} from 'sonner';
import {loginSchema, TypeLoginSchema} from '@/schemas/auth/login.schema';
import {useRouter} from 'next/navigation';
import {useAuth} from '@/hooks/useAuth';
import {authStore} from '@/store/auth/auth.store';

export function LoginForm() {
    const router = useRouter();
    const {auth} = useAuth();
    const {setAccessToken, setUserId} = authStore();

    const form = useForm<TypeLoginSchema>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const [login, {loading: isLoadingLogin}] = useLoginUserMutation({
        onCompleted(data) {
            auth();
            setAccessToken(data.login.accessToken);
            setUserId(data.login.userId);
            toast.success('Успешная авторизация!');
            router.push('/');
        },
        onError(errors) {
            toast.error(errors.message);
        },
    });

    const {isValid} = form.formState;

    function onSubmit(data: TypeLoginSchema) {
        login({variables: {data}});
    }

    return (
        <AuthWrapper
            heading="Авторизация в Wedding Invite"
            backButtonLabel="Нет аккаунта? Зарегистрируйтесь"
            backButtonHref="/account/create">
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="grig gap-y-3">
                    <FormField
                        control={form.control}
                        name="email"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel>Почта</FormLabel>
                                <FormControl>
                                    <Input
                                        disabled={isLoadingLogin}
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
                                        disabled={isLoadingLogin}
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
                        disabled={!isValid || isLoadingLogin}>
                        Войти
                    </Button>
                </form>
            </Form>
        </AuthWrapper>
    );
}
