/**
 * Calcula el n-ésimo número de Fibonacci de forma iterativa.
 * @param {number} n - Posición en la secuencia (n >= 0)
 * @returns {number} El número de Fibonacci en la posición n
 */
function fibonacci(n) {
  if (n < 0) {
    throw new Error('n debe ser un número entero no negativo');
  }
  if (n === 0) return 0;
  if (n === 1) return 1;

  let a = 0;
  let b = 1;
  for (let i = 2; i <= n; i++) {
    const temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}

module.exports = { fibonacci };

// Ejecución directa si se corre como script principal
if (require.main === module) {
  const n = parseInt(process.argv[2], 10) || 10;
  console.log(`Fibonacci(${n}) = ${fibonacci(n)}`);
}
