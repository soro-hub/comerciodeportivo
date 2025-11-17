document.addEventListener('DOMContentLoaded', function () {
    const badge = document.getElementById('cart-badge');
    if (!badge) return;

    const data = localStorage.getItem('carritoIronFit');
    if (!data) return;

    try {
      const carrito = JSON.parse(data) || [];
      const cantidadTotal = carrito.reduce((total, item) => {
        const cant = typeof item.cantidad === 'number' ? item.cantidad : 1;
        return total + cant;
      }, 0);

      if (cantidadTotal > 0) {
        badge.textContent = cantidadTotal;
        badge.style.display = 'inline-flex'; // o 'inline-block'
      }
    } catch (e) {
      console.error('Error leyendo carrito desde storage', e);
    }
  });
