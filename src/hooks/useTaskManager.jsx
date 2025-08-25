import { useState, useEffect } from 'react';

const useTaskManager = () => {
  // Estado para almacenar las tareas
  const [tasks, setTasks] = useState(() => {
    // Intentar cargar las tareas desde localStorage
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  
  // Estado para la nueva tarea que se está escribiendo
  const [newTask, setNewTask] = useState('');

  // Guardar las tareas en localStorage cada vez que cambien
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Función para agregar una nueva tarea
  const addTask = (e) => {
    e.preventDefault();
    
    if (!newTask.trim()) return; // No agregar tareas vacías
    
    const task = {
      id: Date.now(), // Generar ID único basado en timestamp
      text: newTask,
      completed: false
    };
    
    setTasks([...tasks, task]);
    setNewTask(''); // Limpiar el input después de agregar
  };

  // Función para marcar una tarea como completada/pendiente
  const toggleTaskStatus = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Función para eliminar una tarea
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return {
    tasks,
    newTask,
    setNewTask,
    addTask,
    toggleTaskStatus,
    deleteTask
  };
};

export default useTaskManager;
