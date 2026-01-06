import React from 'react';

export const MissionStatus: React.FC = () => {
  return (
    <div className="flex items-center gap-2">
      <span className="mission-label">MISSION STATUS:</span>
      <div className="flex items-center gap-1.5">
        <div className="w-2 h-2 bg-green-500 rounded-full pulse-dot"></div>
        <span className="text-green-500 font-semibold text-sm">ONLINE</span>
      </div>
    </div>
  );
};
