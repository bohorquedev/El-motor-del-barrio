function mejorRacha(datos, k) {
    if (datos.length === 0 || k <= 0) return null;

    let ultimoDia = 0;
    for (let i = 0; i < datos.length; i++) {
        if (datos[i].dia > ultimoDia) ultimoDia = datos[i].dia;
    }

    if (k > ultimoDia) return null;

    let totalPorDia = [];
    for (let d = 0; d <= ultimoDia; d++) totalPorDia.push(0);
    for (let i = 0; i < datos.length; i++) totalPorDia[datos[i].dia] += datos[i].valor;

    let suma = 0;
    for (let d = 1; d <= k; d++) suma += totalPorDia[d];

    let mejorSuma = suma;
    let mejorInicio = 1;

    for (let d = k + 1; d <= ultimoDia; d++) {
        suma += totalPorDia[d] - totalPorDia[d - k];

        if (suma > mejorSuma) {
            mejorSuma = suma;
            mejorInicio = d - k + 1;
        }
    }

    return { desde: mejorInicio, hasta: mejorInicio + k - 1, total: mejorSuma };
}


titulo("RETO EXTRA · MEJOR RACHA");

subtitulo("3 días seguidos con mayor total");
let racha = mejorRacha(registros, 3);
console.log(`  Días ${racha.desde} al ${racha.hasta} → ${moneda(racha.total)}`);