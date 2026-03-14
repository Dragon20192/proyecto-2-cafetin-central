
var usuarios = [
    { usuario: "ClienteUCV", password: "Central_123", rol: "cliente" },
    { usuario: "caja_01", password: "Cajero#123", rol: "cajero" },
    { usuario: "adminRoot", password: "cafetinAdmin", rol: "admin" }
];

window.onload = function() {
    console.log("🚀 Login funcionando");
    
    // Aquí sacamos los elementos del html
    var formulario = document.getElementById('miFormulario');
    var usuarioInput = document.getElementById('usuarioInput');
    var passwordInput = document.getElementById('passwordInput');
    
    // Se muestra la ventana de error
    var errorDiv = document.createElement('div');
    errorDiv.style.color = "red";
    errorDiv.style.textAlign = "center";
    errorDiv.style.marginTop = "10px";
    errorDiv.style.padding = "10px";
    errorDiv.style.fontWeight = "bold";
    errorDiv.id = "errorDiv";
    
    // Se agrega el errorDiv después del botón
    var boton = document.querySelector('.formulario__login button');
    if(boton) {
        boton.parentNode.insertBefore(errorDiv, boton.nextSibling);
    }
    //Función para buscar usuario pa
    function buscarUsuario(user, pass) {
        for(var i = 0; i < usuarios.length; i++) {
            if(usuarios[i].usuario === user && usuarios[i].password === pass) {
                return usuarios[i];
            }
        }
        return null;
    }
    
    // para redirigir
    function redirigir(usuario) {
        console.log(" Redirigiendo a: " + usuario.rol);
        
        if(usuario.rol === "cliente") {
            window.location.href = "/paginas/modulo de cliente.html";
        }
        else if(usuario.rol === "cajero") {
            window.location.href = "/paginas/caja.html";
        }
        else if(usuario.rol === "admin") {
            window.location.href = "/paginas/administrador.html";

        }
    }
    
    // para cuando el formulario se envia
    if(formulario) {
        formulario.onsubmit = function(event) {
            event.preventDefault(); // con esto se evita recargar
            
            var usuarioEscrito = usuarioInput.value;
            var passwordEscrito = passwordInput.value;
            
            // Validar campos vacíos
            if(usuarioEscrito === "" || passwordEscrito === "") {
                errorDiv.innerHTML = " Completa todos los campos";
                return;
            }
            
            // Buscar usuario
            var usuarioEncontrado = buscarUsuario(usuarioEscrito, passwordEscrito);
            
            // Si existe, redirigir
            if(usuarioEncontrado !== null) {
                redirigir(usuarioEncontrado);
            } else {
                errorDiv.innerHTML = " Usuario o contraseña incorrectos";
                passwordInput.value = "";
            }
        };
    }
};