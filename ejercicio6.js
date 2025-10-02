const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Introduce la longitud del lado del cuadrado: ', (lado) => {
  const perimetro = 4 * parseFloat(lado);
  console.log(`El perímetro del cuadrado es: ${perimetro}`);
  rl.close();
});