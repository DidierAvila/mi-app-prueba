import { useContext } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import ThemeToggle from './components/ThemeToggle';
import useTaskManager from './hooks/useTaskManager';
import { ThemeContext } from './contexts/ThemeContext';
import './App.css';

function App() {
  // Usar nuestro hook personalizado para manejar las tareas
  const {
    tasks,
    newTask,
    setNewTask,
    addTask,
    toggleTaskStatus,
    deleteTask
  } = useTaskManager();

  // Obtener el contexto del tema
  const { theme } = useContext(ThemeContext);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 py-8 max-w-md">
        {/* Cabecera con título y botón de tema */}
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Lista de Tareas</h1>
          <ThemeToggle />
        </header>

        {/* Formulario para agregar tareas */}
        <TaskForm 
          newTask={newTask} 
          setNewTask={setNewTask} 
          addTask={addTask} 
        />

        {/* Contenedor principal para la lista de tareas */}
        <main className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors">
          <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
            {tasks.length === 0 
              ? 'No hay tareas pendientes' 
              : `Tareas (${tasks.length})`}
          </h2>
          
          {/* Lista de tareas */}
          <TaskList 
            tasks={tasks} 
            onToggleStatus={toggleTaskStatus} 
            onDelete={deleteTask} 
          />
        </main>

        {/* Pie de página */}
        <footer className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Aplicación de Lista de Tareas | {new Date().getFullYear()}</p>
          <p className="mt-1">Tema actual: {theme === 'light' ? 'Claro' : 'Oscuro'}</p>
        </footer>
      </div>
    </div>
  )
}

export default App
