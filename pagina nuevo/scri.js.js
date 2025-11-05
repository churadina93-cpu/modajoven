
//script.js
const listaCarrito = document.getElementById('lista-Carrito');

function agregarAlCarrito(producto) {

  const item = document.createElement('li');
  item.textContent = producto;
  listaCarrito.appendChild(item);
 alert("¡Producto agregado al carrito!");
}





function enviarFormulario(event) {
  event.preventDefault();
  alert("Gracias por tu mensaje. Te contactaremos pronto.");
}




function simularPago() {
  alert("Compra realizada con éxito. ¡Gracias por elegir Moda Joven!");
}