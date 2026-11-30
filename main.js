// === TIENDA DE REMERAS ===

// 1. DATOS CON CLASS
class Remera {
    constructor(id, nombre, categoria, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.categoria = categoria;
        this.precio = precio;
        this.stock = stock;
    }

    // Descuenta stock 
    vender(cantidad) {
        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            console.log(`Cantidad inválida para "${this.nombre}".`);
            return false;
        }
        if (cantidad > this.stock) {
            console.log(`Stock insuficiente de "${this.nombre}". Disponible: ${this.stock}`);
            return false;
        }
        this.stock -= cantidad;
        return true;
    }

    // Modifica el precio base aplicando un porcentaje de descuento
    aplicarDescuento(porcentaje) {
        if (typeof porcentaje !== "number" || porcentaje <= 0 || porcentaje >= 100) {
            console.log(`Porcentaje de descuento inválido para "${this.nombre}".`);
            return this.precio;
        }
        this.precio = Number((this.precio * (1 - porcentaje / 100)).toFixed(2));
        return this.precio;
    }

    // Calcula el precio con 21% de IVA
    sumarIva() {
        return Number((this.precio * 1.21).toFixed(2));
    }
}

// 2. OBJETOS 
const remeraRock = new Remera(1, "Remera Banda Rock", "Bandas", 8500, 12);
const remeraSeleccion = new Remera(2, "Remera Futbol Seleccion", "Futbol", 10000, 8);
const remeraBasica = new Remera(3, "Remera Lisas Basica", "Lisas", 5000, 20);
const remeraOversize = new Remera(4, "Remera Oversize Negra", "Urbano", 9500, 6);
const remeraVintage = new Remera(5, "Remera Estampada Vintage", "Estampadas", 7800, 10);

// 3. VERIFICACION
console.log("=== PRUEBA DE CLASE Y METODOS ===");
console.log("Estado inicial remeraRock:", remeraRock);
console.log("Precio con IVA remeraRock:", remeraRock.sumarIva());
remeraRock.aplicarDescuento(10);
remeraRock.vender(2);
console.log("Estado tras 10% desc. y venta de 2 unidades:", remeraRock);

remeraSeleccion.vender(3);
console.log("Estado remeraSeleccion tras venta de 3:", remeraSeleccion);

remeraBasica.aplicarDescuento(15);
console.log("Estado remeraBasica tras 15% desc.:", remeraBasica);

// === FLUJO ===

const nombreUsuario = prompt("¡Hola! ¿Cual es tu nombre?");

alert(
    "¡Bienvenido/a a nuestra tienda de remeras, " +
        nombreUsuario +
        "!\n\n¡Aprovecha nuestras promos:\n- Comprando mas de $5,000 obtenes un 10% de descuento.\n- Comprando mas de $10,000 obtenes un 20% de descuento."
);

// Colección
let catalogoRemeras = [
    remeraRock,
    remeraSeleccion,
    remeraBasica,
    remeraOversize,
    remeraVintage
];

console.log("=== CATALOGO INICIAL ===");
console.log(catalogoRemeras);

// Manipulación dinámica
const remeraEdicionEspecial = new Remera(6, "Remera Edicion Especial", "Bandas", 11000, 5);
const remeraLanzamiento = new Remera(7, "Remera Promocion Lanzamiento", "Lisas", 4500, 15);

catalogoRemeras.push(remeraEdicionEspecial);
catalogoRemeras.unshift(remeraLanzamiento);

const elementoEliminado = catalogoRemeras.pop();
alert("Se ha eliminado del catalogo: " + elementoEliminado.nombre);

// Búsqueda y validación por nombre
const listadoTexto = "- " + catalogoRemeras.map((item) => item.nombre).join("\n- ");
const remeraBusqueda = prompt(
    "¿Que remera te gustaria buscar? Elige una de estas:\n\n" + listadoTexto
);

const remeraEncontrada = catalogoRemeras.find(
    (item) => remeraBusqueda && item.nombre.toLowerCase() === remeraBusqueda.trim().toLowerCase()
);

if (remeraEncontrada) {
    const indiceEncontrado = catalogoRemeras.indexOf(remeraEncontrada);
    alert(
        "¡Si tenemos stock! '" +
            remeraEncontrada.nombre +
            "' está en la posición " +
            indiceEncontrado +
            " | Precio: $" +
            remeraEncontrada.precio +
            " | Stock disponible: " +
            remeraEncontrada.stock
    );
} else {
    alert("Lo sentimos, el producto ingresado no coincide con nuestro catalogo actual.");
}

// Actualización por índice
const indiceAModificar = 1;
const remeraDeluxe = new Remera(8, "Remera Estilo Urbano Deluxe", "Urbano", 9800, 9);
const elementosReemplazados = catalogoRemeras.splice(indiceAModificar, 1, remeraDeluxe);
console.log(
    "Se actualizo el catalogo. Modelo anterior: " +
        elementosReemplazados[0].nombre +
        " | Nuevo modelo: " +
        remeraDeluxe.nombre
);

// Reporte
function mostrarCatalogo(arrayRemeras) {
    console.log("=== CATALOGO ACTUALIZADO DE REMERAS ===");
    for (const remera of arrayRemeras) {
        console.log(
            `#${remera.id} - ${remera.nombre} (${remera.categoria}) | $${remera.precio} | Stock: ${remera.stock}`
        );
    }
}

mostrarCatalogo(catalogoRemeras);

const UMBRAL_DESCUENTO_ALTO = 10000;
const UMBRAL_DESCUENTO_MEDIO = 5000;

const validarNumeroPositivo = (valor) => !isNaN(valor) && valor > 0;

function solicitarDato(mensaje) {
    return prompt(mensaje);
}

function calcularSubtotalConDescuento(precio, cantidad, limiteAlto, limiteMedio) {
    let subtotal = precio * cantidad;

    switch (true) {
        case subtotal > limiteAlto:
            subtotal = subtotal * 0.8;
            alert(
                "¡Felicitaciones! Tu compra supera los $" +
                    limiteAlto +
                    " y tiene un 20% de descuento."
            );
            break;
        case subtotal > limiteMedio:
            subtotal = subtotal * 0.9;
            alert(
                "¡Descuento aplicado! Tu compra supera los $" +
                    limiteMedio +
                    " y tiene un 10% de descuento."
            );
            break;
        default:
            alert("El subtotal para este lote es: $" + subtotal.toFixed(2));
            break;
    }

    return subtotal;
}

let costoTotal = 0;

while (true) {
    const cantidadIngresada = solicitarDato("¿Cuantas remeras vas a llevar en este lote?");
    const precioIngresado = solicitarDato("¿Cual es el precio unitario de las remeras?");

    const cantidadNumero = parseInt(cantidadIngresada, 10);
    const precioNumero = parseFloat(precioIngresado);

    if (!validarNumeroPositivo(cantidadNumero) || !validarNumeroPositivo(precioNumero)) {
        alert("Error: Ingresaste valores invalidos. Este lote no se sumara al carrito.");
        continue;
    }

    const subtotalFinal = calcularSubtotalConDescuento(
        precioNumero,
        cantidadNumero,
        UMBRAL_DESCUENTO_ALTO,
        UMBRAL_DESCUENTO_MEDIO
    );

    costoTotal += subtotalFinal;
    console.log(
        "Lote agregado - Cantidad: " +
            cantidadNumero +
            " | Subtotal con descuento: $" +
            subtotalFinal.toFixed(2)
    );

    const continuarComprando = confirm("¿Queres agregar otro lote de remeras?");

    if (!continuarComprando) {
        break;
    }
}

console.log("=== REGISTRO FIN DE COMPRA ===");
console.log("Cliente: " + nombreUsuario);
console.log("Monto total acumulado: $" + costoTotal.toFixed(2));

if (costoTotal > 0) {
    alert(
        "¡Gracias por tu compra, " +
            nombreUsuario +
            "! El total final a pagar es: $" +
            costoTotal.toFixed(2)
    );
} else {
    alert("No se registraron compras. ¡Esperamos verte pronto!");
}