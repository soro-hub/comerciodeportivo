// Validación del formulario con Bootstrap
(function() {
  'use strict';

  // Obtener el formulario
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const successAlert = document.getElementById('successAlert');

  // Función para validar email
  function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // Función para validar teléfono
  function validarTelefono(telefono) {
    const re = /^[0-9]{8,15}$/;
    return re.test(telefono);
  }

  // Validación en tiempo real para cada campo
  const campos = form.querySelectorAll('.form-control, .form-select, .form-check-input');
  
  campos.forEach(campo => {
    campo.addEventListener('input', function() {
      validarCampo(this);
    });

    campo.addEventListener('blur', function() {
      validarCampo(this);
    });
  });

  // Función para validar un campo individual
  function validarCampo(campo) {
    if (campo.type === 'checkbox') {
      if (campo.checked) {
        campo.classList.remove('is-invalid');
        campo.classList.add('is-valid');
        return true;
      } else {
        campo.classList.remove('is-valid');
        campo.classList.add('is-invalid');
        return false;
      }
    }

    if (!campo.checkValidity()) {
      campo.classList.remove('is-valid');
      campo.classList.add('is-invalid');
      return false;
    }

    // Validaciones adicionales
    if (campo.type === 'email') {
      if (!validarEmail(campo.value)) {
        campo.classList.remove('is-valid');
        campo.classList.add('is-invalid');
        return false;
      }
    }

    if (campo.type === 'tel') {
      if (!validarTelefono(campo.value)) {
        campo.classList.remove('is-valid');
        campo.classList.add('is-invalid');
        return false;
      }
    }

    campo.classList.remove('is-invalid');
    campo.classList.add('is-valid');
    return true;
  }

  // Manejar el envío del formulario
  form.addEventListener('submit', function(event) {
    event.preventDefault();
    event.stopPropagation();

    let formularioValido = true;

    // Validar todos los campos
    campos.forEach(campo => {
      if (!validarCampo(campo)) {
        formularioValido = false;
      }
    });

    // Si el formulario es válido, procesar el envío
    if (formularioValido && form.checkValidity()) {
      procesarFormulario();
    } else {
      // Scroll al primer campo con error
      const primerError = form.querySelector('.is-invalid');
      if (primerError) {
        primerError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        primerError.focus();
      }
    }

    form.classList.add('was-validated');
  }, false);

  // Función para procesar el formulario
  function procesarFormulario() {
    // Deshabilitar botón mientras se procesa
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>ENVIANDO...';

    // Obtener datos del formulario
    const datos = {
      nombre: document.getElementById('nombre').value,
      email: document.getElementById('email').value,
      telefono: document.getElementById('telefono').value,
      asunto: document.getElementById('asunto').value,
      mensaje: document.getElementById('mensaje').value
    };

    // Simulación de envío (aquí iría la llamada a tu backend)
    setTimeout(() => {
      // Mostrar alerta de éxito
      successAlert.style.display = 'block';
      
      // Scroll suave a la alerta
      successAlert.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Resetear el formulario
      form.reset();
      form.classList.remove('was-validated');
      
      // Remover clases de validación
      campos.forEach(campo => {
        campo.classList.remove('is-valid', 'is-invalid');
      });

      // Restaurar botón
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'ENVIAR CONSULTA';

      // Opcional: enviar por WhatsApp (solo loguea en consola ahora)
      enviarPorWhatsApp(datos);

      // Ocultar alerta después de 8 segundos
      setTimeout(() => {
        successAlert.style.display = 'none';
      }, 8000);

    }, 2000); // Simula 2 segundos de procesamiento
  }

  // Función para enviar por WhatsApp (simulada)
  function enviarPorWhatsApp(datos) {
    const mensaje = `
🔵 *Nueva Consulta desde Web*

*Nombre:* ${datos.nombre}
*Email:* ${datos.email}
*Teléfono:* ${datos.telefono}
*Asunto:* ${datos.asunto}

*Mensaje:*
${datos.mensaje}
    `.trim();

    // Si quisieras activar el envío real:
    // const whatsappUrl = `https://wa.me/5491123456789?text=${encodeURIComponent(mensaje)}`;
    // window.open(whatsappUrl, '_blank');
    
    console.log('Datos del formulario:', datos);
    console.log('Mensaje WhatsApp:', mensaje);
  }

  // Contador de caracteres para el textarea
  const mensajeTextarea = document.getElementById('mensaje');
  const contadorDiv = document.createElement('div');
  contadorDiv.className = 'form-text text-end';
  contadorDiv.style.marginTop = '5px';
  contadorDiv.style.fontSize = '0.85rem';
  mensajeTextarea.parentNode.appendChild(contadorDiv);

  function actualizarContador() {
    const longitud = mensajeTextarea.value.length;
    const minimo = 20;
    const falta = Math.max(0, minimo - longitud);
    
    if (falta > 0) {
      contadorDiv.innerHTML = `<span style="color: #dc3545;">${longitud} caracteres (faltan ${falta} para el mínimo)</span>`;
    } else {
      contadorDiv.innerHTML = `<span style="color: #28a745;">${longitud} caracteres ✓</span>`;
    }
  }

  mensajeTextarea.addEventListener('input', actualizarContador);
  actualizarContador();

  // Prevenir doble envío (extra seguridad)
  form.addEventListener('submit', function() {
    submitBtn.disabled = true;
  });

  // Animación de entrada para las cards de info y sucursales
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '0';
        entry.target.style.transform = 'translateY(20px)';
        entry.target.style.transition = 'all 0.6s ease-out';
        
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, 100);
        
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observar elementos para animación
  document.querySelectorAll('.info-card, .sucursal-card').forEach(card => {
    observer.observe(card);
  });

  // Smooth scroll para enlaces internos (si los hubiera)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

})();

// Función adicional: validar formulario antes de enviar (por si querés llamarla desde otro lado)
function validarFormularioCompleto() {
  const form = document.getElementById('contactForm');
  const isValid = form.checkValidity();
  
  if (!isValid) {
    form.classList.add('was-validated');
    return false;
  }
  
  return true;
}

// Función para limpiar formulario manualmente
function limpiarFormulario() {
  const form = document.getElementById('contactForm');
  form.reset();
  form.classList.remove('was-validated');
  
  const campos = form.querySelectorAll('.form-control, .form-select, .form-check-input');
  campos.forEach(campo => {
    campo.classList.remove('is-valid', 'is-invalid');
  });
}


$(document).ready(function () {
  $('#WAButton').floatingWhatsApp({
    phone: '5491123456789',
    popupMessage: '¡Hola! Somos SPORTZONE, ¿en qué podemos ayudarte?',
    message: 'Hola, vengo del sitio SPORTZONE y tengo una consulta.',
    showPopup: true,
    position: 'right',
    headerTitle: 'Chat SPORTZONE',
    headerColor: '#FF9D00',
    backgroundColor: '#25D366',
    zIndex: 9999
  });
});