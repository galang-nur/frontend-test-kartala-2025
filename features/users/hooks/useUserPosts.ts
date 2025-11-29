import { useQuery } from '@tanstack/react-query';
import { fetchUserPosts } from '../api';

export function useUserPosts(userId: number) {
    return useQuery({
        queryKey: ['users', userId, 'posts'],
        queryFn: () => fetchUserPosts(userId),
        enabled: !!userId,
        staleTime: 5 * 60 * 1000,
    });
}