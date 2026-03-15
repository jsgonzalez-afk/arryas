const readline = require('readline');

// 1. Estado inicial: Cola de turnos
// Estado puede ser: "esperando" o "atendido"
let cola = [
    { numero: 1, cliente: "Carlos Armila", trámite: "Caja", estado: "atendido" },
    { numero: 2, cliente: "Elena Gómez", trámite: "Asesoría", estado: "esperando" }
];

let contadorTurnos = 3;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function mostrarMenu() {
    console.log(`\n=== 🏥 SISTEMA DE DIGITURNOS ===`);
    
    // REDUCE: Contar cuántos faltan por atender
    const pendientes = cola.reduce((count, t) => t.estado === "esperando" ? count + 1 : count, 0);
    
    console.log(`Turnos en espera actualmente: ${pendientes}`);
    console.log(`---------------------------------`);
    console.log("1. Sacar nuevo turno (Generar)");
    console.log("2. Llamar siguiente cliente (Modificar estado)");
    console.log("3. Ver pantalla de turnos (MAP)");
    console.log("4. Ver historial de atendidos (FILTER)");
    console.log("5. Salir");

    rl.question("\nSeleccione una opción: ", (opcion) => {
        switch (opcion) {
            case '1': // GENERAR TURNO
                rl.question("Nombre del cliente: ", (nombre) => {
                    rl.question("Tipo de trámite (Caja/Asesoría): ", (tramite) => {
                        const nuevoTurno = {
                            numero: contadorTurnos++,
                            cliente: nombre,
                            trámite: tramite,
                            estado: "esperando"
                        };
                        cola.push(nuevoTurno);
                        console.log(`\n✅ Ticket Generado: #${nuevoTurno.numero} para ${nuevoTurno.cliente}`);
                        mostrarMenu();
                    });
                });
                break;

            case '2': // ATENDER (Llamar al primero que esté esperando)
                const proximo = cola.find(t => t.estado === "esperando");
                if (proximo) {
                    proximo.estado = "atendido";
                    console.log(`\n🔔 LLAMANDO AL TURNO #${proximo.numero}: ${proximo.cliente} pasar a ${proximo.trámite}`);
                } else {
                    console.log("\n☕ No hay clientes en espera.");
                }
                mostrarMenu();
                break;

            case '3': // PANTALLA (MAP)
                console.log("\n--- PANTALLA PÚBLICA ---");
                // Usamos MAP para mostrar solo el número y el trámite, ocultando nombres completos por privacidad
                const pantalla = cola
                    .filter(t => t.estado === "esperando")
                    .map(t => `Turno #${t.numero} --> Módulo de ${t.trámite}`);
                
                pantalla.length > 0 ? pantalla.forEach(t => console.log(t)) : console.log("Sala vacía");
                mostrarMenu();
                break;

            case '4': // HISTORIAL (FILTER)
                console.log("\n--- REPORTES DEL DÍA ---");
                // Filtramos solo los que ya pasaron
                const atendidos = cola.filter(t => t.estado === "atendido");
                console.table(atendidos);
                mostrarMenu();
                break;

            case '5':
                console.log("Apagando sistema de turnos...");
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