export interface GuestAnswer {
    id: string;
    name: string;
    phone: string;
    attending: boolean;
    attendingWedding: boolean;
    attendingSecondDay: boolean;
    alcohol: string;
    message?: string | null;
    specialRequirements?: string | null;
}

const STORAGE_KEY = 'guest-answers';

export const getGuestAnswers = (): GuestAnswer[] => {
    if (typeof window === 'undefined') {
        return [];
    }

    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        return [];
    }

    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

export const saveGuestAnswers = (answers: GuestAnswer[]) => {
    if (typeof window === 'undefined') {
        return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
};
