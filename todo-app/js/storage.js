// Ключи для хранилищ
const STORAGE_KEYS = {
    TASKS: 'todo_app_tasks',
    FILTER: 'todo_app_filter'
};

// Загрузка задач из LocalStorage
export const loadTasks = () => {
    const stored = localStorage.getItem(STORAGE_KEYS.TASKS);
    return stored ? JSON.parse(stored) : [];
};

// Сохранение задач в LocalStorage
export const saveTasks = (tasks) => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
};

// Загрузка фильтра из SessionStorage
export const loadFilter = () => {
    return sessionStorage.getItem(STORAGE_KEYS.FILTER) || 'all';
};

// Сохранение фильтра в SessionStorage
export const saveFilter = (filter) => {
    sessionStorage.setItem(STORAGE_KEYS.FILTER, filter);
};