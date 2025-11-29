// Pages (main exports)
export { UsersPage } from './pages/UsersPage';
export { UserDetailPage } from './pages/UserDetailPage';

// Components (if needed outside feature)
export { UsersTable } from './components/UsersTable';
export { UserDetail } from './components/UserDetail';
export { UserTableFilter } from './components/UserTableFilter';

// Hooks (if needed outside feature)
export { useUsers, useUser, useUserPosts, useUserSearch } from './hooks';

// Types (public types)
export type { User, Post, Address, Company } from './types';