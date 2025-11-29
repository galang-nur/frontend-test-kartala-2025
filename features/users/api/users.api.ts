import axios from '@/lib/axios';
import type { User, Post } from '../types';

export async function fetchUsers(): Promise<User[]> {
    const { data } = await axios.get<User[]>('/users');
    return data;
}

export async function fetchUserById(userId: number): Promise<User> {
    const { data } = await axios.get<User>(`/users/${userId}`);
    return data;
}

export async function fetchUserPosts(userId: number): Promise<Post[]> {
    const { data } = await axios.get<Post[]>(`/users/${userId}/posts`);
    return data;
}