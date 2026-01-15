
import React, { useState, useEffect, useCallback } from 'react';
import Wheel from './components/Wheel';
import Pointer from './components/Pointer';
import PrizeList from './components/PrizeList';

// Helper function to shuffle an array
const shuffle = <T,>(array: T[]): T[] => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
  return array;
};

type SpinTier = 3 | 2 | 1 | 0; // 3: Third, 2: Second, 1: First, 0: Done

const App: React.FC = () => {
  // FIX: Added missing '=' in useState destructuring. This was causing a syntax error.
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinTrigger, setSpinTrigger] = useState(0);
  const [shuffledPool, setShuffledPool] = useState<number[]>([]);
  const [currentPrizeTier, setCurrentPrizeTier] = useState<SpinTier>(3);
  const [prizes, setPrizes] = useState<{ first: number[], second: number[], third: number[] }>({
    first: [],
    second: [],
    third: [],
  });

  // The prize pool is now from 1 to 200
  const initializeAndShuffle = useCallback(() => {
    const numbers = Array.from({ length: 200 }, (_, i) => i + 1);
    setShuffledPool(shuffle(numbers));
  }, []);

  useEffect(() => {
    initializeAndShuffle();
  }, [initializeAndShuffle]);

  const resetGame = () => {
    setPrizes({ first: [], second: [], third: [] });
    setCurrentPrizeTier(3);
    initializeAndShuffle();
    setIsSpinning(false);
  };
  
  const handleSpinClick = () => {
    if (isSpinning) return;
    if (currentPrizeTier === 0) {
      resetGame();
      return;
    }
    setIsSpinning(true);
    setSpinTrigger(prev => prev + 1);
  };

  const handleSpinEnd = () => {
    let newPrizes: number[] = [];
    let remainingNumbers = [...shuffledPool];

    if (currentPrizeTier === 3) {
      newPrizes = remainingNumbers.splice(0, 10);
      setPrizes(p => ({ ...p, third: newPrizes }));
    } else if (currentPrizeTier === 2) {
      newPrizes = remainingNumbers.splice(0, 2);
      setPrizes(p => ({ ...p, second: newPrizes }));
    } else if (currentPrizeTier === 1) {
      newPrizes = remainingNumbers.splice(0, 1);
      setPrizes(p => ({ ...p, first: newPrizes }));
    }
    
    setShuffledPool(remainingNumbers);
    setCurrentPrizeTier(prev => (prev - 1) as SpinTier);
    setIsSpinning(false);
  };
  
  const getButtonText = () => {
    if(isSpinning) return 'Đang Quay...';
    if(currentPrizeTier === 3) return 'QUAY GIẢI BA';
    if(currentPrizeTier === 2) return 'QUAY GIẢI NHÌ';
    if(currentPrizeTier === 1) return 'QUAY GIẢI NHẤT';
    return 'QUAY LẠI';
  }

  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-center p-4 overflow-hidden">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-gray-300 via-white to-blue-400">
          Vòng Quay Capital Ford
        </h1>
      </header>

      <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-16">
        {/* Left Column: Wheel */}
        <main className="relative flex flex-col items-center justify-center">
          <div className="relative">
            <Pointer />
            <Wheel 
              onSpinEnd={handleSpinEnd} 
              triggerSpin={spinTrigger} 
            />
          </div>
          
          <button
            onClick={handleSpinClick}
            disabled={isSpinning}
            className="mt-12 text-2xl font-bold py-4 px-12 rounded-full transition-all duration-300 transform focus:outline-none focus:ring-4 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl focus:ring-red-500 active:scale-95 border-2 border-gray-400"
            aria-label="Quay vòng quay"
          >
            {getButtonText()}
          </button>
        </main>

        {/* Right Column: Prize List */}
        <aside className="w-full lg:w-auto mt-8 lg:mt-0">
          <PrizeList 
            prizes={prizes} 
            isSpinning={isSpinning} 
            currentTier={currentPrizeTier} 
          />
        </aside>
      </div>
      
     
    </div>
  );
};

export default App;
