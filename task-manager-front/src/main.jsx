import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);

const tasks = [];

return (
  {isLoading ? <p>Downloading...</p> : null && task.lenght === 0 ? <p>There are not of any tasks</p> : null && <ul>renderTask{(task.id) => tasks.map(key={task.id}), <li>key, {task.title}</li>}</ul>}
)