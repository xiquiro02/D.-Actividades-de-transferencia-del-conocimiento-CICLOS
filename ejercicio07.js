let pares = 0;   // Declara un Contador para los números pares.
let impares = 0; // Declara un Contador para los números impares.

for (let i = 1; i <= 10; i++) // Inicia un bucle 'for'. Ciclo que se repite 10 veces. 
{  
  let numero = parseInt(prompt(`Ingrese el número ${i}:`));  // Pide al usuario que ingrese un número entero.

  (numero % 2 === 0) ? pares++ : impares++; // Usa un operador ternario para determinar si es par o impar.
  // Si el número es divisible entre 2, suma al contador de pares; si no, al de impares.
}

// Muestra el resultado final
alert( ` Cantidad de números pares: ${pares}  
    Cantidad de números impares: ${impares}`);
