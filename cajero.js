const readline = require('readline');

// 1. Estado inicial del cajero (Historial de movimientos)
// Tipo: 'ingreso' (consignación/transferencia recibida) o 'egreso' (retiro/transferencia enviada)
let movimientos = [
    { id: 1, tipo: 'ingreso', monto: 1000, detalle: 'Saldo inicial' },
    { id: 2, tipo: 'egreso', monto: 200, detalle: 'Retiro en efectivo' },
];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Función para calcular saldo usando REDUCE
function obtenerSaldo() {
    return movimientos.reduce((total, m) => {
        return m.tipo === 'ingreso' ? total + m.monto : total - m.monto;
    }, 0);
}

function mostrarMenu() {
    const saldoActual = obtenerSaldo();
    console.log(`\n=== CAJERO AUTOMÁTICO INTERACTIVO ===`);
    console.log(`SALDO DISPONIBLE: $${saldoActual}`);
    console.log(`-------------------------------------`);
    console.log("1. Retiro");
    console.log("2. Consignación (Depósito)");
    console.log("3. Transferencia");
    console.log("4. Consultar Historial (FILTER/MAP)");
    console.log("5. Salir");

    rl.question("\nSeleccione una operación: ", (opcion) => {
        switch (opcion) {
            case '1': // RETIRO
                rl.question("Monto a retirar: ", (monto) => {
                    const valor = parseFloat(monto);
                    if (valor <= obtenerSaldo()) {
                        movimientos.push({ id: movimientos.length + 1, tipo: 'egreso', monto: valor, detalle: 'Retiro Cajero' });
                        console.log("✅ Retiro exitoso.");
                    } else {
                        console.log("❌ Fondos insuficientes.");
                    }
                    mostrarMenu();
                });
                break;

            case '2': // CONSIGNACIÓN
                rl.question("Monto a consignar: ", (monto) => {
                    movimientos.push({ id: movimientos.length + 1, tipo: 'ingreso', monto: parseFloat(monto), detalle: 'Depósito sucursal' });
                    console.log("✅ Dinero recibido.");
                    mostrarMenu();
                });
                break;

            case '3': // TRANSFERENCIA
                rl.question("Monto a transferir: ", (monto) => {
                    const valor = parseFloat(monto);
                    if (valor <= obtenerSaldo()) {
                        movimientos.push({ id: movimientos.length + 1, tipo: 'egreso', monto: valor, detalle: 'Transferencia enviada' });
                        console.log("✅ Transferencia realizada.");
                    } else {
                        console.log("❌ Saldo insuficiente.");
                    }
                    mostrarMenu();
                });
                break;

            case '4': // CONSULTA CON FILTER Y MAP
                console.log("\n--- RESUMEN DE MOVIMIENTOS ---");
                
                // Usamos FILTER para ver solo los egresos (gastos/retiros)
                const gastos = movimientos.filter(m => m.tipo === 'egreso');
                
                // Usamos MAP para crear un formato de lectura fácil
                const reciboEgresos = gastos.map(m => `- [ID ${m.id}] ${m.detalle}: -$${m.monto}`);
                
                console.log("Historial de Salidas:");
                reciboEgresos.length > 0 
                    ? reciboEgresos.forEach(linea => console.log(linea)) 
                    : console.log("No hay egresos registrados.");
                
                mostrarMenu();
                break;

            case '5':
                console.log("Retire su tarjeta. ¡Gracias!");
                rl.close();
                break;

            default:
                console.log("Opción inválida.");
                mostrarMenu();
                break;
        }
    });
}

mostrarMenu();