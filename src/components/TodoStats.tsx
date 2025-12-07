import { CheckCircle, Circle, ListTodo } from 'lucide-react';
import type { TodoStatsProps } from '../types/todo';

/**
 * Komponen untuk menampilkan statistik todos
 * Menunjukkan progress dan summary
 */
const TodoStats: React.FC<TodoStatsProps> = ({
  total,
  completed,
  remaining
}) => {
  // Hitung progress percentage
  const progressPercentage = total > 0
    ? Math.round((completed / total) * 100)
    : 0;

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <ListTodo size={20} />
        Progress Overview
      </h3>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Progress</span>
          <span>{progressPercentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-green-600 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
            role="progressbar"
            aria-valuenow={progressPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <ListTodo className="text-blue-500" size={18} />
            <span className="text-2xl font-bold">{total}</span>
          </div>
          <span className="text-sm text-gray-600">Total</span>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Circle className="text-yellow-500" size={18} />
            <span className="text-2xl font-bold">{remaining}</span>
          </div>
          <span className="text-sm text-gray-600">Remaining</span>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <CheckCircle className="text-green-500" size={18} />
            <span className="text-2xl font-bold">{completed}</span>
          </div>
          <span className="text-sm text-gray-600">Completed</span>
        </div>
      </div>
    </div>
  );
};

export default TodoStats;