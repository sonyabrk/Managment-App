import { useState, useCallback } from 'react';
import { 
    fetchUsers,
    fetchUserDetails,
    createUser,
    deleteUser,
    updateUser
} from '../api/usersApi';
import type { User, PaginationParams } from '../api/types';

const useUsers = () => {
    const [users, setUsers] = useState<User[]>([]);  //состояние для хранения списка пользователей
    const [curUser, setCurUser] = useState<User | null>(null);  //состояние для хранения текущего пользователя
    const [loading, setLoading] = useState(false);  //флаг загрузки
    const [error, setError] = useState<string | null>(null); //состояние для хранения ошибки
    const [pagination, setPagin] = useState({
        page: 1,
        totalPages: 1,
        totalItems: 0,
        limit: 10
    });

    //универсальный обработчик ошибок
    const handleError = (error: unknown, defaultMessage: string): string => {
        if (typeof error === 'string') {
            //ошибка уже обработана интерцептором и преобразована в строку
            return error;
        }
        if (error instanceof Error) {
            return error.message;
        }
        return defaultMessage;
    };

    //фун-ия для загрузки списка пользователей
    const loadUsers = useCallback(async (params: PaginationParams) => {
        setLoading(true);
        setError(null);

        try {
            const { users: usersData, totalCount } = await fetchUsers(params);
            setUsers(usersData);
            
            setPagin(prev => ({
                ...prev,
                page: params.page,
                limit: params.limit,
                totalPages: Math.ceil(totalCount / params.limit),
                totalItems: totalCount
            }));
        } catch (error) {
            const errMes = handleError(error, 'Failed to load users');
            setError(errMes);
        } finally {
            setLoading(false);
        }
    }, []);

    //фун-ия для загрузки деталей для пользователя
    const loadUserDetails = useCallback(async (id: string) => {
        setLoading(true);
        setError(null);  //сброс ошибки перед запросом

        try {
            const user = await fetchUserDetails(id);
            setCurUser(user);
        } catch (error) {
            const errMes = handleError(error, 'Failed to load users deatils');
            setError(errMes);       
        } finally {
            setLoading(false);
        }
    }, []);

    //фун-ия создания нового пользователя
    const addUser = async (userInf: Omit<User, 'id' | 'createdAt'>) => {
        setLoading(true);
        setError(null);  //сброс ошибки перед запросом

        try {
            const newUser = await createUser(userInf);
            setUsers(prev => [newUser, ...prev]);
            //обновление пагинации
            setPagin(prev => ({
                ...prev,
                totalItems: prev.totalItems + 1,
                totalPages: Math.ceil((prev.totalItems + 1) / prev.limit)
            }));
            return newUser;
        } catch (error) {
            const errMes = handleError(error, 'Failed to create user');
            setError(errMes);
            throw new Error(errMes);
        } finally {
            setLoading(false);
        }
    };

    //функция для удаления пользователя
    const delUser = async (userId: string) => {
        setLoading(true);
        setError(null);  //сброс ошибки перед запросом

        try {
            await deleteUser(userId);
            setUsers(prev => prev.filter(user => user.id !== userId));
            //обновление пагинации
            setPagin(prev => ({
                ...prev,
                totalItems: prev.totalItems - 1,
                totalPages: Math.ceil((prev.totalItems - 1) / prev.limit)
            }));
            
            //сброс текущего пользователя, если он удален
            if (curUser?.id === userId) {
                setCurUser(null);
            }
        } catch (error) {
            const errMes = handleError(error, 'Failed to delete the user');
            setError(errMes);
            throw new Error(errMes);
        } finally {
            setLoading(false);
        }
    };

    //фун-ия для обновления пользователя
    const updUser = async (userId: string, userInf: Partial<User>) => {
        setLoading(true);
        setError(null);  //сброс ошибки перед запросом

        try {
            const updatedUs = await updateUser(userId, userInf);
            //обновление списка пользователей
            setUsers(prev => 
                prev.map(user => user.id === userId ? updatedUs : user)
            );
            
            //обновление текущего пользователя, если он редактировался
            if (curUser?.id === userId) {
                setCurUser(updatedUs);
            }
            
            return updatedUs;
        } catch (error) {
            const errMes = handleError(error, 'Failed to update users data');
            setError(errMes);
            throw new Error(errMes);
        } finally {
            setLoading(false);
        }
    };
    return {
        users,
        curUser,
        loading,
        error,
        pagination,
        loadUsers,
        loadUserDetails,
        addUser,
        delUser,
        updUser
    };
};

export default useUsers;