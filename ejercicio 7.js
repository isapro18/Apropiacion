const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Precio del producto: ', (precio) => {
  const precioFinal = parseFloat(precio) * 0.9;
  console.log(`El precio final con 10% de descuento es: ${precioFinal}`);
  rl.close();
});