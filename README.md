Tienda de Remeras

Proyecto desarrollado en JavaScript como parte del simulador de e-commerce para una tienda de remeras (bandas, fútbol, lisas, urbano y estampadas). En esta etapa se consolida el modelado de datos orientado a objetos mediante clases (class), integrando propiedades, métodos de instancia, gestión dinámica de colecciones, validaciones y cálculo de descuentos.

Funcionalidades Principales

1. Modelado de Datos (class Remera)

Clase Remera: Define la estructura de cada producto del catálogo mediante un constructor con uso de this.

Propiedades: id, nombre, categoria, precio y stock.

Métodos de instancia:

vender(cantidad): Valida disponibilidad y descuenta unidades del stock.

aplicarDescuento(porcentaje): Modifica el precio aplicando el porcentaje indicado.

sumarIva(): Calcula el precio final con el 21% de IVA (precio * 1.21).

Instanciación y Verificación: Creación de múltiples instancias con new Remera y pruebas de estado en consola (console.log).

2. Gestión de Catálogo (Arrays y Métodos)

Inicialización: Colección base (catalogoRemeras) compuesta por instancias de Remera.

Manipulación Dinámica: Incorporación de instancias al final y al principio del listado, y eliminación del último elemento.

Búsqueda y Validación: Consulta interactiva por nombre mediante prompt, búsqueda de objeto con find y obtención de posición con indexOf.

Actualización: Reemplazo de productos por índice específico utilizando splice.

Reporte Iterativo: Recorrido de la colección mediante una función dedicada con bucle for...of para mostrar el inventario actualizado por consola.

3. Simulador de Compras

Interacción continua mediante ciclos y cuadros de diálogo.

Validación de datos numéricos positivos mediante funciones flecha.

Cálculo automático de subtotales y aplicación de descuentos escalonados (10% en compras superiores a $5,000 y 20% en compras superiores a $10,000).

Resumen final del monto acumulado por cliente.

Estructura del Proyecto

index.html: Estructura base de la página web con la visualización del catálogo disponible y vinculación al script.

main.js: Definición de la clase Remera, instanciación de objetos, pruebas en consola, manipulación de arrays y flujo del simulador.

README.md: Documentación general del proyecto y sus funcionalidades.