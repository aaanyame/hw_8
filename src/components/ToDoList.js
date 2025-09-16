// Импортирование необходимых модулей из React
import React, { useMemo } from 'react';

// Компонент TodoList принимает пропс todos
const TodoList = ({ todos }) => {
  // Оптимизация рендеринга списка задач с использованием useMemo.
  // useMemo кеширует результат рендеринга, чтобы не пересчитывать его, если todos не изменяется.
  const renderedTodos = useMemo(() => {
    // Преобразование массива задач в JSX-элементы
    return todos.map((todo, index) => (
      <div key={index} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
        {/* Отображение названия задачи */}
        <span>{todo.title}</span>
      </div>
    ));
  }, [todos]); // useMemo будет пересчитывать результат, если массив todos изменится

  // Возвращение списка задач, обернутого в контейнер
  return <div className="todo-list">{renderedTodos}</div>;
};

// Экспорт компонента для использования в других частях приложения
export default TodoList;
