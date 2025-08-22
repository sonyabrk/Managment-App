import { useState } from 'react';
import './DeleteModal.scss';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  userName: string;
};

const DeleteModal = ({ isOpen, onClose, onConfirm, userName }: Props) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    setIsDeleting(true);
    try {
      await onConfirm();
    } finally {
      setIsDeleting(false);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="deleteModalOverlay">
      <div className="deleteModalContent">
        <p className='textDelete'>Are you sure you want to delete <strong>{userName}</strong>?</p>
        <p className='textDelete'>This action cannot be undone.</p>
        
        <div className="deleteModalActions">
          <button 
            onClick={onClose}
            disabled={isDeleting}
            className="cancelButton"
          >
            CanCEL
          </button>
          <button 
            onClick={handleConfirm}
            disabled={isDeleting}
            className="deleteButton"
          >
            {isDeleting ? 'DeLETing...' : 'DeLETe'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;