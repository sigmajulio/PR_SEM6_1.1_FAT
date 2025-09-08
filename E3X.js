// E3: Encontrar precio más barato y más caro
const precios = [30, 52, 35, 1, 12, -3];

const precioMinimo = Math.min(...precios);
const precioMaximo = Math.max(...precios);

console.log(`Lista de precios de la bomba sucursal lomas de la pradera (Ataco):  [${precios.join(', ')}]`);
console.log(`Precio más barato: ${precioMinimo}`);
console.log(`Precio más caro: ${precioMaximo}`);

const indiceMenor = precios.indexOf(precioMinimo);
const indiceMayor = precios.indexOf(precioMaximo);

console.log(`El precio más barato está en: ${indiceMenor + 1} owo`);
console.log(`El precio más caro está en la posición: ${indiceMayor + 1} unu`);