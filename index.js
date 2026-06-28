const precio = 400000

const precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio

const cantidadSpan = document.querySelector(".cantidad")
const totalSpan = document.querySelector(".valor-total")

let cantidad = 0

function sumar(){

cantidad = cantidad + 1


cantidadSpan.innerHTML = cantidad

totalSpan.innerHTML = cantidad * precio

}

function restar(){

cantidad = cantidad - 1


cantidadSpan.innerHTML = cantidad

totalSpan.innerHTML = cantidad * precio

}