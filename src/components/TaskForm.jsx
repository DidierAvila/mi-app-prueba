// Componente para agregar nuevas tareas
const TaskForm = ({ newTask, setNewTask, addTask }) => {
  return (
    <form onSubmit={addTask} className="mb-6">
      <div className="flex items-center">
        {/* Campo de entrada para la tarea */}
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Añadir nueva tarea..."
          className="flex-grow p-3 border border-gray-300 dark:border-gray-600 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white transition-colors"
          aria-label="Nombre de la nueva tarea"
          required
        />
        
        {/* Botón para agregar la tarea */}
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-r-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          aria-label="Agregar tarea"
        >
          Agregar
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
