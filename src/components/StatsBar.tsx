type StatsBarProps = {
  activeCount: number;
  completedCount: number;
};

export default function StatsBar({ activeCount, completedCount }: StatsBarProps) {
  const total = activeCount + completedCount;
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-gray-400 font-medium">Progress</span>
        <span className="text-xs font-semibold text-indigo-500">{percent}%</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2 mb-3">
        <div
          className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="flex gap-4">
        <div className="flex flex-col items-center">
          <span className="text-xl font-bold text-gray-800">{total}</span>
          <span className="text-xs text-gray-400">Total</span>
        </div>
        <div className="w-px bg-gray-100" />
        <div className="flex flex-col items-center">
          <span className="text-xl font-bold text-indigo-500">{activeCount}</span>
          <span className="text-xs text-gray-400">Active</span>
        </div>
        <div className="w-px bg-gray-100" />
        <div className="flex flex-col items-center">
          <span className="text-xl font-bold text-emerald-500">{completedCount}</span>
          <span className="text-xs text-gray-400">Done</span>
        </div>
      </div>
    </div>
  );
}
