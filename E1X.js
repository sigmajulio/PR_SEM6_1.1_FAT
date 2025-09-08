// E1: Cuadrado y raíz cuadrada de un número

import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Ingresa un número uwu ', (input) => {
    const numero = parseFloat(input);
    
    if (isNaN(numero)) {
        console.log("uyyyyyyy bb t pedi un número");
    } else {
        const cuadrado = numero ** 2;
        const raizCuadrada = Math.sqrt(Math.abs(numero));
        
        console.log(`Número ingresado uwu: ${numero}`);
        console.log(`Cuadrado owo: ${cuadrado}`);
        console.log(`Raíz cuadrada 7w7: ${raizCuadrada}`);
    }
    
    rl.close();
});