export function sumar(a, b) {
  return a + b;
}

export function restar(a, b) {
  if (a > b) {
    return a - b;
  } else {
    return `No Se puede restar`
  }
}

export function multiplicar(a, b) {
  return a * b;
}