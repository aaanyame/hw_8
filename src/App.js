// Импортирование необходимых библиотек и компонентов
import React, { useState, useCallback } from 'react'; // useState и useCallback для управления состоянием и оптимизации
import TodoList from './components/ToDoList'; // Компонент для отображения списка задач
import AddTodoModal from './components/AddToDoModal'; // Компонент для добавления новой задачи через модальное окно
import './App.css'; // Подключение стилей для приложения

// Основной компонент приложения
function App() {
  // Состояние для хранения списка задач
  const [todos, setTodos] = useState([]);
  // Состояние для управления открытием и закрытием модального окна
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Оптимизация функции добавления новой задачи с использованием useCallback.
  // Эта функция будет пересоздаваться только если изменится setTodos (что маловероятно).
  const handleAddTodo = useCallback(
    (newTodo) => {
      // Добавление новой задачи в список (обновление состояния)
      setTodos((prevTodos) => [...prevTodos, newTodo]);
    },
    [setTodos] // Зависимость от setTodos (функция не меняется, так что зависимость не изменится)
  );

  // Функция для открытия модального окна
  const openModal = useCallback(() => setIsModalOpen(true), []);
  
  // Функция для закрытия модального окна
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  return (
    // Основной JSX-разметка приложения
    <div className="app">
      {/* Заголовок приложения */}
      <h1>Список задач</h1>
      {/* Кнопка для открытия модального окна для добавления новой задачи */}
      <button className="add-todo-button" onClick={openModal}>
        Добавить задачу
      </button>
      {/* Компонент TodoList, который отображает список задач */}
      <TodoList todos={todos} />
      {/* Модальное окно отображается, если состояние isModalOpen равно true */}
      {isModalOpen && (
        <AddTodoModal 
          onAdd={handleAddTodo} // Передача функции добавления задачи в модальное окно
          onClose={closeModal}   // Передача функции закрытия модального окна
        />
      )}
    </div>
  );
}

// Экспорт компонента App для использования в других частях приложения
export default App;
