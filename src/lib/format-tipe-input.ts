export function formatTimeInput(value: string): string {
    // Оставляем только цифры
    const digits = value.replace(/\D/g, '');

    if (digits.length === 0) return '';

    // Часы — максимум 2 цифры и не больше 23
    let hours = digits.substring(0, 2);
    if (hours.length === 1) {
        // Если первая цифра больше 2 — исправляем на 2
        if (+hours[0] > 2) hours = '2';
    } else if (hours.length === 2) {
        if (+hours > 23) hours = '23';
    }

    // Минуты — максимум 2 цифры и не больше 59
    let minutes = digits.substring(2, 4);
    if (minutes.length === 1) {
        // Если первая цифра минут > 5 — исправляем
        if (+minutes[0] > 5) minutes = '5';
    } else if (minutes.length === 2) {
        if (+minutes > 59) minutes = '59';
    }

    // Формируем строку с двоеточием (если есть минуты)
    if (minutes.length > 0) {
        return `${hours}:${minutes}`;
    } else {
        return hours;
    }
}
