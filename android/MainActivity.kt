// IMPORTANTE: en la primera línea de este archivo deje la línea "package ..." que ya tiene su proyecto.

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

val Verde = Color(0xFF16A34A)
val VerdeClaro = Color(0xFFD9F5E3)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { SportShopApp() }
    }
}

@Composable
fun SportShopApp() {
    var s by remember { mutableStateOf("login") }
    val go = { x: String -> s = x }
    MaterialTheme(colorScheme = lightColorScheme(primary = Verde)) {
        Surface(Modifier.fillMaxSize().safeDrawingPadding(), color = Color.White) {
            when (s) {
                "login" -> Pantalla("Bienvenido", null, null, go) {
                    Campo("Correo", "correo@ejemplo.com")
                    Campo("Contraseña", "12345678")
                    Boton("Ingresar") { go("home") }
                    Boton("Crear cuenta", true) { go("register") }
                }
                "register" -> Pantalla("Registro", "login", null, go) {
                    Campo("Nombre completo", "Laura Gómez")
                    Campo("Documento", "1.020.345.678")
                    Campo("Correo", "laura@correo.com")
                    Campo("Teléfono", "300 123 4567")
                    Campo("Contraseña", "12345678")
                    Boton("Continuar") { go("card") }
                }
                "card" -> Pantalla("Tarjeta de crédito", "register", null, go) {
                    Caja("💳  •••• •••• •••• 4242\nLAURA GÓMEZ · 08/29")
                    Campo("Número de tarjeta", "4242 4242 4242 4242")
                    Campo("Titular", "Laura Gómez")
                    Campo("Vence", "08/29")
                    Campo("CVV", "123")
                    Boton("Registrar y vincular") { go("emailreg") }
                }
                "emailreg" -> Pantalla("Verifica tu correo", null, null, go) {
                    Icono("✉️")
                    Text("Enviamos un mensaje a laura@correo.com", Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                    Caja("De: SportShop\nAsunto: Confirma tu registro\n\nHola Laura, gracias por unirte a SportShop. Valida tu cuenta para empezar a comprar.")
                    Boton("Validar correo") { go("home") }
                }
                "home" -> Pantalla("SportShop", null, "home", go) {
                    Campo("Buscar", "")
                    Text("Running · Gimnasio · Fútbol · Ciclismo", color = Color.Gray)
                    Producto("👟", "Tenis Runner Pro", "$229.900") { go("detail") }
                    Producto("⚽", "Balón de fútbol N.º 5", "$89.900") { go("detail") }
                    Producto("🏋️", "Mancuernas 10 kg", "$119.900") { go("detail") }
                }
                "detail" -> Pantalla("Producto", "home", null, go) {
                    Icono("👟", 90)
                    Text("Tenis Runner Pro", fontSize = 20.sp, fontWeight = FontWeight.Bold)
                    Text("$229.900", color = Verde, fontWeight = FontWeight.Bold)
                    Text("Tenis livianos con amortiguación para correr largas distancias.")
                    Campo("Talla", "41")
                    Boton("Agregar al carrito") { go("cart") }
                }
                "cart" -> Pantalla("Mi carrito", "home", "cart", go) {
                    Producto("👟", "Tenis Runner Pro · Talla 41 · x1", "$229.900") {}
                    Producto("⚽", "Balón N.º 5 · x1", "$89.900") {}
                    Text("Total: $319.800", fontWeight = FontWeight.Bold, fontSize = 18.sp)
                    Boton("Ir a pagar") { go("checkout") }
                }
                "checkout" -> Pantalla("Pagar", "cart", null, go) {
                    Campo("Dirección de envío", "Cra 10 # 20-30, Madrid")
                    Campo("Método de pago", "Tarjeta •••• 4242")
                    Caja("Subtotal $319.800\nEnvío $12.000\nTotal $331.800")
                    Boton("Confirmar compra") { go("confirm") }
                }
                "confirm" -> Pantalla("Compra realizada", null, null, go) {
                    Icono("✅")
                    Text("¡Gracias por tu compra!", Modifier.fillMaxWidth(), textAlign = TextAlign.Center, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                    Caja("Asunto: Confirmación de compra #FM-1043\nTotal pagado: $331.800\nLlegada estimada: 3 a 5 días.")
                    Boton("Ver mis pedidos") { go("orders") }
                    Boton("Seguir comprando", true) { go("home") }
                }
                "orders" -> Pantalla("Mis pedidos", null, "orders", go) {
                    Caja("Pedido #FM-1043 · Entregado\nTenis Runner Pro, Balón N.º 5\n$331.800")
                    Boton("Solicitar devolución", true) { go("return") }
                    Caja("Pedido #FM-0987 · En camino\nMancuernas 10 kg\n$119.900")
                }
                "return" -> Pantalla("Devolución", "orders", null, go) {
                    Campo("Producto", "Tenis Runner Pro")
                    Campo("Motivo", "Talla incorrecta")
                    Campo("Entrega a SportShop", "Llevar a tienda SportShop")
                    Campo("Comentarios", "")
                    Boton("Enviar solicitud") { go("retdone") }
                }
                else -> Pantalla("Devolución", null, null, go) {
                    Icono("📦")
                    Text("Solicitud enviada", Modifier.fillMaxWidth(), textAlign = TextAlign.Center, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                    Caja("Código: DEV-2210\nPresenta este código en SportShop junto al producto. El reembolso se aplica a la tarjeta •••• 4242.")
                    Boton("Volver a mis pedidos") { go("orders") }
                }
            }
        }
    }
}

@Composable
fun Pantalla(
    titulo: String, atras: String?, menu: String?, go: (String) -> Unit,
    contenido: @Composable ColumnScope.() -> Unit
) {
    Column(Modifier.fillMaxSize()) {
        Row(
            Modifier.fillMaxWidth().background(Verde).padding(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            if (atras != null) {
                Text("‹ ", color = Color.White, fontSize = 22.sp, modifier = Modifier.clickable { go(atras) })
            }
            Text(titulo, color = Color.White, fontWeight = FontWeight.Bold, fontSize = 18.sp)
        }
        Column(
            Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp),
            content = contenido
        )
        if (menu != null) {
            NavigationBar(containerColor = Color.White) {
                val items = listOf(
                    Triple("home", "🏠", "Inicio"), Triple("cart", "🛒", "Carrito"),
                    Triple("orders", "📦", "Pedidos"), Triple("login", "👤", "Cuenta")
                )
                items.forEach { (id, ico, nombre) ->
                    NavigationBarItem(
                        selected = id == menu, onClick = { go(id) },
                        icon = { Text(ico) }, label = { Text(nombre) },
                        colors = NavigationBarItemDefaults.colors(indicatorColor = VerdeClaro)
                    )
                }
            }
        }
    }
}

@Composable
fun Campo(etiqueta: String, valor: String) {
    var t by remember { mutableStateOf(valor) }
    OutlinedTextField(
        value = t, onValueChange = { t = it }, label = { Text(etiqueta) },
        modifier = Modifier.fillMaxWidth(), singleLine = true
    )
}

@Composable
fun Boton(texto: String, gris: Boolean = false, onClick: () -> Unit) {
    Button(
        onClick = onClick,
        modifier = Modifier.fillMaxWidth().height(48.dp),
        shape = RoundedCornerShape(12.dp),
        colors = ButtonDefaults.buttonColors(
            containerColor = if (gris) Color(0xFFEEEEEE) else Verde,
            contentColor = if (gris) Color(0xFF333333) else Color.White
        )
    ) { Text(texto, fontWeight = FontWeight.Bold) }
}

@Composable
fun Producto(emoji: String, nombre: String, precio: String, onClick: () -> Unit) {
    Row(
        Modifier.fillMaxWidth()
            .border(BorderStroke(1.dp, Color(0xFFE1E5EA)), RoundedCornerShape(10.dp))
            .clickable { onClick() }.padding(8.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Box(
            Modifier.size(54.dp).background(VerdeClaro, RoundedCornerShape(8.dp)),
            contentAlignment = Alignment.Center
        ) { Text(emoji, fontSize = 26.sp) }
        Column {
            Text(nombre, fontWeight = FontWeight.Bold)
            Text(precio)
        }
    }
}

@Composable
fun Caja(texto: String) {
    Text(
        texto,
        Modifier.fillMaxWidth()
            .border(BorderStroke(1.dp, Color(0xFFBBBBBB)), RoundedCornerShape(8.dp))
            .background(Color(0xFFFAFAFA)).padding(12.dp),
        fontSize = 14.sp
    )
}

@Composable
fun Icono(emoji: String, tam: Int = 48) {
    Text(emoji, Modifier.fillMaxWidth(), fontSize = tam.sp, textAlign = TextAlign.Center)
}
