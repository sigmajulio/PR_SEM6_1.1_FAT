// E4: Calcular piso según número de habitación

import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Ingresa el número de habitación: ', (input) => {
    const habitacion = parseInt(input);
    

        const piso = Math.ceil(habitacion / 10);
        
        console.log(`La habitación ${habitacion} está en el piso ${piso}`);
        
        const habitacionInicio = (piso - 1) * 10 + 1;
        const habitacionFin = piso * 10;
        console.log(`El piso ${piso} contiene las habitaciones ${habitacionInicio} a ${habitacionFin}`);
    
    rl.close();
});