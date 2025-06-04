import {PropsWithChildren} from 'react';
import {Button} from '@/components/ui/common/button';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/common/card';
import Link from 'next/link';

interface Props {
    heading: string;
    backButtonLabel?: string;
    backButtonHref?: string;
}

export function AuthWrapper({
    children,
    heading,
    backButtonLabel,
    backButtonHref,
}: PropsWithChildren<Props>) {
    return (
        <div className="flex h-full items-center justify-center p-4 bg-[#EFF4F2]">
            <Card className="w-[450px]">
                <CardHeader className="flex flex-row items-center justify-center gap-x-4">
                    <CardTitle>{heading}</CardTitle>
                </CardHeader>
                <CardContent>{children}</CardContent>
                <CardFooter className="-mt-2 flex flex-col gap-2">
                    {backButtonLabel && backButtonHref && (
                        <Button variant="ghost" className="w-full">
                            <Link href={backButtonHref}>{backButtonLabel}</Link>
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
}
