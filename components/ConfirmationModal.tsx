import React from 'react';
import { XIcon } from './Icon';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 animate-fade-in" aria-modal="true" role="dialog">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md m-auto" role="document">
        <div className="p-6">
          <div className="flex justify-between items-start">
            <h2 className="text-xl font-bold text-gray-800">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 rounded-full p-1 -mt-1 -mr-1"
              aria-label="Close"
            >
              <XIcon className="w-6 h-6" />
            </button>
          </div>
          <p className="text-gray-600 mt-2">{message}</p>
        </div>
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end items-center space-x-3 rounded-b-xl">
          <button 
            type="button" 
            onClick={onClose} 
            className="bg-white text-gray-700 font-semibold py-2 px-4 rounded-lg border border-gray-300 hover:bg-gray-100 transition duration-300 ease-in-out">
            Cancel
          </button>
          <button 
            type="button" 
            onClick={onConfirm} 
            className="bg-red-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition duration-300 ease-in-out shadow-sm">
            Confirm
          </button>
        </div>
      </div>
      <style>{`
         @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ConfirmationModal;
