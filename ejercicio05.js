let totalCompra = 0; // Declara una variable para guardar el total acumulado de la compra.
let continuar = "si"; // Variable de control para repetir el proceso de compra mientras el usuario diga "si".

while (continuar === "si") // Inicia un bucle 'while' que se ejecutará mientras la respuesta sea "si".
{ 
    let producto = prompt("Ingrese el nombre del producto:"); // Pide al usuario que ingrese el nombre del producto que desea comprar.
    let precio = parseFloat(prompt(`Ingrese el precio de ${producto}:`));  // Solicita el precio del producto.
    let cantidad = parseInt(prompt(`¿Cuántas unidades de ${producto} desea?`));  // Pide cuántas unidades del producto quiere.

    let subtotal = precio * cantidad; // Calcula el costo total del producto multiplicando el precio por la cantidad.
    totalCompra += subtotal;  // Suma el subtotal del producto al total acumulado de la compra.

    alert(`Producto agregado: ${producto} cantidad: ${cantidad} = $${subtotal.toFixed(2)}`); 
    // Muestra un mensaje indicando el producto agregado y su valor total, redondeado a 2 decimales con .toFixed(2).
    continuar = prompt("¿Desea comprar otro producto? (si/no):").toLowerCase(); 
    // Pregunta al usuario si desea seguir comprando y convierte su respuesta a minúsculas para evitar errores.
}

// Aplicar descuento si el total supera 100000.
// Usa un operador ternario: si el total es mayor a 100.000, aplica un 10% de descuento, de lo contrario el descuento será 0. 
let descuento = (totalCompra > 100000) ? totalCompra * 0.1 : 0; 
let totalFinal = totalCompra - descuento; // Calcula el total final restando el descuento del total de la compra.

// Muestra un resumen final con los valores de la compra.
alert(`RESUMEN DE COMPRA:
        Total sin descuento: $${totalCompra.toFixed(2)}
        Descuento aplicado: $${descuento.toFixed(2)}
        Total a pagar: $${totalFinal.toFixed(2)}`); 

