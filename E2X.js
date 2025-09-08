//E2: Generar número aleatorio para sorteo (0-29)

const numeroGanador = Math.floor(Math.random() * 30);

console.log(`el primer número ganador de lotosv es: ${numeroGanador}`);

const otroSorteo = Math.floor(Math.random() * 30);
const tercerSorteo = Math.floor(Math.random() * 30);

console.log(`el segundo ganador es: ${otroSorteo}`);
console.log(`yyyy el tercer sorteo es: ${tercerSorteo}`);

console.log('Si tu no ganaste,,,,,, better luck next time!')