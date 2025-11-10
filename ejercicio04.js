for (let i = 1; i <= 5; i++) // Bucle que se repetirá para los 5 estudiantes.
{
    alert("Estudiante #" + i); // Muestra en que estudiante va del 1 al 5.

    let sumaNotas = 0; // Declara una variable 'sumaNotas' que guarda la suma de las notas de un estudiante.
    let promedio = 0;  // Declara una variable 'promedio' que guarda el promedio calculado.

    for (let j = 1; j <= 3; j++)  // Bucle interno para pedir las 3 notas de cada estudiante.
    {
        let nota = parseFloat(prompt(`Ingrese la nota ${j} del estudiante ${i}:`));  // Pide al usuario que ingrese las notas del estudiante.
        sumaNotas += nota;  // Acumula las notas.
    }

    promedio = (sumaNotas / 3).toFixed(2); // Calcula el promedio con dos decimales.
    let resultado = (promedio >= 3.0) ? `Estudiante ${i}: Promedio ${promedio} - Aprobado` : `Estudiante ${i}: Promedio ${promedio} - Reprobado`;
    // Usa un operador ternario para mostrar si aprueba o reprueba.

    alert(resultado); // Muestra el resultado final del estudiante.
}
