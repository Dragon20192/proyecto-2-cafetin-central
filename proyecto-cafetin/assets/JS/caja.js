let totalVenta = 0;

function agregarAlPedido(nombre, precio) {
    const listaUI = document.getElementById('lista-pedido');
    const totalUI = document.getElementById('total-venta');

    const nuevoItem = document.createElement('li');
    nuevoItem.innerHTML = `
        <div class="item-info">
            <span class="nombre-prod">${nombre}</span>
            <span class="precio-prod">$${precio.toFixed(2)}</span>
        </div>
        <button class="btn-borrar-item" onclick="eliminarItem(this, ${precio})">✕</button>
    `;
    
    listaUI.appendChild(nuevoItem);
    
    // Sumar al total global
    totalVenta += precio;
    totalUI.textContent = totalVenta.toFixed(2);

    // Auto-scroll al final del ticket
    const contenedorRecibo = document.querySelector('.espacio-recibo');
    contenedorRecibo.scrollTop = contenedorRecibo.scrollHeight;
}

function eliminarItem(boton, precio) {
    const item = boton.parentElement;
    const totalUI = document.getElementById('total-venta');

    totalVenta -= precio;
    if (totalVenta < 0) totalVenta = 0;

    totalUI.textContent = totalVenta.toFixed(2);
    item.remove();
}

function filtrarProductos() {
    let filtro = document.getElementById('inputBusqueda').value.toLowerCase();
    let productos = document.querySelectorAll('.card-producto');

    productos.forEach(card => {
        let nombre = card.querySelector('span').textContent.toLowerCase();
        card.style.display = nombre.includes(filtro) ? "" : "none";
    });
}

function emitirRecibo() {
    if (totalVenta === 0) {
        alert("El pedido está vacío. Seleccione productos.");
        return;
    }

    const confirmar = confirm(`¿Cerrar venta por $${totalVenta.toFixed(2)}?`);
    
    if (confirmar) {
        alert(" Venta procesada con éxito.");
        
        // Limpieza total para el siguiente cliente
        totalVenta = 0;
        document.getElementById('total-venta').textContent = "0.00";
        document.getElementById('lista-pedido').innerHTML = "";
    }
}