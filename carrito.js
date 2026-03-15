const readline = require('readline');

// 1. Catálogo de productos disponibles
const catalogo = [
    { id: 1, nombre: "Laptop", precio: 1000 },
    { id: 2, nombre: "Mouse", precio: 25 },
    { id: 3, nombre: "Teclado", precio: 50 },
    { id: 4, nombre: "Monitor", precio: 200 }
];

// 2. Estado inicial del carrito (Vacío)
let carrito = [];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function mostrarMenu() {
    console.log(`\n=== 🛒 CARRITO DE COMPRAS INTERACTIVO ===`);
    
    // REDUCE: Calculamos el total y la cantidad de items
    const totalPagar = carrito.reduce((acc, prod) => acc + prod.precio, 0);
    const totalItems = carrito.length;

    console.log(`Artículos: ${totalItems} | Total: $${totalPagar}`);
    console.log(`------------------------------------------`);
    console.log("1. Ver catálogo y Agregar producto");
    console.log("2. Quitar producto del carrito (FILTER)");
    console.log("3. Ver detalle del carrito (MAP)");
    console.log("4. Vaciar carrito");
    console.log("5. Salir");

    rl.question("\nSeleccione una opción: ", (opcion) => {
        switch (opcion) {
            case '1': // AGREGAR
                console.table(catalogo);
                rl.question("Ingrese el ID del producto para agregar: ", (id) => {
                    const producto = catalogo.find(p => p.id === parseInt(id));
                    if (producto) {
                        // Creamos una copia para que cada item en el carrito sea único (por si se repiten)
                        carrito.push({ ...producto, instanceId: Date.now() });
                        console.log(`✅ ${producto.nombre} agregado.`);
                    } else {
                        console.log("❌ ID no encontrado.");
                    }
                    mostrarMenu();
                });
                break;

            case '2': // QUITAR (FILTER)
                if (carrito.length === 0) {
                    console.log("El carrito ya está vacío.");
                    mostrarMenu();
                } else {
                    console.log("\nProductos en tu carrito:");
                    carrito.forEach((p, index) => console.log(`${index}. ${p.nombre} ($${p.precio})`));
                    
                    rl.question("Ingrese el índice del producto a eliminar: ", (index) => {
                        const i = parseInt(index);
                        if (i >= 0 && i < carrito.length) {
                            const eliminado = carrito[i].nombre;
                            // Usamos FILTER para mantener todos excepto el que queremos borrar
                            // En este caso lo hacemos por índice para no borrar todos los "Mouse" si hay varios
                            carrito = carrito.filter((_, idx) => idx !== i);
                            console.log(`🗑️  ${eliminado} eliminado.`);
                        } else {
                            console.log("❌ Índice no válido.");
                        }
                        mostrarMenu();
                    });
                }
                break;

            case '3': // DETALLE (MAP)
                console.log("\n--- RECIBO DE COMPRA ---");
                if (carrito.length === 0) {
                    console.log("(Carrito vacío)");
                } else {
                    // MAP: Formateamos los objetos en strings legibles
                    const ticket = carrito.map(p => `• ${p.nombre.padEnd(10)} | Precio: $${p.precio}`);
                    ticket.forEach(linea => console.log(linea));
                    console.log(`TOTAL A PAGAR: $${totalPagar}`);
                }
                mostrarMenu();
                break;

            case '4': // VACIAR
                carrito = [];
                console.log("🧹 Carrito vaciado.");
                mostrarMenu();
                break;

            case '5':
                console.log("¡Gracias por su compra!");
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