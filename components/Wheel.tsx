
import React, { useEffect, useState, useRef } from 'react';

const TOTAL_SEGMENTS = 30;

interface WheelProps {
  onSpinEnd: () => void;
  triggerSpin: number;
}

const Wheel: React.FC<WheelProps> = ({ onSpinEnd, triggerSpin }) => {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const wheelRef = useRef<HTMLDivElement>(null);

  const segmentAngle = 360 / TOTAL_SEGMENTS;
  const colors = ['#00397A', '#4B5563']; // Ford Blue and Metallic Grey

  useEffect(() => {
    if (triggerSpin > 0 && !isSpinning) {
      spin();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggerSpin]);

  const spin = () => {
    setIsSpinning(true);
    const winningSegmentIndex = Math.floor(Math.random() * TOTAL_SEGMENTS);

    const randomSpins = Math.floor(Math.random() * 5) + 5; // 5 to 9 full spins
    const baseRotation = rotation - (rotation % 360); // Keep full rotations from previous spin for a continuous feel
    const targetRotation = baseRotation + (randomSpins * 360) + (360 - (winningSegmentIndex * segmentAngle)) - (segmentAngle / 2);
    
    setRotation(targetRotation);

    const handleTransitionEnd = () => {
      onSpinEnd();
      setIsSpinning(false);
      if (wheelRef.current) {
        wheelRef.current.removeEventListener('transitionend', handleTransitionEnd);
      }
    };
    
    if (wheelRef.current) {
      wheelRef.current.addEventListener('transitionend', handleTransitionEnd);
    }
  };

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  const describeArc = (x: number, y: number, radius: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y} L ${x} ${y} Z`;
  };

  return (
    <div className="relative w-80 h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px]">
      <div 
        ref={wheelRef}
        className="w-full h-full rounded-full border-8 border-gray-400 shadow-2xl"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: isSpinning ? 'transform 6s cubic-bezier(0.25, 0.1, 0.25, 1)' : 'none',
        }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <g transform="translate(100,100)">
            {Array.from({ length: TOTAL_SEGMENTS }, (_, i) => {
              const startAngle = i * segmentAngle;
              const endAngle = (i + 1) * segmentAngle;
              const textAngle = startAngle + segmentAngle / 2;
              const textPosition = polarToCartesian(0, 0, 78, textAngle);
              // Phân bổ các số từ 1 đến 200 đều trên 30 ô
              const segmentNumber = Math.round(i * (199 / (TOTAL_SEGMENTS - 1))) + 1;

              return (
                <g key={i}>
                  <path d={describeArc(0, 0, 100, startAngle, endAngle)} fill={colors[i % colors.length]} stroke="#111827" strokeWidth="0.5" />
                  <text
                    x={textPosition.x}
                    y={textPosition.y}
                    transform={`rotate(${textAngle + 90}, ${textPosition.x}, ${textPosition.y})`}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="white"
                    className="text-[8px] md:text-[10px] font-bold"
                  >
                    {segmentNumber}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 bg-white rounded-full border-4 border-gray-300 shadow-lg flex items-center justify-center">
         <img src="https://www.carlogos.org/logo/Ford-logo-2003-1366x768.png" alt="Ford Logo" className="w-16 md:w-20 object-contain"/>
      </div>
    </div>
  );
};

export default Wheel;
