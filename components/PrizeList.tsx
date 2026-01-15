
import React from 'react';

interface PrizeListProps {
  prizes: {
    first: number[];
    second: number[];
    third: number[];
  };
  isSpinning: boolean;
  currentTier: 3 | 2 | 1 | 0;
}

const PrizeCategory: React.FC<{ title: string; numbers: number[]; color: string; isLoading: boolean; animationBaseDelay: number }> = ({ title, numbers, color, isLoading, animationBaseDelay }) => (
  <div className="mb-6">
    <h3 className={`text-2xl font-bold mb-3 border-b-2 pb-2 ${color}`}>{title}</h3>
    {isLoading ? (
      <div className="text-gray-300 italic">Đang tìm số may mắn...</div>
    ) : (
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-2 xl:grid-cols-3 gap-2">
        {numbers.length > 0 ? (
          numbers.map((num, index) => (
            <div 
              key={num} 
              className="bg-gray-600 text-white font-bold p-2 rounded-md text-center shadow-lg text-lg animate-pop-in"
              style={{ animationDelay: `${animationBaseDelay + index * 75}ms` }}
            >
              {num}
            </div>
          ))
        ) : (
          <div className="text-gray-400/60 col-span-full">Chưa có kết quả</div>
        )}
      </div>
    )}
  </div>
);


const PrizeList: React.FC<PrizeListProps> = ({ prizes, isSpinning, currentTier }) => {
  return (
    <div className="bg-gray-800/60 backdrop-blur-sm p-6 rounded-lg shadow-xl w-full max-w-md lg:max-w-xs xl:max-w-sm border border-blue-500/30">
       <style>{`
        @keyframes pop-in {
          0% {
            opacity: 0;
            transform: scale(0.5) rotate(-15deg);
          }
          70% {
            transform: scale(1.1) rotate(5deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }
        .animate-pop-in {
          opacity: 0; /* Start hidden */
          animation: pop-in 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
      `}</style>
      <h2 className="text-3xl font-extrabold text-center mb-6 text-blue-300">Kết Quả</h2>
      <PrizeCategory 
        title="Giải Nhất" 
        numbers={prizes.first} 
        color="border-blue-400" 
        isLoading={isSpinning && currentTier === 1} 
        animationBaseDelay={0} 
      />
      <PrizeCategory 
        title="Giải Nhì" 
        numbers={prizes.second} 
        color="border-blue-600" 
        isLoading={isSpinning && currentTier === 2}
        animationBaseDelay={prizes.first.length * 75} 
      />
      <PrizeCategory 
        title="Giải Ba" 
        numbers={prizes.third} 
        color="border-gray-500" 
        isLoading={isSpinning && currentTier === 3}
        animationBaseDelay={(prizes.first.length + prizes.second.length) * 75} 
      />
    </div>
  );
};

export default PrizeList;
