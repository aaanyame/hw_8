// Импортирование необходимых модулей из React
import React, { useRef } from 'react';

// Компонент модального окна для добавления задачи
const AddTodoModal = ({ onAdd, onClose }) => {
  // Создание ссылки на input элемент с помощью useRef
  const inputRef = useRef();

  // Функция для добавления новой задачи
  const handleAdd = () => {
    // Получаем значение введенное пользователем, удаляя лишние пробелы с обеих сторон
    const title = inputRef.current.value.trim();

    // Если название задачи не пустое, добавляем задачу и закрываем модальное окно
    if (title) {
      onAdd({ title, completed: false }); // Вызов функции onAdd, передавая новую задачу
      onClose(); // Закрытие модального окна
    }
  };

  return (
    // Модальное окно
    <div className="modal">
      {/* Содержимое модального окна */}
      <div className="modal-content">
        {/* Заголовок модального окна */}
        <h3>Добавить задачу</h3>
        {/* Поле ввода для названия задачи, связанное с inputRef */}
        <input ref={inputRef} type="text" placeholder="Название задачи" />
        
        {/* Кнопки для действий: Отмена и Добавить */}
        <div className="modal-actions">
          {/* Кнопка для закрытия модального окна (отмена) */}
          <button onClick={onClose}>Отмена</button>
          {/* Кнопка для добавления задачи */}
          <button onClick={handleAdd}>Добавить</button>
        </div>
      </div>
    </div>
  );
};

// Экспорт компонента для использования в других частях приложения
export default AddTodoModal;
