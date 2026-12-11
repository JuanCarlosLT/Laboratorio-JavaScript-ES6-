import { saveData, getData, removeData } from "./storage.js";
let tasks = [];

export function addTask(task) {
  const jsontask = {
    id: crypto.randomUUID(),
    texto: task,
  };
  tasks.push(jsontask);
  saveData('arrayTask', tasks);
  return `Se agrego la task: ${jsontask.texto}`;
}

export function deleteTask(taskText, currentTasks) {
  console.log('currentTasks: ', currentTasks);
  const list = Array.isArray(currentTasks) ? currentTasks : [];
  const targetText = typeof taskText === 'string' ? taskText : taskText?.texto;
  const tasksDelete = list.find((item) => item.texto === targetText);
  tasks = tasks.filter((item) => item.id !== tasksDelete.id);
  saveData('arrayTask', tasks);
  return 'Se elimino la task';
}

export function getTasks() {
  tasks = JSON.parse(getData('arrayTask'));
  return tasks;
}