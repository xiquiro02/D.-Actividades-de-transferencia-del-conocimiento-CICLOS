const saldoInicial = 100000; // Declara una constante con el saldo inicial del usuario.
let saldo = saldoInicial; // Declara una variable 'saldo' que se puede modificar.

while (true) // Inicia un bucle infinito 'while'.
{
    alert("Saldo actual: $" + saldo); // Muestra el saldo actual al usuario.

    let retiro = parseInt(prompt("Ingrese el monto a retirar: "));   // Pide al usuario el monto que desea retirar.

    let mensaje = (retiro <= saldo) ? `Retiro exitoso. Has retirado $${retiro}.` : `Error: No tienes fondos suficientes para retirar $${retiro}.`;
    // Usa un operador ternario para validar si hay fondos suficientes.

    alert(mensaje); // Muestra el mensaje correspondiente.
    if (retiro <= saldo)   // Si hay suficiente saldo, actualiza el saldo restando el retiro.
    {
        saldo -= retiro; // Resta el monto retirado del saldo actual.
    }
    if (saldo === 0)     // Si el saldo llega a 0, termina el programa.
    {
        alert("Saldo insuficiente. Finalizar...");
        break; // Sale del bucle.
    }

    let continuar = prompt("¿Deseas hacer otro retiro? (si / no)").toLowerCase();   // Pregunta al usuario si quiere seguir retirando.
    if (continuar === "no")
    {
        alert("Gracias por usar el cajero. Tu saldo final es $" + saldo);
        break; // Sale del bucle. Si el usuario no desea continuar.
    }
}
