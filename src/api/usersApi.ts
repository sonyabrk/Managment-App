import apiClient from './apiClient.ts';
import type { User , PaginationParams , UsersRes } from './types.ts';

const USERS_ENDPOINT = '/users';

//получение списка пользователей (GET)
export const fetchUsers = async (params: PaginationParams): Promise<UsersRes> => {
    try {
        const response = await apiClient.get('/users', {
            params: {
                page: params.page,
                limit: params.limit,
            }
        });

        const countResponse = await apiClient.get('/users');
        const totalCount = countResponse.data.length;
        
        return {
            users: response.data,
            totalCount: totalCount
        };
    } catch (error) {
        console.error('API Error in fetchUsers:', error);
        throw error;
    }
};

//получение 1го пользователя (GET)
export const fetchUserDetails = async (userId: string): Promise<User> => {
    const response = await apiClient.get<User>(`${USERS_ENDPOINT}/${userId}`);
    return response.data;
};

//создание нового пользователя (POST)
export const createUser = async (userData: Omit<User, 'id' | 'createdAt'>): Promise<User> => {
    const response = await apiClient.post<User>(USERS_ENDPOINT, {
        user: userData 
    });
    return response.data;
};

//обновление для имеющегося пользователя (PUT)
export const updateUser = async (userId: string, userData: Partial<User>): Promise<User> => {
    const response = await apiClient.put<User>(`${USERS_ENDPOINT}/${userId}`, userData);
    return response.data;
};

//удаление пользователя (DELETE)
export const deleteUser = async (userId: string): Promise<void> => {
    await apiClient.delete<User>(`${USERS_ENDPOINT}/${userId}`);
};