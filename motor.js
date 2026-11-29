

const registros = require("./db.js");

//NIVEL 1

// Formateamos un numero a nuestra moneda local.
function moneda(numero) {
    return "$" + numero.toLocaleString("es-CO");
}

// Devolveemos un solo registro de nuestra DB, con columnas alineadas
function mostrarRegistro(registro) {
    if (!registro) {
        return "Este registro no está en la lista";
    }

    return `${registro.persona.padEnd(15)}| ${registro.categoria.padEnd(10)}| Día ${registro.dia} | ${moneda(registro.valor).padStart(8)} | x${registro.cantidad}`;
}

// Aqui usamos nuestra funcion mostrarRegistros para mostrar todos los registros de nuestra DB.
function listarTodo(datos) {
    for (let i = 0; i < datos.length; i++) {
        console.log("  " + mostrarRegistro(datos[i]));
    }
}


//NIVEL 2

// Aqui sumamos todos los valores y los retornamos.
function totalGeneral(datos) {
    let suma = 0;

    for (let i = 0; i < datos.length; i++) {
        suma += datos[i].valor;
    }

    return suma;
}

// Aqui vamso a devolver el promedio por valor de cada registro y realizamos un caso borde
function promedio(datos) {
    if (datos.length === 0) return 0;

    return totalGeneral(datos) / datos.length;
}

// Devolvemos el registro con el valor mas alto y realizamos un caso borde.
function registroMayor(datos) {
    if (datos.length === 0) return null;

    let mayor = datos[0];

    for (let i = 1; i < datos.length; i++) {
        if (datos[i].valor > mayor.valor) {
            mayor = datos[i];
        }
    }

    return mayor;
}

//Devolvemos el registro de la categoria buscada. Realizamos un caso borde para no distinguir minusculas/mayus.
function filtrarPorCategoria(datos, categoria) {
    let resultado = [];
    let buscada = categoria.toLowerCase();

    for (let i = 0; i < datos.length; i++) {
        if (datos[i].categoria.toLowerCase() === buscada) {
            resultado.push(datos[i]);
        }
    }

    return resultado;
}

// En esta funcion devolvemos el total por cada categoria y el caso borde para un Vacio.
function totalesPorCategoria(datos) {
    let totales = {};

    for (let i = 0; i < datos.length; i++) {
        let cat = datos[i].categoria;

        if (totales[cat] === undefined) {
            totales[cat] = 0;
        }

        totales[cat] += datos[i].valor;
    }

    return totales;
}


// Nivel 3

// En esta funcion devolvemos cuantas personas unicas hay en la DB.
function personasUnicas(datos) {
    let nombres = new Set();

    for (let i = 0; i < datos.length; i++) {
        nombres.add(datos[i].persona);
    }

    return nombres.size;
}

// En esta funcion 0n2 vamos a ver como seria la busqueda de las personas recurrentes.
function recurrentesLento(datos, contador = { pasos: 0 }) {
    let recurrentes = [];

    for (let i = 0; i < datos.length; i++) {
        let apariciones = 0;
        let primera = -1;

        for (let j = 0; j < datos.length; j++) {
            contador.pasos++;

            if (datos[i].persona === datos[j].persona) {
                apariciones++;
                if (primera === -1) primera = j;
            }
        }
        if (apariciones > 1 && primera === i) {
            recurrentes.push(datos[i].persona);
        }
    }

    return recurrentes;
}

// En esta funcion realizamos la misma tarea anterior pero mucho mas eficiente (On)
function recurrentesRapido(datos, contador = { pasos: 0 }) {
    let vistos = new Set();
    let recurrentes = new Set();

    for (let i = 0; i < datos.length; i++) {
        contador.pasos++;

        let persona = datos[i].persona;

        if (vistos.has(persona)) {
            recurrentes.add(persona);
        } else {
            vistos.add(persona);
        }
    }

    return [...recurrentes];
}

// Aqui vamos a devolver la categoria que mas registros posee. 
function categoriaEstrella(datos) {
    let conteo = new Map();

    for (let i = 0; i < datos.length; i++) {
        let cat = datos[i].categoria;
        conteo.set(cat, (conteo.get(cat) || 0) + 1);
    }

    let max = 0;
    let ganadora = null;

    for (let [categoria, cantidad] of conteo) {
        if (cantidad > max) {
            max = cantidad;
            ganadora = categoria;
        }
    }

    return ganadora;
}

// Aqui vamos a motsrar dos registros cuyo valor sumen el objetivo
function parQueSuma(datos, objetivo) {
    let vistos = new Map(); 

    for (let i = 0; i < datos.length; i++) {
        let complemento = objetivo - datos[i].valor;

        if (vistos.has(complemento)) {
            return [vistos.get(complemento), datos[i]];
        }

        vistos.set(datos[i].valor, datos[i]);
    }

    return null;
}


//NIVEL 3

// Aqui creemos una cola para atender a los clientes de forma ordenada (Primero en llegar primero en salir)
class Cola {
    constructor() {
        this.fila = [];
    }

    llegar(persona) {
        this.fila.push(persona);
    }

    atender() {
        if (this.fila.length === 0) {
            return "No hay clientes en espera";
        }

        return this.fila.shift();
    }

    tamaño() {
        return this.fila.length;
    }
}

// Aqui solo usamos una pila para egragar al final
function agregarRegistro(datos, registro) {
    datos.push(registro);
    return datos;
}

// Usamos deshacer para quitar el ultimo
function deshacer(datos) {
    if (datos.length === 0) {
        return "No hay registros para deshacer";
    }

    return datos.pop();
}




// ZONA DE PRUEBAS 

const ANCHO = 62;
let aprobadas = 0;
let totalChecks = 0;

function titulo(texto) {
    console.log("\n" + "═".repeat(ANCHO));
    console.log("  " + texto);
    console.log("═".repeat(ANCHO));
}

function subtitulo(texto) {
    console.log("\n▸ " + texto);
    console.log("  " + "─".repeat(ANCHO - 4));
}

function verificar(descripcion, condicion) {
    totalChecks++;
    if (condicion) aprobadas++;
    console.log(`  ${condicion ? "✔" : "✘"} ${descripcion}`);
}

function nombresIguales(a, b) {
    if (a.length !== b.length) return false;

    for (let i = 0; i < a.length; i++) {
        let encontrado = false;
        for (let j = 0; j < b.length; j++) {
            if (a[i] === b[j]) encontrado = true;
        }
        if (!encontrado) return false;
    }

    return true;
}

function tieneNaN(valor) {
    return typeof valor === "number" && isNaN(valor);
}

function cantidadClaves(objeto) {
    let n = 0;
    for (let clave in objeto) n++;
    return n;
}

console.log("\n╔" + "═".repeat(ANCHO) + "╗");
console.log("║" + "MOTOR - TIENDA DE BARRIO".padStart(43).padEnd(ANCHO) + "║");
console.log("╚" + "═".repeat(ANCHO) + "╝");


// Nivel 1
titulo("NIVEL 1 · DATOS");

subtitulo("Un registro");
console.log("  " + mostrarRegistro(registros[0]));

subtitulo("Registro inexistente");
console.log("  " + mostrarRegistro(null));

subtitulo(`Listado completo (${registros.length} registros)`);
console.log("  " + "Persona".padEnd(15) + "| " + "Categoría".padEnd(10) + "| Día   | " + "Valor".padStart(8) + " | Cant");
console.log("  " + "─".repeat(ANCHO - 4));
listarTodo(registros);


// Nivel 2
titulo("NIVEL 2 · REPORTES");

subtitulo("Total general y promedio");
console.log("  Total general : " + moneda(totalGeneral(registros)));
console.log("  Promedio      : " + moneda(Math.round(promedio(registros))));

subtitulo("Registro con el valor más alto");
console.log("  " + mostrarRegistro(registroMayor(registros)));

subtitulo("Filtrar por categoría: Aseo");
let aseo = filtrarPorCategoria(registros, "Aseo");
for (let i = 0; i < aseo.length; i++) {
    console.log("  " + mostrarRegistro(aseo[i]));
}
console.log(`  → ${aseo.length} registros`);

subtitulo("Totales por categoría");
let totales = totalesPorCategoria(registros);
let granTotal = totalGeneral(registros);
for (let cat in totales) {
    let porcentaje = Math.round((totales[cat] / granTotal) * 100);
    let barra = "█".repeat(Math.round(porcentaje / 2));
    console.log(`  ${cat.padEnd(10)} ${moneda(totales[cat]).padStart(9)}  ${String(porcentaje).padStart(2)}%  ${barra}`);
}


// Nivel 3
titulo("NIVEL 3 · SET Y MAP");

subtitulo("Personas únicas");
console.log(`  Hay ${personasUnicas(registros)} personas distintas en ${registros.length} registros`);

subtitulo("Personas recurrentes");
let pasosLento = { pasos: 0 };
let pasosRapido = { pasos: 0 };
let recLento = recurrentesLento(registros, pasosLento);
let recRapido = recurrentesRapido(registros, pasosRapido);
console.log("  Versión lenta  : " + recLento.join(", "));
console.log("  Versión rápida : " + recRapido.join(", "));

subtitulo("Categoría estrella (más registros)");
console.log("  " + categoriaEstrella(registros));

subtitulo("Par de compras que suma $50.000");
let par = parQueSuma(registros, 50000);
if (par) {
    console.log("  " + mostrarRegistro(par[0]));
    console.log("  " + mostrarRegistro(par[1]));
} else {
    console.log("  No existe ningún par que sume ese valor");
}

subtitulo("Par de compras que suma $35.600");
par = parQueSuma(registros, 35600);
if (par) {
    console.log("  " + mostrarRegistro(par[0]));
    console.log("  " + mostrarRegistro(par[1]));
} else {
    console.log("  No existe ningún par que sume ese valor");
}

subtitulo("Par imposible ($1)");
console.log("  Resultado: " + parQueSuma(registros, 1));


// Nivel 4
titulo("NIVEL 4 · COLA Y PILA");

subtitulo("COLA (el primero que llega es el primero que se atiende)");
const fila = new Cola();
fila.llegar(registros[0]);
fila.llegar(registros[1]);
fila.llegar(registros[2]);
console.log(`  Llegaron: ${registros[0].persona}, ${registros[1].persona}, ${registros[2].persona}`);
console.log("  Atendido 1: " + fila.atender().persona);
console.log("  Atendido 2: " + fila.atender().persona);
console.log("  Atendido 3: " + fila.atender().persona);
console.log("  Atendido 4 (fila vacía): " + fila.atender());

subtitulo("PILA (deshacer quita el último que se agregó)");
let datosPrueba = [...registros];
const nuevaCompra = { persona: "Carlos", categoria: "Granos", dia: 7, valor: 25000, cantidad: 3 };
console.log("  Registros al inicio      : " + datosPrueba.length);
agregarRegistro(datosPrueba, nuevaCompra);
console.log("  Después de agregar       : " + datosPrueba.length);
console.log("  Deshacer quita a         : " + deshacer(datosPrueba).persona);
console.log("  Después de deshacer      : " + datosPrueba.length);
console.log("  Deshacer en pila vacía   : " + deshacer([]));


// Nivel 5
titulo("NIVEL 5 · COSTO");

subtitulo(`Conteo de pasos con ${registros.length} registros`);
console.log("  Función             Big O    Pasos");
console.log("  " + "─".repeat(34));
console.log("  recurrentesLento    O(n²)    " + String(pasosLento.pasos).padStart(5));
console.log("  recurrentesRapido   O(n)     " + String(pasosRapido.pasos).padStart(5));
console.log(`  → La rápida hace ${Math.round(pasosLento.pasos / pasosRapido.pasos)} veces menos pasos`);



// ---------- VERIFICACIÓN ----------
titulo("VERIFICACIÓN DE REQUISITOS");

subtitulo("Datos");
verificar("Hay 24 registros o más", registros.length >= 24);

subtitulo("Con arreglo vacío no falla ni devuelve NaN");
verificar("totalGeneral([]) = 0", totalGeneral([]) === 0);
verificar("promedio([]) = 0 (no NaN)", promedio([]) === 0 && !tieneNaN(promedio([])));
verificar("registroMayor([]) = null", registroMayor([]) === null);
verificar("filtrarPorCategoria([]) = []", filtrarPorCategoria([], "Aseo").length === 0);
verificar("totalesPorCategoria([]) = {}", cantidadClaves(totalesPorCategoria([])) === 0);
verificar("personasUnicas([]) = 0", personasUnicas([]) === 0);
verificar("recurrentesLento([]) = []", recurrentesLento([]).length === 0);
verificar("recurrentesRapido([]) = []", recurrentesRapido([]).length === 0);
verificar("categoriaEstrella([]) = null", categoriaEstrella([]) === null);
verificar("parQueSuma([]) = null", parQueSuma([], 1000) === null);
verificar("atender() con fila vacía responde", typeof new Cola().atender() === "string");
verificar("deshacer() sin registros responde", typeof deshacer([]) === "string");

subtitulo("Resultados correctos");
verificar("registroMayor devuelve un registro", typeof registroMayor(registros) === "object");
verificar("personasUnicas devuelve un número", typeof personasUnicas(registros) === "number");
verificar("lento y rápido devuelven las mismas personas", nombresIguales(recLento, recRapido));
verificar("la rápida recorre los datos una sola vez (pasos = n)", pasosRapido.pasos === registros.length);
verificar("la lenta hace n × n comparaciones", pasosLento.pasos === registros.length * registros.length);
verificar("la cola respeta el orden de llegada", (function () {
    let c = new Cola();
    c.llegar({ persona: "A" });
    c.llegar({ persona: "B" });
    return c.atender().persona === "A" && c.atender().persona === "B";
})());
verificar("deshacer quita el último agregado", (function () {
    let d = [...registros];
    agregarRegistro(d, nuevaCompra);
    return deshacer(d) === nuevaCompra && d.length === registros.length;
})());

console.log("\n" + "═".repeat(ANCHO));
console.log(`  RESULTADO: ${aprobadas}/${totalChecks} comprobaciones correctas ${aprobadas === totalChecks ? "✔" : "✘"}`);
console.log("═".repeat(ANCHO) + "\n");
