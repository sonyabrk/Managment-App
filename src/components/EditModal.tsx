import { useState, useEffect, useCallback } from 'react';
import type { User } from '../api/types';
import './EditModal.scss';

type Props = {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: FormData) => void;
    mode: 'create' | 'edit';
    user?: User;
};

type FormData = {
    name: string;
    phone: string;
    email: string;
};

const EditModal = ({ isOpen, onClose, onSubmit, mode, user }: Props) => {
  const [formData, setFormData] = useState<FormData>({ 
    name: '', 
    phone: '', 
    email: '' 
  });

  useEffect(() => {
    setFormData(
      mode === 'edit' && user 
        ? { 
            name: user.name,  
            phone: user.phone,
            email: user.email 
          }
        : { 
            name: '',  
            phone: '',
            email: ''
          }
    );
  }, [mode, user]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  }, [formData, onSubmit, onClose]);

  if (!isOpen) return null;

  return (
    <div className = "editModalOverlay">
        <div className = "editModalContent">
            <form onSubmit = {handleSubmit}>
                <div className="editGroup">
                    <label>Name* : </label>
                    <input
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    />
                </div>
                <div className="editGroup">
                    <label>Phone* : </label>
                    <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required
                    />
                </div>
                <div className="editGroup">
                    <label>Email : </label>
                    <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                </div>
                <div className='editActions'>
                  <button type="submit">DoNE</button>
                  <button type="button" onClick={onClose}>CanCEL</button>
                </div>
            </form>
        </div>
    </div>
  );
};

export default EditModal;