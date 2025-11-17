$(document).ready(function () {
  // Owl Carousel marcas
  $('.marcas-carousel').owlCarousel({
    loop: true,
    margin: 40,
    nav: false,
    dots: true,
    autoplay: true,
    autoplayTimeout: 2000,
    autoplayHoverPause: true,
    responsive: {
      0:   { items: 2 },
      576: { items: 3 },
      992: { items: 4 }
    }
  });

  // Botón flotante de WhatsApp
  $('#WAButton').floatingWhatsApp({
    phone: '5491123456789',       // tu número sin + ni 0
    popupMessage: '¡Hola! Somos SPORTZONE, ¿en qué podemos ayudarte?',
    message: 'Hola, vengo del sitio SPORTZONE y tengo una consulta.',
    showPopup: true,
    position: 'right',            // 'right' o 'left'
    headerTitle: 'Chat SPORTZONE',
    headerColor: '#FF9D00',       // barra del pop-up
    backgroundColor: '#25D366',   // color del botón
    zIndex: 9999
    // buttonImage: '<img src="img/whatsapp-white.svg" />' // opcional
  });
  
  AOS.init({
    duration: 800,   // duración de la animación
    offset: 150,     // cuántos px antes de entrar en viewport se dispara
    once: true       // anima solo la primera vez (no en cada scroll)
  });
});