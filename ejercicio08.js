const usuarioCorrecto = "admin"; // Declara una constante de Usuario válido.
const contrasenaCorrecta = "1234"; // Declara una constante de Contraseña válida.
let intentos = 0; // Declara un Contador de intentos.
let accesoConcedido = false; // Declara una variable para verificar si se ingresaron los datos correctos.

while (intentos < 3) // Permite un máximo de 3 intentos.
{ 
  let usuario = prompt("Ingrese su usuario:"); // Pide al usuario que ingrese el usuario.
  let contrasena = prompt("Ingrese su contraseña:"); // Pide al usuario que ingrese la contraseña.

  if (usuario === usuarioCorrecto && contrasena === contrasenaCorrecta) 
    {
        // Si el usuario y la contraseña son correctos.
        alert("Bienvenido, acceso concedido.");
        accesoConcedido = true;  // Marca que el acceso fue exitoso.
        break; // Sale del ciclo.
    } 
    else 
    {
        intentos++; // Suma un intento fallido.
        let restantes = 3 - intentos; // Calcula cuántos intentos quedan.
        // Usa un ternario para decidir el mensaje según queden intentos o no.
        let mensaje = (restantes > 0) ? `Usuario o contraseña incorrectos. Te quedan ${restantes} intento(s).` : "Acceso denegado. Has agotado los intentos.";
        alert(mensaje);
    }
}
