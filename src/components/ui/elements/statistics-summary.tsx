import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../common/table';
import {useState} from 'react';

interface StatisticsSummaryProps {
    totalGuests: number;
    attendingGuests: number;
    alcoholStats: Record<string, number>;
    alcoholMapping: Record<string, string>;
}

export function StatisticsSummary({
    totalGuests,
    attendingGuests,
    alcoholStats,
    alcoholMapping,
}: StatisticsSummaryProps) {
    const [selectedRow, setSelectedRow] = useState<number | null>(null);

    return (
        <div className="mt-12" id="statistics">
            <h3 className="text-xl text-center font-semibold mb-4">
                Статистика Ответов
            </h3>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="font-bold">Показатель</TableHead>
                        <TableHead className="font-bold">Значение</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow
                        className={`cursor-pointer transition-colors ${
                            selectedRow === 0
                                ? 'bg-blue-50 hover:bg-blue-100'
                                : 'hover:bg-gray-50'
                        }`}
                        onClick={() =>
                            setSelectedRow(selectedRow === 0 ? null : 0)
                        }>
                        <TableCell>Всего ответов</TableCell>
                        <TableCell>{totalGuests}</TableCell>
                    </TableRow>
                    <TableRow
                        className={`cursor-pointer transition-colors ${
                            selectedRow === 1
                                ? 'bg-blue-50 hover:bg-blue-100'
                                : 'hover:bg-gray-50'
                        }`}
                        onClick={() =>
                            setSelectedRow(selectedRow === 1 ? null : 1)
                        }>
                        <TableCell>Всего придет гостей</TableCell>
                        <TableCell>{attendingGuests}</TableCell>
                    </TableRow>
                    {Object.entries(alcoholStats).map(
                        ([alcohol, count], index) => (
                            <TableRow
                                key={alcohol}
                                className={`cursor-pointer transition-colors ${
                                    selectedRow === index + 2
                                        ? 'bg-[#4BBB9B]/20 hover:bg-blue-100'
                                        : 'hover:bg-gray-50'
                                }`}
                                onClick={() =>
                                    setSelectedRow(
                                        selectedRow === index + 2
                                            ? null
                                            : index + 2
                                    )
                                }>
                                <TableCell>
                                    {alcoholMapping[alcohol] || alcohol}
                                </TableCell>
                                <TableCell>{count}</TableCell>
                            </TableRow>
                        )
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
