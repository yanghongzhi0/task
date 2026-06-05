import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import { ClipboardList } from 'lucide-react';
import { useEffect } from 'react';
import { useTaskStore } from '@/store/useTaskStore';

export default function Home() {
  const fetchTasks = useTaskStore((state) => state.fetchTasks);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <ClipboardList className="w-10 h-10 text-blue-600" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              任务管理系统
            </h1>
          </div>
          <p className="text-gray-600">高效管理您的日常任务</p>
        </header>

        <div className="max-w-2xl mx-auto">
          <TaskForm />
        </div>

        <div>
          <TaskList />
        </div>
      </div>
    </div>
  );
}