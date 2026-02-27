// Базовый URL API
const API_URL = 'https://jsonplaceholder.typicode.com/todos';

// Получение задач с сервера (GET)
export async function fetchTasksFromAPI() {
    const response = await fetch(`${API_URL}?_limit=10`);
    if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    return await response.json();
}

// Создание новой задачи на сервере (POST)
export async function createTaskOnAPI(task) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: task.text,
            completed: task.completed,
            userId: 1
        })
    });
    if (!response.ok) throw new Error('Ошибка при создании задачи');
    return await response.json();
}

// Обновление задачи на сервере (PATCH)
export async function updateTaskOnAPI(id, updates) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
    });
    if (!response.ok) throw new Error('Ошибка при обновлении задачи');
    return await response.json();
}

// Удаление задачи с сервера (DELETE)
export async function deleteTaskOnAPI(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
    if (!response.ok) throw new Error('Ошибка при удалении задачи');
    return true;
}