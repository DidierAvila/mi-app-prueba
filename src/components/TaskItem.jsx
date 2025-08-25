// Componente para mostrar una tarea individual
const TaskItem = ({ task, onToggleStatus, onDelete }) => {
  return (
    <div className="flex items-center justify-between p-4 mb-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm transition-colors">
      <div className="flex items-center flex-grow">
        {/* Casilla de verificación */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleStatus(task.id)}
          className="w-5 h-5 mr-3 rounded accent-indigo-600 cursor-pointer"
          aria-label={`Marcar tarea "${task.text}" como ${task.completed ? 'pendiente' : 'completada'}`}
        />
        
        {/* Texto de la tarea */}
        <span className={`text-gray-800 dark:text-gray-200 ${
          task.completed ? 'line-through text-gray-500 dark:text-gray-400' : ''
        }`}>
          {task.text}
        </span>
      </div>

      {/* Botón de eliminar */}
      <button
        onClick={() => onDelete(task.id)}
        className="ml-2 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 focus:outline-none"
        aria-label={`Eliminar tarea "${task.text}"`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};

export default TaskItem;
