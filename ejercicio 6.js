const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Introduce el número de minutos: ', (minutos) => {
  const mins = parseInt(minutos);
  const horas = Math.floor(mins / 60);
  const restoMinutos = mins % 60;
  console.log(`${horas} horas y ${restoMinutos} minutos`);
  rl.close();
});
