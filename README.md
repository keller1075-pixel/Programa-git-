# SportShop – Interfaz gráfica (GA6-220501096-AA3-EV03)

Interfaz web responsive (móvil y escritorio) de la tienda deportiva SportShop, basada en los mockups de la evidencia EV02.

## Cómo ejecutarla
1. Descomprima el ZIP.
2. Abra `index.html` en el navegador (Chrome, Edge o Firefox). No requiere instalación ni internet.
3. Recorrido sugerido: **Ingresar → Crear cuenta → Tarjeta → Validar correo → Catálogo → Carrito → Pagar → Pedidos → Devolución**.
4. El enlace "Reiniciar demo" del pie de página borra los datos guardados.

## Estructura
| Ruta | Contenido |
|---|---|
| `index.html` | Estructura base de la página |
| `css/styles.css` | Estilos, colores y diseño responsive |
| `js/app.js` | Navegación, pantallas, validaciones y carrito |
| `capturas/` | Capturas de la interfaz final (web y móvil) |
| `mockups-EV02/` | Mockups de la evidencia anterior, para comparar |
| `android/MainActivity.kt` | Versión móvil en Jetpack Compose (opcional) |

## Diseño
**Colores:** verde `#15803d` (principal, barra y botones), verde claro `#dcfce7` (fondos de productos y menú activo), texto `#14201a`, gris `#55635b`, bordes `#d9e2dc`, fondo `#f5f8f6`, error `#b42318`. El texto blanco sobre el verde principal cumple contraste AA (≈5:1).

**Tipografía:** Inter / Roboto (con respaldo del sistema). Títulos 1.6 rem en negrilla, texto 16 px.

**Estilos:** tarjetas con esquinas de 12 px, botones de 48 px de alto, chips para categorías, insignias de estado.

**Menús:** barra superior verde con menú en escritorio; en móvil el mismo menú pasa a una barra inferior (Inicio, Carrito, Pedidos, Cuenta/Salir) con el ítem activo resaltado.

## Usabilidad
- Navegación consistente y siempre visible; botón principal claro en cada pantalla.
- Registro en 3 pasos con indicador de progreso.
- Validación de formularios con mensajes claros (correo, teléfono, tarjeta con algoritmo de Luhn, fecha de vencimiento y CVV).
- Etiquetas en todos los campos, áreas táctiles mínimas de 40–48 px, foco visible y enlace "Saltar al contenido".
- Buscador y filtros por categoría; avisos al agregar productos.
- Adaptable de 360 px de ancho a pantallas de escritorio.

## Requerimientos
| # | Requerimiento | Dónde se cumple |
|---|---|---|
| 1 | Sistema híbrido (móvil y web) | Diseño responsive en todas las pantallas |
| 2 | Registro con tarjeta de crédito activa | `#/registro` y `#/tarjeta` (vinculación obligatoria y validada) |
| 3 | Correo de confirmación y validación del registro | `#/verificar` (correo simulado con botón "Validar correo") |
| 4 | Correo de confirmación de compra | `#/confirmacion` |
| 5 | Devolución de productos en SportShop | `#/pedidos`, `#/devolucion/…`, `#/devolucion-ok` |

## Relación con los mockups EV02
Las 12 pantallas del prototipo se conservan en el mismo orden y con los mismos textos principales. Mejoras frente al mockup: catálogo con 6 productos, buscador y filtros, carrito con cantidades, validaciones reales y diseño de escritorio.

## Alcance y limitaciones
Es la capa de interfaz gráfica. Los correos se **simulan en pantalla** y los datos se guardan en el navegador (`localStorage`), incluida la contraseña, solo para la demostración. En el software final, el registro, el pago con tarjeta y el envío de correos deben ser realizados por un servidor seguro.
