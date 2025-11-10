let numero = 0; // Declara la variable 'numero'.

while(true) // Inicia un bucle infinito 'while'.
{
    numero = parseInt(prompt("I¿Qué tabla deseas ver? (1 al 12): "));
    // Pide al usuario que ingrese un número entero para la tabla de multiplicar.
    let tabla = ""; // Declara una variable para almacenar el texto completo de la tabla.

    for(let i = 1; i <= 12; i++) // Inicia un bucle 'for' que recorre del 1 al 12.
    {
        if ( i === numero) // Cuando encuentra la tabla que el usuario pidió.
        {
            for (let j = 1; j <= 10; j++) // Bucle interno: genera las multiplicaciones del 1 al 10.
            {
                let resultado = numero * j; // Calcula el resultado de la multiplicación.
                tabla += `${numero} x ${j} = ${resultado}` + "\n"; // Va acumulando cada línea del resultado en la variable 'tabla'.
            }
            break; // Ya encontramos la tabla que el usuario pidió, salimos del bucle.
        }
    }

    alert(tabla)  // Muestra toda la tabla de multiplicar.
    let continuar = prompt("¿Quieres ver otra tabla? (si / no)").toLowerCase(); // Pregunta al usuario si desea ver otra tabla.
    let validar = (continuar == "si") ? "Mostrando nueva tabla..." : "Programa finalizado. ¡Hasta luego!";
     // Usa un operador ternario para decidir qué mensaje mostrar según la respuesta del usuario.
    alert(validar); // Muestra el mensaje correspondiente

    if(continuar == "si") // Si la respuesta es 'si'...
    {
        continue; // Reinicia el ciclo desde el principio para generar otra tabla.
    }
    else // Si la respuesta no es 'si'...
    {
        break; // Rompe el ciclo 'while' y finaliza el programa.
    }
}