function guardarProducto() {
    const nombreInput = document.getElementById('nombre-p');
    const precioInput = document.getElementById('precio-p');
    const nombre = nombreInput.value.trim();
    const precio = precioInput.value;

    // Mapa de imágenes actualizado con empanadas
    const mapaImagenes = {
        "arepa": "arepas.png",
        "empanada": "empanadas.webp", // <--- Nueva línea añadida
        "pastelito": "pastelitos.png",
        "café": "cafe.png",
        "cafe": "cafe.png",
        "jugo": "jugos.png",
        "té": "te.png",
        "te": "te.png",
        "bebida": "Bebidas.png",
        "galleta": "galletas.png",
        "tortilla": "image_8dc09b.png"
    };

    if (nombre === "" || precio === "") {
        alert("Por favor, ingresa el nombre y el precio.");
        return;
    }

    let imagenEncontrada = "info.png"; 
    const nombreMinuscula = nombre.toLowerCase();

    for (let clave in mapaImagenes) {
        if (nombreMinuscula.includes(clave)) {
            imagenEncontrada = mapaImagenes[clave];
            break;
        }
    }

    const lista = document.getElementById('lista-gestion');
    const nuevoItem = document.createElement('div');
    nuevoItem.className = 'item-gestion';
    
    nuevoItem.innerHTML = `
        <img src="${imagenEncontrada}" alt="${nombre}">
        <div class="info-item">
            <strong>${nombre}</strong>
            <small>$${parseFloat(precio).toFixed(2)}</small>
        </div>
        <button class="btn-eliminar" onclick="this.parentElement.remove()">Eliminar</button>
    `;

    lista.appendChild(nuevoItem);
    nombreInput.value = "";
    precioInput.value = "";
    nombreInput.focus();
}