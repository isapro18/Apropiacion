const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Distancia del recorrido (km): ', (distancia) => {
  rl.question('Velocidad promedio (km/h): ', (velocidad) => {
    const tiempo = parseFloat(distancia) / parseFloat(velocidad);
    console.log(`El tiempo estimado de viaje es: ${tiempo.toFixed(2)} horas`);
    rl.close();
  });
});
