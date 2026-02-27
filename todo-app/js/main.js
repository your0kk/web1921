// Приватная переменная для хранения задач
let tasks = [];

// Инициализация задач
export const initializeTasks = (initialTasks) => {
    tasks = [...initialTasks];
};

// Получение всех задач
export const getTasks = () => [...tasks];

// Добавление новой задачи
export const addTask = (text, priority = 'medium') => {
    const newTask = {
        id: Date.now().toString(),
        text: text.trim(),
        completed: false,
        priority,
        createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    return newTask;
};

// Обновление приоритета задачи
export const updateTaskPriority = (id, newPriority) => {
    const task = tasks.find(t => t.id === id);
    if (task) task.priority = newPriority;
};

// Переключение статуса задачи
export const toggleTaskStatus = (id) => {
    const task = tasks.find(t => t.id === id);
    if (task) task.completed = !task.completed;
};

// Удаление задачи
export const deleteTask = (id) => {
    tasks = tasks.filter(t => t.id !== id);
};

// Удаление выполненных задач
export const deleteCompletedTasks = () => {
    tasks = tasks.filter(t => !t.completed);
};

// Получение задач по фильтру
export const getFilteredTasks = (filter) => {
    if (filter === 'active') return tasks.filter(t => !t.completed);
    if (filter === 'completed') return tasks.filter(t => t.completed);
    return tasks; // 'all'
};