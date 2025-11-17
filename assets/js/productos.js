// Array de productos
const productos = [
  {
    id: 1,
    nombre: 'Zapatillas Running Pro',
    precio: 89.99,
    imagen: 'assets/img/zzapa.jpg',
    categoria: 'Calzado',
    descripcion: 'Zapatillas de alto rendimiento con amortiguación avanzada',
    tallas: ['38', '39', '40', '41', '42', '43', '44']
  },
  {
    id: 2,
    nombre: 'Camiseta Deportiva Elite',
    precio: 45.99,
    imagen: 'assets/img/remee.jpg',
    categoria: 'Ropa',
    descripcion: 'Tejido transpirable de secado rápido',
    tallas: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 3,
    nombre: 'Short Running Performance',
    precio: 39.99,
    imagen: 'assets/img/short3.jpg',
    categoria: 'Ropa',
    descripcion: 'Comodidad y libertad de movimiento garantizada',
    tallas: ['S', 'M', 'L', 'XL']
  },
  {
    id: 4,
    nombre: 'Calzas Fitness Premium',
    precio: 54.99,
    imagen: 'assets/img/calz4.jpg',
    categoria: 'Ropa',
    descripcion: 'Diseño anatómico con compresión inteligente',
    tallas: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: 5,
    nombre: 'Campera Deportiva All Season',
    precio: 119.99,
    imagen: 'assets/img/conj.jpg',
    categoria: 'Abrigo',
    descripcion: 'Resistente al viento y agua, perfecta para exterior',
    tallas: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 6,
    nombre: 'Top Deportivo Mujer',
    precio: 34.99,
    imagen: 'assets/img/top.jpg',
    categoria: 'Ropa',
    descripcion: 'Soporte óptimo y máxima comodidad',
    tallas: ['XS', 'S', 'M', 'L']
  },
  {
    id: 7,
    nombre: 'Conjunto Training Elite',
    precio: 129.99,
    imagen: 'assets/img/conjunto3.jpg',
    categoria: 'Conjuntos',
    descripcion: 'Set completo para entrenamientos intensivos',
    tallas: ['S', 'M', 'L', 'XL']
  },
  {
    id: 8,
    nombre: 'Zapatillas Cross Training',
    precio: 94.99,
    imagen: 'assets/img/zapra.jpg',
    categoria: 'Calzado',
    descripcion: 'Versatilidad para todo tipo de ejercicio',
    tallas: ['38', '39', '40', '41', '42', '43', '44', '45']
  },
  {
    id: 9,
    nombre: 'Remera Técnica Coolmax',
    precio: 42.99,
    imagen: 'assets/img/conjunto2.jpg',
    categoria: 'Ropa',
    descripcion: 'Tecnología de control de temperatura',
    tallas: ['S', 'M', 'L', 'XL', 'XXL']
  }
];

// Estado del carrito
let carrito = [];

function guardarCarrito() {
  localStorage.setItem('carritoIronFit', JSON.stringify(carrito));
}

function cargarCarritoDesdeStorage() {
  const data = localStorage.getItem('carritoIronFit');
  if (data) {
    try {
      carrito = JSON.parse(data);
    } catch (error) {
      console.error('Error al leer carrito desde storage', error);
      carrito = [];
      localStorage.removeItem('carritoIronFit');
    }
  }
}

// Función para cargar productos dinámicamente en el HTML
function cargarProductos() {
  const contenedor = $('#productos-container');
  contenedor.empty();
  
  productos.forEach(producto => {
    const productoHTML = `
      <div class="col-lg-4 col-md-6 mb-4">
        <div class="card product-card h-100 border-0 shadow-sm">
          <div class="product-image-container">
            <img 
              src="${producto.imagen}" 
              class="card-img-top" 
              alt="${producto.nombre}"
            />
          </div>
          <div class="card-body d-flex flex-column" style="padding: 1.25rem;">
            <span class="badge mb-2 align-self-start" style="background-color: #FFD166; color: #0D0D0D; font-size: 0.75rem; font-weight: 700;">
              ${producto.categoria}
            </span>
            <h5 class="card-title" style="font-size: 1.15rem; color: #0D0D0D; min-height: 48px; font-weight: 800; margin-bottom: 0.5rem; line-height: 1.3; font-family: 'Nunito Sans', sans-serif;">
              ${producto.nombre}
            </h5>
            <p class="card-text text-muted" style="font-size: 0.875rem; margin-bottom: 0.75rem; line-height: 1.4;">
              ${producto.descripcion}
            </p>
            <div class="mt-auto">
              <p class="mb-2" style="font-size: 1.65rem; color: #FF9D00; font-family: 'Bebas Neue', sans-serif; font-weight: 700; letter-spacing: 0.5px;">
                $${producto.precio.toFixed(2)}
              </p>
              <button 
                class="btn btn-agregar w-100" 
                data-id="${producto.id}"
              >
                AGREGAR AL CARRITO
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    contenedor.append(productoHTML);
  });
}

// Función para agregar producto al carrito
function agregarAlCarrito(idProducto) {
  const producto = productos.find(p => p.id === idProducto);
  const itemExistente = carrito.find(item => item.id === idProducto);
  
  if (itemExistente) {
    itemExistente.cantidad++;
    mostrarNotificacion(`Se actualizó la cantidad de ${producto.nombre}`);
  } else {
    carrito.push({
      ...producto,
      cantidad: 1
    });
    mostrarNotificacion(`${producto.nombre} agregado al carrito`);
  }
  
  actualizarCarrito();
}

// Función para actualizar la vista del carrito
function actualizarCarrito() {
  const cantidadTotal = carrito.reduce((total, item) => total + item.cantidad, 0);
  const precioTotal = carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
  
  $('#cart-badge').text(cantidadTotal).toggle(cantidadTotal > 0);
  
  const carritoLista = $('#carrito-lista');
  carritoLista.empty();
  
  if (carrito.length === 0) {
    carritoLista.html(`
      <div class="text-center py-5">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#B3B2B2" stroke-width="2" class="mb-3">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <p class="text-muted">Tu carrito está vacío</p>
      </div>
    `);
    $('#carrito-footer').hide();
  } else {
    carrito.forEach(item => {
      const itemHTML = `
        <div class="cart-item mb-3 p-3 border rounded">
          <div class="d-flex gap-3">
            <img 
              src="${item.imagen}" 
              alt="${item.nombre}"
              style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;"
            />
            <div class="flex-grow-1">
              <h6 class="mb-1" style="font-size: 0.95rem;">${item.nombre}</h6>
              <p class="mb-2" style="color: #FF9D00;">$${item.precio.toFixed(2)}</p>
              
              <div class="d-flex align-items-center gap-2">
                <button class="btn btn-sm btn-outline-secondary btn-decrementar" data-id="${item.id}" style="width: 32px; height: 32px; padding: 0;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </button>
                <span style="min-width: 30px; text-align: center;">${item.cantidad}</span>
                <button class="btn btn-sm btn-outline-secondary btn-incrementar" data-id="${item.id}" style="width: 32px; height: 32px; padding: 0;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </button>
                <button class="btn btn-sm btn-outline-danger ms-auto btn-eliminar" data-id="${item.id}" style="width: 32px; height: 32px; padding: 0;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
      carritoLista.append(itemHTML);
    });
    
    $('#total-precio').text(`$${precioTotal.toFixed(2)}`);
    $('#carrito-footer').show();
  }

  guardarCarrito();
}

function incrementarCantidad(idProducto) {
  const item = carrito.find(item => item.id === idProducto);
  if (item) {
    item.cantidad++;
    actualizarCarrito();
  }
}

function decrementarCantidad(idProducto) {
  const item = carrito.find(item => item.id === idProducto);
  if (item && item.cantidad > 1) {
    item.cantidad--;
    actualizarCarrito();
  }
}

function eliminarDelCarrito(idProducto) {
  const producto = carrito.find(item => item.id === idProducto);
  carrito = carrito.filter(item => item.id !== idProducto);
  if (producto) {
    mostrarNotificacion(`${producto.nombre} eliminado del carrito`, 'info');
  }
  actualizarCarrito();
}

function mostrarNotificacion(mensaje, tipo = 'success') {
  const alerta = $(`
    <div class="alert alert-${tipo === 'info' ? 'info' : 'success'} alert-dismissible fade show position-fixed" 
         style="top: 20px; right: 20px; z-index: 9999; min-width: 300px;" role="alert">
      ${mensaje}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `);
  
  $('body').append(alerta);
  
  setTimeout(() => {
    alerta.alert('close');
  }, 3000);
}

function abrirCheckout() {
  if (carrito.length === 0) {
    mostrarNotificacion('El carrito está vacío', 'info');
    return;
  }
  
  const resumenPedido = $('#resumen-pedido');
  resumenPedido.empty();
  
  let totalPrecio = 0;
  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    totalPrecio += subtotal;
    resumenPedido.append(`
      <div class="d-flex justify-content-between mb-1" style="font-size: 0.9rem;">
        <span>${item.nombre} x${item.cantidad}</span>
        <span>$${subtotal.toFixed(2)}</span>
      </div>
    `);
  });
  
  resumenPedido.append(`
    <hr>
    <div class="d-flex justify-content-between">
      <strong>Total:</strong>
      <strong style="color: #FF9D00; font-size: 1.2rem;">$${totalPrecio.toFixed(2)}</strong>
    </div>
  `);
  
  const offcanvas = bootstrap.Offcanvas.getInstance($('#carritoOffcanvas')[0]);
  if (offcanvas) {
    offcanvas.hide();
  }
  
  const modal = new bootstrap.Modal($('#checkoutModal')[0]);
  modal.show();
}

function finalizarPorWhatsApp() {
  const nombre = $('#nombre').val();
  const telefono = $('#telefono').val();
  const direccion = $('#direccion').val();
  const notas = $('#notas').val();
  
  if (!nombre || !telefono || !direccion) {
    mostrarNotificacion('Por favor completá todos los campos requeridos', 'info');
    return;
  }
  
  const productosTexto = carrito.map(item => 
    `- ${item.nombre} (x${item.cantidad}) - $${(item.precio * item.cantidad).toFixed(2)}`
  ).join('%0A');
  
  const mensaje = 
    `Hola, soy ${nombre}.%0A` +
    `Quiero realizar el siguiente pedido:%0A%0A${productosTexto}%0A%0A` +
    `Total: $${carrito.reduce((t, item) => t + item.precio * item.cantidad, 0).toFixed(2)}%0A%0A` +
    `Datos de envío:%0A` +
    `Teléfono: ${telefono}%0A` +
    `Dirección: ${direccion}%0A` +
    (notas ? `Notas: ${notas}` : '');
  
  const url = `https://wa.me/5491123456789?text=${mensaje}`;
  window.open(url, '_blank');
}

function finalizarPorEmail() {
  const nombre = $('#nombre').val();
  const email = $('#email').val() || 'sin-email@cliente.com';
  const telefono = $('#telefono').val();
  const direccion = $('#direccion').val();
  const notas = $('#notas').val();
  
  if (!nombre || !telefono || !direccion) {
    mostrarNotificacion('Por favor completá todos los campos requeridos', 'info');
    return;
  }
  
  const productosTexto = carrito.map(item => 
    `- ${item.nombre} (x${item.cantidad}) - $${(item.precio * item.cantidad).toFixed(2)}`
  ).join('%0A');
  
  const cuerpo = 
    `Cliente: ${nombre}%0A` +
    `Email: ${email}%0A` +
    `Teléfono: ${telefono}%0A` +
    `Dirección: ${direccion}%0A%0A` +
    `Pedido:%0A${productosTexto}%0A%0A` +
    `Total: $${carrito.reduce((t, item) => t + item.precio * item.cantidad, 0).toFixed(2)}%0A%0A` +
    (notas ? `Notas: ${notas}` : '');
  
  const mailto = `mailto:ventas@sportzone.com?subject=Nuevo pedido desde SPORTZONE&body=${cuerpo}`;
  window.location.href = mailto;
}

$(document).ready(function () {
  cargarCarritoDesdeStorage();
  cargarProductos();
  actualizarCarrito();

  $('#productos-container').on('click', '.btn-agregar', function () {
    const idProducto = parseInt($(this).data('id'), 10);
    agregarAlCarrito(idProducto);
  });

  $('#carrito-lista').on('click', '.btn-incrementar', function () {
    const idProducto = parseInt($(this).data('id'), 10);
    incrementarCantidad(idProducto);
  });

  $('#carrito-lista').on('click', '.btn-decrementar', function () {
    const idProducto = parseInt($(this).data('id'), 10);
    decrementarCantidad(idProducto);
  });

  $('#carrito-lista').on('click', '.btn-eliminar', function () {
    const idProducto = parseInt($(this).data('id'), 10);
    eliminarDelCarrito(idProducto);
  });

  $('#btn-checkout').on('click', abrirCheckout);
  $('#btn-whatsapp').on('click', finalizarPorWhatsApp);
  $('#btn-email').on('click', finalizarPorEmail);

  // Abrir carrito si viene de index con ?openCart=1
  const params = new URLSearchParams(window.location.search);
  if (params.get('openCart') === '1') {
    const offcanvas = new bootstrap.Offcanvas($('#carritoOffcanvas')[0]);
    offcanvas.show();
  }
});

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