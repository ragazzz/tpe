// Validación del formulario
document.querySelector('form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const contraseña = document.getElementById('contraseña').value;
    
    limpiarErrores();
    let esValido = true;
    
    if (nombre === '') {
        mostrarError('nombre', 'El nombre es requerido');
        esValido = false;
    }
    
    if (correo === '') {
        mostrarError('correo', 'El correo es requerido');
        esValido = false;
    } else if (!validarEmail(correo)) {
        mostrarError('correo', 'El formato del correo no es válido');
        esValido = false;
    }
    
    if (contraseña === '') {
        mostrarError('contraseña', 'La contraseña es requerida');
        esValido = false;
    } else if (contraseña.length < 8) {
        mostrarError('contraseña', 'La contraseña debe tener al menos 8 caracteres');
        esValido = false;
    }
    
    if (esValido) {
        alert('¡Cuenta creada exitosamente!');
    }
});

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function mostrarError(idCampo, mensaje) {
    const campo = document.getElementById(idCampo);
    const div = document.createElement('div');
    div.className = 'error-message';
    div.textContent = mensaje;
    div.style.color = '#e74c3c';
    div.style.fontSize = '0.85em';
    div.style.marginTop = '5px';
    campo.parentElement.appendChild(div);
}

function limpiarErrores() {
    const errores = document.querySelectorAll('.error-message');
    errores.forEach(error => error.remove());
}


