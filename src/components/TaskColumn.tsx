"use client";

import { Task, TaskStatus } from "@/types";
import { TaskCard } from "./TaskCard";

interface TaskColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
}

const COLUMN_COLORS: Record<TaskStatus, string> = {
  todo: "bg-gray-100 border-gray-300",
  in_progress: "bg-blue-50 border-blue-300",
  done: "bg-green-50 border-green-300",
};

const HEADER_COLORS: Record<TaskStatus, string> = {
  todo: "bg-gray-200 text-gray-700",
  in_progress: "bg-blue-200 text-blue-700",
  done: "bg-green-200 text-green-700",
};

export function TaskColumn({ title, status, tasks, onUpdateTask, onDeleteTask }: TaskColumnProps) {
  return (
    <div className={`flex flex-col rounded-lg border ${COLUMN_COLORS[status]}`}>
      <div className={`px-4 py-3 rounded-t-lg ${HEADER_COLORS[status]}`}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{title}</h3>
          <span className="text-sm font-medium bg-white/50 px-2 py-0.5 rounded">
            {tasks.length}
          </span>
        </div>
      </div>
      <div className="flex-1 p-3 space-y-3 min-h-[200px] max-h-[600px] overflow-y-auto">
        {tasks.length === 0 ? (
          <p className="text-center text-gray-400 text-sm py-8">No tasks</p>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onUpdate={onUpdateTask}
              onDelete={onDeleteTask}
            />
          ))
        )}
      </div>
    </div>
  );
}
