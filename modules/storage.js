export function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
  return 'Se agrego Data'
}

export function getData(key) {
  return localStorage.getItem(key);
}

export function removeData(key) {
  localStorage.removeItem(key);
  return 'Se elimino el dato'
}
