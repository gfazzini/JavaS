precio = 400000

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio

cantidadSpan = document.querySelector(".cantidad")
totalSpan = document.querySelector(".valor-total")

cantidad = 0

function sumar(){

cantidad = cantidad + 1


cantidadSpan.innerHTML = cantidad

totalSpan.innerHTML = cantidad * precio

}

function restar(){

cantidad = cantidad - 1


cantidadSpan.innerHTML = cantidad

valortotalSpan.innerHTML = cantidad * precio

}