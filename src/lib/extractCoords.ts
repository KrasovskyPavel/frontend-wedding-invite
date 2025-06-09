export function extractCoords(link: string): string {
    try {
        const url = new URL(link);
        const coordsMatch = url.searchParams.get('text');
        return coordsMatch || '37.6156,55.7522';
    } catch {
        return '37.6156,55.7522';
    }
}
