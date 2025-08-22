import { useParams, useNavigate } from "react-router-dom";
import useUsers from "../hooks/useUsers";
import { useState, useEffect } from "react";
import EditModal from '../components/EditModal';
import DeleteModal from '../components/DeleteModal';
import './UserDetails.scss';

const UserDetails = () => {
    const { id } = useParams<{ id: string}>();
    const navigate = useNavigate();
    const { curUser, loading, error, loadUserDetails, delUser, updUser } = useUsers();

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    useEffect(() => {
        if (id) {
            const timeoutId = setTimeout(() => {
            loadUserDetails(id);
            }, 300); 

            return () => clearTimeout(timeoutId); 
        }
    }, [id, loadUserDetails]);

    const handleDeleteConfirmed = async () => {
        if (!id) return;
        await delUser(id);
        navigate('/users'); 
    };

    if (loading) return <div className = "loadingDetails">Loading...</div>;
    if (error) return <div className = "errorDetails">ERRor: { error }</div>;
    if (!curUser) return <div className = "curUserDetails">User not found</div>;

    return(
        <div className = "mainDetails">
            <div className = "containerDetails">
                <p className = "nameDetails">Name: { curUser.name }</p>
                <p className = "phoneDetails">Phone: { curUser.phone }</p>
                <p className = "emailDetails">Email: { curUser.email }</p>
                <button className = "editModalDetails" onClick={ () => setIsEditModalOpen(true) }>EDiT</button>
                <button className = "deleteModalDetails" onClick={ () => setIsDeleteModalOpen(true) }>DeLEte</button>

                <EditModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                mode="edit"
                user={curUser}
                onSubmit={(data) => {
                    if (curUser?.id) {
                        updUser(curUser.id, data); 
                    }
                }}
                />

                <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDeleteConfirmed}
                userName={curUser.name}
                />
            </div>
        </div>
    );
};

export default UserDetails;