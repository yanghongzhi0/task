import { Task, useTaskStore } from '@/store/useTaskStore';
import TaskCard from './TaskCard';
import { ListTodo, CheckCircle2, XCircle, ClipboardList } from 'lucide-react';

export default function TaskList() {
  const tasks = useTaskStore((state) => state.tasks);

  const pendingTasks = tasks.filter((task) => task.status === 'pending');
  const completedTasks = tasks.filter((task) => task.status === 'completed');
  const cancelledTasks = tasks.filter((task) => task.status === 'cancelled');

  const renderTaskGroup = (title: string, icon: React.ReactNode, tasks: Task[], color: string) => {
    if (tasks.length === 0) return null;
    return (
      <div className="mb-8">
        <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${color}`}>
          {icon}
          {title}
          <span className="text-sm font-normal bg-gray-100 px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    );
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16">
        <ClipboardList className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-medium text-gray-600 mb-2">暂无任务</h3>
        <p className="text-gray-500">添加您的第一个任务开始吧！</p>
      </div>
    );
  }

  return (
    <div>
      {renderTaskGroup(
        '进行中',
        <ListTodo className="w-5 h-5" />,
        pendingTasks,
        'text-amber-600'
      )}
      {renderTaskGroup(
        '已完成',
        <CheckCircle2 className="w-5 h-5" />,
        completedTasks,
        'text-green-600'
      )}
      {renderTaskGroup(
        '已取消',
        <XCircle className="w-5 h-5" />,
        cancelledTasks,
        'text-red-600'
      )}
    </div>
  );
}
