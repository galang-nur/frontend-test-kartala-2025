import { useQuery } from '@tanstack/react-query';
import { fetchUserById } from '../api';

export function useUser(userId: number) {
    return useQuery({
        queryKey: ['users', userId],
        queryFn: () => fetchUserById(userId),
        enabled: !!userId,
        staleTime: 5 * 60 * 1000,
    });
}