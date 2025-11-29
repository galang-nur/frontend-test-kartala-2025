export function updateSearchParams(
    searchParams: URLSearchParams,
    updates: Record<string, string | number | null | undefined>
): string {
    const params = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === undefined || value === '') {
            params.delete(key);
        } else {
            params.set(key, value.toString());
        }
    });

    return params.toString();
}

