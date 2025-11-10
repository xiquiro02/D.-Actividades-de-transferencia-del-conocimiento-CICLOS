let numPrimo = 0; // Declara la variable 'numPrimo'. 

for(let i = 2; i <= 50; i++) // Inicia un bucle 'for'. Y empezamos desde 2 porque 1 no es primo.
{
    let esNumPrimo = true; // Al iniciar, asumimos que el número actual (i) es primo.
    for(let j = 2; j < i; j++)  // Recorre todos los números desde 2 hasta uno menos que i.
    {
        if(i % j == 0) // Verifica si i se divide exacto entre j (sin dejar residuo).
        {
            esNumPrimo = false;  // Si se puede dividir, i NO es primo. 
            break;  // Detiene el ciclo.
        }
    }
    if (esNumPrimo) // Si es verdadero imprime el Número Primo
    {
        numPrimo = i; // Asigna a numPrimo el valor de i.
        alert(`${numPrimo} es primo`)  // Muestra el número primo encontrado.
    }
}
