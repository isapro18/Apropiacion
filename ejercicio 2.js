const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Horas trabajadas: ', (horas) => {
  rl.question('Valor por hora: ', (valorHora) => {
    const salario = parseFloat(horas) * parseFloat(valorHora);
    console.log(`El salario semanal es: ${salario}`);
    rl.close();
  });
}); 
