const readline = require('readline');

// 1. Datos iniciales
const reservas = [
    { id: 101, cliente: "Ana García", habitacion: "Suite", precio: 150, estado: "confirmada" },
    { id: 102, cliente: "Luis Pérez", habitacion: "Estándar", precio: 80, estado: "pendiente" },
    { id: 103, cliente: "Marta Ruiz", habitacion: "Suite", precio: 150, estado: "confirmada" },
    { id: 104, cliente: "Juan Boj", habitacion: "Económica", precio: 50, estado: "confirmada" },
];

// Configuración de la interfaz de lectura
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function mostrarMenu() {
    console.log("\n--- SISTEMA DE GESTIÓN HOTELERA ---");
    console.log("1. Ver lista de clientes (Usando MAP)");
    console.log("2. Ver solo reservas confirmadas (Usando FILTER)");
    console.log("3. Calcular ingresos totales (Usando REDUCE)");
    console.log("4. Salir");
    
    rl.question("\nSeleccione una opción: ", (opcion) => {
        switch(opcion) {
            case '1':
                // MAP: Extrae solo el ID y el Nombre
                const lista = reservas.map(r => `[ID: ${r.id}] - ${r.cliente}`);
                console.log("\n--- LISTADO DE CLIENTES ---");
                lista.forEach(item => console.log(item));
                mostrarMenu(); // Volvemos a mostrar el menú
                break;

            case '2':
                // FILTER: Filtra por estado
                const confirmadas = reservas.filter(r => r.estado === "confirmada");
                console.log("\n--- RESERVAS CONFIRMADAS ---");
                console.table(confirmadas); // console.table se ve genial en terminal
                mostrarMenu();
                break;

            case '3':
                // REDUCE: Suma los precios
                const total = reservas.reduce((acc, r) => acc + r.precio, 0);
                console.log(`\n>> INGRESOS TOTALES PROYECTADOS: $${total} USD`);
                mostrarMenu();
                break;

            case '4':
                console.log("Saliendo del sistema... ¡Buen día!");
                rl.close();
                break;

            default:
                console.log("Opción no válida, intenta de nuevo.");
                mostrarMenu();
                break;
        }
    });
}

// Iniciar la aplicación
mostrarMenu();