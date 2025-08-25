import TaskItem from './TaskItem';

// Componente para mostrar la lista de tareas
const TaskList = ({ tasks, onToggleStatus, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-8 text-gray-600 dark:text-gray-400">
        No hay tareas. ¡Añade una para comenzar!
      </div>
    );
  }

  return (
    <div className="mt-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
