
import React from 'react';
import type { Prize } from '../types';

interface ResultModalProps {
  prize: Prize | null;
  onClose: () => void;
}

const ResultModal: React.FC<ResultModalProps> = ({ prize, onClose }) => {
  if (!prize) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300">
      <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 m-4 max-w-sm w-full text-center transform transition-all duration-300 scale-100 animate-fade-in-up">
        <h2 className="text-2xl font-bold text-yellow-400 mb-2">Chúc Mừng!</h2>
        <p className="text-gray-300 mb-6 text-lg">Bạn đã trúng:</p>
        <div 
          className="text-4xl font-extrabold py-4 px-6 rounded-lg shadow-inner"
          style={{ backgroundColor: prize.color, color: prize.textColor }}
        >
          {prize.label}
        </div>
        <button
          onClick={onClose}
          className="mt-8 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-500"
        >
          Quay Lần Nữa
        </button>
      </div>
      <style>{`
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ResultModal;
