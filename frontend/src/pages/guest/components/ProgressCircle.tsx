// components/ProgressCircle.tsx
interface Props {
  currentDay: number;
  totalDays: number;
  streak: number;
}

export const ProgressCircle = ({ currentDay, totalDays, streak }: Props) => {
  const percentage = (currentDay / totalDays) * 100;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center relative w-48 h-48">
      <svg className="transform -rotate-90 w-full h-full">
        <circle
          cx="96" cy="96" r={radius}
          stroke="currentColor" strokeWidth="8"
          fill="transparent" className="text-gray-800"
        />
        <circle
          cx="96" cy="96" r={radius}
          stroke="currentColor" strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-green-400 transition-all duration-500 shadow-[0_0_15px_rgba(74,222,128,0.5)]"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <span className="text-2xl font-bold">Day {currentDay} <span className="text-gray-400 text-lg">/ {totalDays}</span></span>
        <span className="text-sm text-gray-400">Streak: {streak} days</span>
      </div>
    </div>
  );
};