const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Introduce un número: ', (numero) => {
  const num = parseFloat(numero);
  console.log(`El doble de ${num} es: ${num * 2}`);
  console.log(`El triple de ${num} es: ${num * 3}`);
  rl.close();
});
