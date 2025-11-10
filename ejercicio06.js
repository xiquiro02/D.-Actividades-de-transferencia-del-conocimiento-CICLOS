let numeroSecreto = parseInt(Math.random() * 20) + 1;  // Genera un número aleatorio entre 1 y 20 usando Math.random().
// Math.random() * 20 genera decimales entre 0 y 19.999...
// parseInt(...) quita los decimales y +1 ajusta el rango para que empiece en 1.

let intento; // Declara una Variable para guardar el número que el usuario ingresa.
let intentos = 0; // Contador de intentos del usuario.

while (true) // Inicia un bucle infinito que solo se detendrá cuando el usuario acierte.
{ 
    intento = parseInt(prompt("Adivina el número (entre 1 y 20):")); // Pide al usuario que ingrese un número y lo convierte a entero.
    
    intentos++; // Suma 1 al contador cada vez que el usuario intenta adivinar.

    if (intento === numeroSecreto) 
    { 
        // Si el número ingresado es igual al número secreto...
        alert(`¡Correcto! El número era ${numeroSecreto}.  Lo adivinaste en ${intentos} intentos.`);  // Muestra un mensaje de éxito.
        break; // Sale del ciclo 'while' porque ya acertó.
    } 
    else if (intento < numeroSecreto) 
    { 
        alert("El número es mayor. Intenta otra vez."); // Si el número ingresado es menor que el secreto.
    } 
    else 
    {   
        alert("El número es menor. Intenta otra vez."); // Si el número ingresado es mayor que el secreto.
    }
}
