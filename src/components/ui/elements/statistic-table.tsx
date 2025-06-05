'use client';

import {useGetGuestAnswersQuery} from '@/graphql/generated/output';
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

interface GuestAnswer {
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
    const {shouldFetch} = useQueryVariables();

    const {data} = useGetGuestAnswersQuery({
        variables: {},
        fetchPolicy: 'network-only',
        skip: !shouldFetch || !isAuthenticated,
    });

    useEffect(() => {
        if (data?.getGuestsAnswers) {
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
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sortedGuests.map(
                            (guest: GuestAnswer, index: number) => (
                                <TableRow
                                    key={index}
                                    className={`cursor-pointer transition-colors ${
                                        selectedRow === index
                                            ? 'bg-[#4BBB9B]/20 hover:bg-blue-100'
                                            : 'hover:bg-gray-50'
                                    }`}
                                    onClick={() =>
                                        setSelectedRow(
                                            selectedRow === index ? null : index
                                        )
                                    }>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{guest.name}</TableCell>
                                    <TableCell>{guest.phone}</TableCell>
                                    <TableCell>
                                        {guest.attending ? 'Да' : 'Нет'}
                                    </TableCell>
                                    <TableCell>
                                        {alcoholMapping[guest.alcohol] ||
                                            guest.alcohol}
                                    </TableCell>
                                    <TableCell>{guest.message}</TableCell>
                                    <TableCell>
                                        {guest.specialRequirements}
                                    </TableCell>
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
