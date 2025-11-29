"use client";
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

export function useUserSearch() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const search = searchParams.get('search') || '';

    const setSearch = useCallback((value: string) => {
        const params = new URLSearchParams(searchParams);

        if (value) {
            params.set('search', value);
        } else {
            params.delete('search');
        }

        router.push(`/?${params.toString()}`);
    }, [router, searchParams]);

    return { search, setSearch };
}