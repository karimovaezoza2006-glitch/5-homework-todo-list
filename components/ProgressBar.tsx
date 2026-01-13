
import React from 'react';

interface ProgressBarProps {
  total: number;
  completed: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ total, completed }) => {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="mb-8 w-full bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">Overall Progress</h3>
          <p className="text-2xl font-bold text-slate-900">{percentage}% <span className="text-sm font-normal text-slate-400">({completed}/{total} tasks)</span></p>
        </div>
        <div className="h-12 w-12 rounded-full border-4 border-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">
          {percentage}%
        </div>
      </div>
      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-indigo-600 transition-all duration-500 ease-out rounded-full shadow-[0_0_10px_rgba(79,70,229,0.3)]"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
