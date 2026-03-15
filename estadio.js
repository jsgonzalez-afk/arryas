const readline = require('readline');

// 1. Configuración de zonas y estado de ventas
const zonas = {
    1: { nombre: "Norte", precio: 30, capacidad: 100 },
    2: { nombre: "Sur", precio: 30, capacidad: 100 },
    3: { nombre: "Oriental", precio: 60, capacidad: 150 },
    4: { nombre: "Occidental", precio: 90, capacidad: 80 }
};

let ventas = [
    { id: 1, zona: "Occidental", cliente: "Santi", precio: 90 },
    { id: 2, zona: "Norte", cliente: "Andrés", precio: 30 }
];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function mostrarMenu() {
    console.log(`\n=== 🏟️ SISTEMA DE BOLETERÍA ESTADIO ===`);
    
    // REDUCE: Calculamos el recaudo total de la taquilla
    const recaudo = ventas.reduce((total, v) => total + v.precio, 0);
    console.log(`Recaudo actual: $${recaudo} | Boletas vendidas: ${ventas.length}`);
    console.log(`---------------------------------------`);
    console.log("1. Comprar Boleta");
    console.log("2. Ver ocupación por zona (FILTER)");
    console.log("3. Generar lista de acceso con recargo (MAP)");
    console.log("4. Salir");

    rl.question("\nSeleccione una opción: ", (opcion) => {
        switch (opcion) {
            case '1': // COMPRAR
                console.log("\nZonas disponibles:");
                Object.keys(zonas).forEach(k => console.log(`${k}. ${zonas[k].nombre} ($${zonas[k].precio})`));
                
                rl.question("\nID de zona: ", (zId) => {
                    const zonaSel = zonas[zId];
                    if (zonaSel) {
                        rl.question("Nombre del asistente: ", (nombre) => {
                            ventas.push({
                                id: ventas.length + 1,
                                zona: zonaSel.nombre,
                                cliente: nombre,
                                precio: zonaSel.precio
                            });
                            console.log(`✅ ¡Boleta generada para ${nombre} en ${zonaSel.nombre}!`);
                            mostrarMenu();
                        });
                    } else {
                        console.log("❌ Zona inválida.");
                        mostrarMenu();
                    }
                });
                break;

            case '2': // FILTRAR POR ZONA
                rl.question("¿Qué zona desea consultar? (Norte/Sur/Oriental/Occidental): ", (zNombre) => {
                    // FILTER: Buscamos solo los que coincidan con la zona escrita
                    const filtrados = ventas.filter(v => v.zona.toLowerCase() === zNombre.toLowerCase());
                    console.log(`\n--- Asistentes en ${zNombre} ---`);
                    console.table(filtrados);
                    mostrarMenu();
                });
                break;

            case '3': // MAP CON CARGO POR SERVICIO
                console.log("\n--- LISTADO DE PRECIOS FINALES (Con 10% IVA) ---");
                // MAP: Creamos una lista nueva donde el precio incluye un impuesto
                const listaConIva = ventas.map(v => {
                    return {
                        Ticket: `#${v.id}`,
                        Asistente: v.cliente,
                        Zona: v.zona,
                        PrecioFinal: v.precio * 1.10 // Agregamos el 10%
                    };
                });
                console.table(listaConIva);
                mostrarMenu();
                break;

            case '4':
                console.log("Cerrando taquilla... ¡Disfruten el partido! ⚽");
                rl.close();
                break;

            default:
                console.log("Opción no válida.");
                mostrarMenu();
                break;
        }
    });
}

mostrarMenu();