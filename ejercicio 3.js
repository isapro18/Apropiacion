const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let edades = [];
let contador = 0;

function pedirEdad() {
  rl.question(`Edad de la persona ${contador + 1}: `, (edad) => {
    edades.push(parseInt(edad));
    contador++;
    if (contador < 4) {
      pedirEdad();
    } else {
      const promedio = edades.reduce((a, b) => a + b, 0) / edades.length;
      console.log(`El promedio de edad es: ${promedio}`);
      rl.close();
    }
  });
}

pedirEdad();
