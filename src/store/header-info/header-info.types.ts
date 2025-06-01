export interface HeaderInfoStore {
    coupleNames: string;
    date: string;
    setCoupleNames: (coupleNames: string) => void;
    setDate: (date: string) => void;
}
