const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Introduce la temperatura en Celsius: ', (celsius) => {
  const fahrenheit = (parseFloat(celsius) * 9/5) + 32;
  console.log(`La temperatura en Fahrenheit es: ${fahrenheit.toFixed(2)}°F`);
  rl.close();
});