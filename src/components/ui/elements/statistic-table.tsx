'use client';

import {
    useGetGuestAnswersQuery,
    useUpdateGuestAnswersMutation,
} from '@/graphql/generated/output';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../common/table';
import {useQueryVariables} from '@/hooks/useQueryVariables';
import {authStore} from '@/store/auth/auth.store';
import {useEffect, useState} from 'react';
import {StatisticsSummary} from './statistics-summary';
import {Input} from '../common/input';
import {Button} from '../common/button';
import {toast} from 'sonner';
import {Textarea} from '../common/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../common/select';

interface GuestAnswer {
    id: string;
    name: string;
    phone: string;
    attending: boolean;
    alcohol: string;
    message?: string | null;
    specialRequirements?: string | null;
}

type SortField = 'name' | 'phone' | 'attending' | 'alcohol';
type SortOrder = 'asc' | 'desc';

const alcoholMapping: Record<string, string> = {
    champagne: 'Шампанское',
    red: 'Вино красное',
    white: 'Вино белое',
    vodka: 'Водка',
    whiskey: 'Виски',
    cognac: 'Коньяк',
    gin: 'Джин',
    none: 'Не пью алкоголь',
    other: 'Другое',
};

export default function StatisticTable() {
    const {isAuthenticated} = authStore();
    const [guestsAnswers, setGuestsAnswers] = useState<GuestAnswer[]>([]);
    const [sortField, setSortField] = useState<SortField>('name');
    const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
    const [selectedRow, setSelectedRow] = useState<number | null>(null);
    const [editingRow, setEditingRow] = useState<number | null>(null);
    const [editedGuest, setEditedGuest] = useState<GuestAnswer | null>(null);
    const {shouldFetch} = useQueryVariables();

    const {data, refetch} = useGetGuestAnswersQuery({
        variables: {},
        fetchPolicy: 'network-only',
        skip: !shouldFetch || !isAuthenticated,
    });

    const [updateGuestAnswers] = useUpdateGuestAnswersMutation({
        onCompleted: () => {
            toast.success('Данные гостя обновлены');
            setEditingRow(null);
            setEditedGuest(null);
            refetch();
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    useEffect(() => {
        if (data?.getGuestsAnswers) {
            console.log('Полученные данные:', data.getGuestsAnswers);
            setGuestsAnswers(data.getGuestsAnswers);
        }
    }, [data]);

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortOrder('asc');
        }
    };

    const handleEdit = (index: number) => {
        const guest = sortedGuests[index];
        console.log('Редактируемый гость:', guest);
        setEditingRow(index);
        setEditedGuest(guest);
    };

    const handleSave = async () => {
        if (!editedGuest) {
            toast.error(
                'Не удалось сохранить изменения: отсутствуют данные гостя'
            );
            return;
        }

        console.log('Сохраняемые данные:', editedGuest);

        await updateGuestAnswers({
            variables: {
                input: {
                    id: editedGuest.id,
                    name: editedGuest.name,
                    phone: editedGuest.phone,
                    attending: editedGuest.attending,
                    alcohol: editedGuest.alcohol,
                    message: editedGuest.message || undefined,
                    specialRequirements:
                        editedGuest.specialRequirements || undefined,
                },
            },
        });
    };

    const handleCancel = () => {
        setEditingRow(null);
        setEditedGuest(null);
    };

    const sortedGuests = [...guestsAnswers].sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];

        if (typeof aValue === 'boolean' && typeof bValue === 'boolean') {
            return sortOrder === 'asc'
                ? aValue === bValue
                    ? 0
                    : aValue
                    ? -1
                    : 1
                : aValue === bValue
                ? 0
                : aValue
                ? 1
                : -1;
        }

        if (typeof aValue === 'string' && typeof bValue === 'string') {
            return sortOrder === 'asc'
                ? aValue.localeCompare(bValue)
                : bValue.localeCompare(aValue);
        }

        return 0;
    });

    const calculateStatistics = () => {
        const totalGuests = guestsAnswers.length;
        const attendingGuests = guestsAnswers.filter(
            (guest) => guest.attending
        ).length;

        const alcoholStats = guestsAnswers
            .filter((guest) => guest.attending)
            .reduce((acc, guest) => {
                acc[guest.alcohol] = (acc[guest.alcohol] || 0) + 1;
                return acc;
            }, {} as Record<string, number>);

        return {
            totalGuests,
            attendingGuests,
            alcoholStats,
        };
    };

    if (!isAuthenticated) {
        return null;
    }

    if (!sortedGuests.length) {
        return (
            <div className="bg-[#EFF4F2] rounded-[32px] overflow-x-hidden">
                <div className="max-w-[1600px] mx-auto p-4 pt-8 md:p-5 md:pt-10">
                    <h2 className="text-[24px] md:text-[32px] mt-14 font-bold mb-6">
                        Ответы гостей
                    </h2>
                    <div className="text-center py-8 text-gray-500">
                        Гости ещё не заполняли анкету
                    </div>
                </div>
            </div>
        );
    }

    const statistics = calculateStatistics();

    return (
        <div className="bg-[#EFF4F2] rounded-[32px] overflow-x-hidden">
            <div
                className="max-w-[1600px] mx-auto p-4 pt-8 md:p-5 md:pt-10"
                id="table">
                <h2 className="text-[24px] md:text-[32px] mt-14 font-bold mb-6">
                    Ответы гостей
                </h2>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[50px] font-bold">
                                №
                            </TableHead>
                            <TableHead
                                className="cursor-pointer font-bold hover:bg-gray-100"
                                onClick={() => handleSort('name')}>
                                Имя{' '}
                            </TableHead>
                            <TableHead
                                className="cursor-pointer font-bold hover:bg-gray-100"
                                onClick={() => handleSort('phone')}>
                                Телефон{' '}
                            </TableHead>
                            <TableHead
                                className="cursor-pointer font-bold hover:bg-gray-100"
                                onClick={() => handleSort('attending')}>
                                Придет{' '}
                            </TableHead>
                            <TableHead
                                className="cursor-pointer font-bold hover:bg-gray-100"
                                onClick={() => handleSort('alcohol')}>
                                Алкоголь{' '}
                            </TableHead>
                            <TableHead className="font-bold">
                                Сообщение
                            </TableHead>
                            <TableHead className="font-bold">
                                Особые пожелания
                            </TableHead>
                            <TableHead className="font-bold">
                                Действия
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sortedGuests.map(
                            (guest: GuestAnswer, index: number) => (
                                <TableRow
                                    key={index}
                                    className={`transition-colors ${
                                        selectedRow === index
                                            ? 'bg-[#4BBB9B]/20 hover:bg-blue-100'
                                            : 'hover:bg-gray-50'
                                    }`}>
                                    <TableCell>{index + 1}</TableCell>
                                    {editingRow === index ? (
                                        <>
                                            <TableCell>
                                                <Input
                                                    value={
                                                        editedGuest?.name || ''
                                                    }
                                                    onChange={(e) =>
                                                        setEditedGuest(
                                                            (prev) =>
                                                                prev && {
                                                                    ...prev,
                                                                    name: e
                                                                        .target
                                                                        .value,
                                                                }
                                                        )
                                                    }
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Input
                                                    value={
                                                        editedGuest?.phone || ''
                                                    }
                                                    onChange={(e) =>
                                                        setEditedGuest(
                                                            (prev) =>
                                                                prev && {
                                                                    ...prev,
                                                                    phone: e
                                                                        .target
                                                                        .value,
                                                                }
                                                        )
                                                    }
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Select
                                                    value={
                                                        editedGuest?.attending
                                                            ? 'true'
                                                            : 'false'
                                                    }
                                                    onValueChange={(value) =>
                                                        setEditedGuest(
                                                            (prev) =>
                                                                prev && {
                                                                    ...prev,
                                                                    attending:
                                                                        value ===
                                                                        'true',
                                                                }
                                                        )
                                                    }>
                                                    <SelectTrigger className="w-[180px]">
                                                        <SelectValue placeholder="Выберите" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="true">
                                                            Да
                                                        </SelectItem>
                                                        <SelectItem value="false">
                                                            Нет
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </TableCell>
                                            <TableCell>
                                                <Select
                                                    value={
                                                        editedGuest?.alcohol ||
                                                        ''
                                                    }
                                                    onValueChange={(value) =>
                                                        setEditedGuest(
                                                            (prev) =>
                                                                prev && {
                                                                    ...prev,
                                                                    alcohol:
                                                                        value,
                                                                }
                                                        )
                                                    }>
                                                    <SelectTrigger className="w-[180px]">
                                                        <SelectValue placeholder="Выберите" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {Object.entries(
                                                            alcoholMapping
                                                        ).map(
                                                            ([key, label]) => (
                                                                <SelectItem
                                                                    key={key}
                                                                    value={key}>
                                                                    {label}
                                                                </SelectItem>
                                                            )
                                                        )}
                                                    </SelectContent>
                                                </Select>
                                            </TableCell>
                                            <TableCell>
                                                <Textarea
                                                    value={
                                                        editedGuest?.message ||
                                                        ''
                                                    }
                                                    onChange={(e) =>
                                                        setEditedGuest(
                                                            (prev) =>
                                                                prev && {
                                                                    ...prev,
                                                                    message:
                                                                        e.target
                                                                            .value,
                                                                }
                                                        )
                                                    }
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Textarea
                                                    value={
                                                        editedGuest?.specialRequirements ||
                                                        ''
                                                    }
                                                    onChange={(e) =>
                                                        setEditedGuest(
                                                            (prev) =>
                                                                prev && {
                                                                    ...prev,
                                                                    specialRequirements:
                                                                        e.target
                                                                            .value,
                                                                }
                                                        )
                                                    }
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex gap-2">
                                                    <Button
                                                        onClick={handleSave}
                                                        className="bg-[#4BBB9B]">
                                                        Сохранить
                                                    </Button>
                                                    <Button
                                                        onClick={handleCancel}
                                                        variant="secondary">
                                                        Отмена
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </>
                                    ) : (
                                        <>
                                            <TableCell>{guest.name}</TableCell>
                                            <TableCell>{guest.phone}</TableCell>
                                            <TableCell>
                                                {guest.attending ? 'Да' : 'Нет'}
                                            </TableCell>
                                            <TableCell>
                                                {alcoholMapping[
                                                    guest.alcohol
                                                ] || guest.alcohol}
                                            </TableCell>
                                            <TableCell>
                                                {guest.message}
                                            </TableCell>
                                            <TableCell>
                                                {guest.specialRequirements}
                                            </TableCell>
                                            <TableCell>
                                                <Button
                                                    onClick={() =>
                                                        handleEdit(index)
                                                    }
                                                    className="bg-[#4BBB9B]">
                                                    Редактировать
                                                </Button>
                                            </TableCell>
                                        </>
                                    )}
                                </TableRow>
                            )
                        )}
                    </TableBody>
                </Table>
                <StatisticsSummary
                    totalGuests={statistics.totalGuests}
                    attendingGuests={statistics.attendingGuests}
                    alcoholStats={statistics.alcoholStats}
                    alcoholMapping={alcoholMapping}
                />
            </div>
        </div>
    );
}
