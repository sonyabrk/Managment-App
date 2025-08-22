import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useUsers from "../hooks/useUsers";
import EditModal from "../components/EditModal";
import './UserList.scss';

const UserList = () => {
    const { 
        users = [], 
        loading, 
        error, 
        pagination = { page: 1, totalPages: 1, totalItems: 0,limit: 10 }, 
        loadUsers, 
        addUser 
    } = useUsers();
    
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [localLoading, setLocalLoading] = useState(false);
    const curLim = pagination.limit || 10;

    useEffect(() => {
        setLocalLoading(true);
        const timer = setTimeout(() => {
            loadUsers({ 
                page: pagination.page, 
                limit: pagination.limit 
            }).finally(() => setLocalLoading(false));
        }, 300);

        return () => clearTimeout(timer);
    }, [loadUsers, pagination.limit, pagination.page]);

    const handlePageChange = (newPage: number) => {
        setLocalLoading(true);
        loadUsers({ 
            page: newPage, 
            limit: pagination.limit 
        }).finally(() => setLocalLoading(false));
    };

    const handleCreateUser = async (userData: { name: string; phone: string; email: string }) => {
        try {
            await addUser(userData);
            setIsCreateModalOpen(false);
            await loadUsers({ 
                page: pagination.page, 
                limit: curLim 
            });
        } catch (error) {
            console.error("Error creating user:", error);
        }
    };

    //комбинируем глобальную и локальную загрузку
    const isLoading = loading || localLoading;

    if (isLoading) return <div className="userListLoading">Loading...</div>;
    if (error) return <div className="userListError">Error: {error}</div>;

    return(
        <div className="mainUserList">
            <p className="titleUserList">PEOPLE</p>
            <button className="userListAddButton" onClick={() => setIsCreateModalOpen(true)}>ADD</button>

            <table className="userListTable">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.phone}</td>
                            <td>{user.email}</td>
                            <td>
                                <Link to={`/users/${user.id}`} className="viewUserList">View</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Пагинация */}
            <div className="pagination">
                {Array.from({ length: pagination.totalPages }, (_, i) => (
                    <button
                        key={i + 1}
                        onClick={() => handlePageChange(i + 1)}
                        disabled={pagination.page === i + 1 || isLoading}
                        className={pagination.page === i + 1 ? "active" : ""}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>

            <EditModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                mode="create"
                onSubmit={handleCreateUser}
            />
        </div>
    );
};

export default UserList;