// datos fijos de los productos
var productos = [
    { id: 1, nombre: "Café Negro", precio: 1.05, categoria: "cafe", imagen: "/assets/images/cafe.png" },
    { id: 2, nombre: "Capuchino", precio: 2.50, categoria: "cafe", imagen: "/assets/images/cafe.png" },
    { id: 3, nombre: "Té Verde", precio: 1.05, categoria: "te", imagen: "/assets/images/imagen de te.png" },
    { id: 4, nombre: "Té Negro", precio: 1.05, categoria: "te", imagen: "/assets/images/imagen de te.png" },
    { id: 5, nombre: "Galletas", precio: 1.05, categoria: "galletas", imagen: "/assets/images/descarga.png" },
    { id: 6, nombre: "Pastelito", precio: 1.05, categoria: "pastelitos", imagen: "/assets/images/pastelitos.png" },
    { id: 7, nombre: "Arepa", precio: 1.05, categoria: "arepas", imagen: "/assets/images/arepas.png" },
    { id: 8, nombre: "Jugo", precio: 1.05, categoria: "bebidas", imagen: "/assets/images/Bebidas.png" }
];

var historial = [
    { fecha: "10/03/2024", items: ["Café Negro", "Arepa"], total: 2.10 },
    { fecha: "08/03/2024", items: ["Capuchino", "Pastelito"], total: 3.55 }
];

var carrito = [];
var productosVisibles = 4;

// inicio
window.onload = function() {
    mostrarProductos();
    actualizarHistorial();
    actualizarContador();
};

// la navegación
function mostrarInicio() {
    document.getElementById('inicio').style.display = 'block';
    document.getElementById('productos').style.display = 'none';
    document.getElementById('historial').style.display = 'none';
}

function mostrarProductos() {
    document.getElementById('inicio').style.display = 'none';
    document.getElementById('productos').style.display = 'block';
    document.getElementById('historial').style.display = 'none';
    actualizarProductosEnPagina();
}

function mostrarHistorial() {
    document.getElementById('inicio').style.display = 'none';
    document.getElementById('productos').style.display = 'none';
    document.getElementById('historial').style.display = 'block';
}

// productos
function actualizarProductosEnPagina() {
    var contenedor = document.getElementById('productosContainer');
    contenedor.innerHTML = '';
    
    for(var i = 0; i < productosVisibles; i++) {
        if(i < productos.length) {
            var p = productos[i];
            contenedor.innerHTML += `
                <div class="producto-card">
                    <div class="producto-imagen">
                        <img src="${p.imagen}" alt="${p.nombre}" style="max-width:100%; max-height:120px;">
                    </div>
                    <div class="producto-info">
                        <h3>${p.nombre}</h3>
                        <span class="precio">$${p.precio.toFixed(2)}</span>
                        <button class="boton-comprar" onclick="agregarAlCarrito(${p.id})">+</button>
                    </div>
                </div>
            `;
        }
    }
}

function filtroCategoria(categoria) {
    // Quitar clase activo de todos
    var botones = document.getElementsByClassName('categoria-btn');
    for(var i = 0; i < botones.length; i++) {
        botones[i].classList.remove('activo');
    }
    
    // Poner clase activo al que clickeamos
    event.target.classList.add('activo');
    
    // Filtrar
    var contenedor = document.getElementById('productosContainer');
    contenedor.innerHTML = '';
    var contador = 0;
    
    for(var i = 0; i < productos.length; i++) {
        if(categoria === 'todos' || productos[i].categoria === categoria) {
            if(contador < productosVisibles) {
                var p = productos[i];
                contenedor.innerHTML += `
                    <div class="producto-card">
                        <div class="producto-imagen">
                            <img src="${p.imagen}" alt="${p.nombre}" style="max-width:100%; max-height:120px;">
                        </div>
                        <div class="producto-info">
                            <h3>${p.nombre}</h3>
                            <span class="precio">$${p.precio.toFixed(2)}</span>
                            <button class="boton-comprar" onclick="agregarAlCarrito(${p.id})">+</button>
                        </div>
                    </div>
                `;
                contador++;
            }
        }
    }
}

function cargarMas() {
    productosVisibles += 2;
    actualizarProductosEnPagina();
}

// Carrito
function agregarAlCarrito(id) {
    // Buscar producto
    var producto = null;
    for(var i = 0; i < productos.length; i++) {
        if(productos[i].id === id) {
            producto = productos[i];
            break;
        }
    }
    
    // Verificar si ya está
    var encontrado = false;
    for(var i = 0; i < carrito.length; i++) {
        if(carrito[i].id === id) {
            carrito[i].cantidad++;
            encontrado = true;
            break;
        }
    }
    
    // Si no está, agregar
    if(!encontrado) {
        carrito.push({
            id: id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });
    }
    
    actualizarContador();
    alert('Agregaste ' + producto.nombre + ' al carrito');
}

function actualizarContador() {
    var total = 0;
    for(var i = 0; i < carrito.length; i++) {
        total += carrito[i].cantidad;
    }
    document.getElementById('contadorCarrito').innerHTML = total;
}

function abrirCarrito() {
    var modal = document.getElementById('modalCarrito');
    var lista = document.getElementById('listaCarrito');
    
    lista.innerHTML = '';
    var totalPagar = 0;
    
    if(carrito.length === 0) {
        lista.innerHTML = '<p style="text-align:center;">El carrito está vacío</p>';
    } else {
        for(var i = 0; i < carrito.length; i++) {
            var item = carrito[i];
            var subtotal = item.precio * item.cantidad;
            totalPagar += subtotal;
            
            lista.innerHTML += `
                <div style="display:flex; justify-content:space-between; padding:10px; border-bottom:1px solid #ccc;">
                    <span>${item.nombre} x${item.cantidad}</span>
                    <span>
                        $${subtotal.toFixed(2)}
                        <button onclick="eliminarDelCarrito(${item.id})" style="background:#003366; color:white; border:none; padding:3px 8px; border-radius:5px; margin-left:10px;">X</button>
                    </span>
                </div>
            `;
        }
    }
    
    document.getElementById('subtotalCarrito').innerHTML = 'Total: $' + totalPagar.toFixed(2);
    modal.style.display = 'block';
}

function cerrarCarrito() {
    document.getElementById('modalCarrito').style.display = 'none';
}

function eliminarDelCarrito(id) {
    var nuevoCarrito = [];
    for(var i = 0; i < carrito.length; i++) {
        if(carrito[i].id !== id) {
            nuevoCarrito.push(carrito[i]);
        }
    }
    carrito = nuevoCarrito;
    actualizarContador();
    abrirCarrito();
}

function pagar() {
    if(carrito.length === 0) {
        alert('El carrito está vacío');
        return;
    }
    
    // Calcular total
    var total = 0;
    var itemsComprados = [];
    
    for(var i = 0; i < carrito.length; i++) {
        total += carrito[i].precio * carrito[i].cantidad;
        itemsComprados.push(carrito[i].nombre);
    }
    
    // Fecha actual
    var fecha = new Date();
    var fechaStr = fecha.getDate() + '/' + (fecha.getMonth() + 1) + '/' + fecha.getFullYear();
    
    // Agregar al historial
    historial.unshift({
        fecha: fechaStr,
        items: itemsComprados,
        total: total
    });
    
    // Vaciar carrito
    carrito = [];
    actualizarContador();
    cerrarCarrito();
    actualizarHistorial();
    
    alert('¡Gracias por tu compra! Total: $' + total.toFixed(2));
}

// Historial
function actualizarHistorial() {
    var contenedor = document.getElementById('historialContainer');
    contenedor.innerHTML = '';
    
    for(var i = 0; i < historial.length; i++) {
        var item = historial[i];
        var itemsLista = '';
        
        for(var j = 0; j < item.items.length; j++) {
            itemsLista += '<li>' + item.items[j] + '</li>';
        }
        
        contenedor.innerHTML += `
            <div class="historial-item">
                <div class="historial-fecha">📅 ${item.fecha}</div>
                <ul class="historial-productos">${itemsLista}</ul>
                <div class="historial-total">💰 $${item.total.toFixed(2)}</div>
            </div>
        `;
    }
}