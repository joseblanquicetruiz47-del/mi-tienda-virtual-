// Variables que guardan los productos elegidos y el total
let productoSeleccionado = "";
let total = 0;

// Agrega un producto al carrito y suma su precio
function agregarProducto(nombre, valor) {
  total = total + valor;

  if (productoSeleccionado === "") {
    productoSeleccionado = "(" + nombre + " - $" + valor + ")";
  } else {
    productoSeleccionado =
      productoSeleccionado + ", (" + nombre + " - $" + valor + ")";
  }

  document.getElementById("producto-elegido").innerText =
    productoSeleccionado;

  document.getElementById("total-carrito").innerText =
    "Total: $" + total;

  document.getElementById("total-compra").value = total;

  alert("¡Has agregado " + nombre + " al carrito!");
}

// Simula el pago y luego limpia el carrito
function simularPago(evento) {
  evento.preventDefault();

  let nombre = document.getElementById("nombre-cliente").value;

  if (productoSeleccionado === "") {
    alert("Por favor selecciona un producto primero.");
    return;
  }

  alert(
    "¡Gracias por tu compra, " +
      nombre +
      "! Has comprado: " +
      productoSeleccionado +
      ".\n\nTotal: $" +
      total
  );

  document.getElementById("producto-elegido").innerText = "Ninguno";
  document.getElementById("total-carrito").innerText = "$0";

  productoSeleccionado = "";
  total = 0;

  evento.target.reset();
}

// Cancela la compra y limpia el formulario
function cancelarCompra() {
  alert("Has cancelado la compra.");

  document.getElementById("producto-elegido").innerText = "Ninguno";
  document.getElementById("total-carrito").innerText = "$0";
  document.getElementById("total-compra").value = "0";
  document.getElementById("nombre-cliente").value = "";
  document.getElementById("direccion-cliente").value = "";
  document.getElementById("forma-pago").value = "";

  productoSeleccionado = "";
  total = 0;
}