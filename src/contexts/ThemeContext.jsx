import { createContext, useState, useEffect } from 'react';

// Creación del contexto de tema
export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Obtener el tema guardado en localStorage o usar 'light' como predeterminado
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  // Efecto para aplicar la clase de tema al elemento HTML
  useEffect(() => {
    const root = window.document.documentElement;
    
    // Limpiar clases de tema previas
    root.classList.remove('dark', 'light');
    
    // Agregar la clase del tema actual
    root.classList.add(theme);
    
    // Guardar el tema en localStorage
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Función para alternar entre temas
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
