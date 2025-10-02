const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Kilómetros recorridos: ', (km) => {
  rl.question('Consumo por kilómetro (litros/km): ', (consumo) => {
    const totalLitros = parseFloat(km) * parseFloat(consumo);
    console.log(`Litros totales consumidos: ${totalLitros}`);
    rl.close();
  });
});
