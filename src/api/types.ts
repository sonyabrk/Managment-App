//базовый тип пользователя
export interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    createdAt: string;
}

//тип для пагинации
export interface PaginationParams {
    page: number;
    limit: number;
}

//тип ответа для списка пользователей
export interface UsersRes {
    users: User[];
    totalCount: number; 
}