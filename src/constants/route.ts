export interface IRoute {
    path: string;
    label: string;
    private?: boolean;
}

export const routes: IRoute[] = [
    {path: '#about', label: 'О мероприятии'},
    {path: '#location', label: 'Локация'},
    {path: '#dress-code', label: 'Дресс-код'},
    {path: '#program', label: 'Программа'},
    {path: '#form', label: 'Анкета гостя'},
    {path: '#postscriptum', label: 'Постскриптум'},
    {path: '/statistic', label: 'Статистика', private: true},
    {path: '/account/login', label: 'Выход', private: true},
];
