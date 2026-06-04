import { Task, useTaskStore } from '@/store/useTaskStore';
import { Check, XCircle, Trash2, Calendar, Clock } from 'lucide-react';
import { useState } from 'react';

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const completeTask = useTaskStore((state) => state.completeTask);
  const cancelTask = useTaskStore((state) => state.cancelTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const getStatusColor = () => {
    switch (task.status) {
      case 'completed':
        return 'bg-green-100 border-green-300 text-green-800';
      case 'cancelled':
        return 'bg-red-100 border-red-300 text-red-800';
      default:
        return 'bg-amber-100 border-amber-300 text-amber-800';
    }
  };

  const getStatusText = () => {
    switch (task.status) {
      case 'completed':
        return '已完成';
      case 'cancelled':
        return '已取消';
      default:
        return '进行中';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleComplete = () => {
    if (showDatePicker) {
      completeTask(task.id, new Date(selectedDate).toISOString());
      setShowDatePicker(false);
    } else {
      setShowDatePicker(true);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 p-5 hover:shadow-lg transition-shadow duration-200">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-1">{task.title}</h3>
          {task.description && (
            <p className="text-gray-600 text-sm">{task.description}</p>
          )}
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor()}`}
        >
          {getStatusText()}
        </span>
      </div>

      <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>创建于 {formatDate(task.createdAt)}</span>
        </div>
        {task.completedAt && (
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>完成于 {formatDate(task.completedAt)}</span>
          </div>
        )}
      </div>

      {task.status === 'pending' && (
        <div className="flex flex-wrap gap-2">
          {showDatePicker ? (
            <div className="flex items-center gap-2 w-full">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              />
              <button
                onClick={handleComplete}
                className="px-4 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                确认
              </button>
              <button
                onClick={() => setShowDatePicker(false)}
                className="px-4 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded-lg transition-colors"
              >
                取消
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={handleComplete}
                className="flex items-center gap-1 px-4 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <Check className="w-4 h-4" />
                完成
              </button>
              <button
                onClick={() => cancelTask(task.id)}
                className="flex items-center gap-1 px-4 py-1.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <XCircle className="w-4 h-4" />
                取消
              </button>
            </>
          )}
        </div>
      )}

      <button
        onClick={() => deleteTask(task.id)}
        className="mt-4 flex items-center gap-1 px-3 py-1.5 text-red-600 hover:bg-red-50 text-sm font-medium rounded-lg transition-colors"
      >
        <Trash2 className="w-4 h-4" />
        删除
      </button>
    </div>
  );
}
