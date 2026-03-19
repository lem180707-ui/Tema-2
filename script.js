document.getElementById("btn-action").addEventListener("click", function() 
{
    const mensaje = document.getElementById('mensaje');

    mensaje.innerHTML = "¡Código esta funcionando ... !";
    mensaje.style.color = "green";

    console.log("Evento de click al boton");

});


document.getElementById("btn-cancelar").addEventListener("click", function()
{
    alert("Accion Cancelada!");
});

document.getElementById("btn-produccion").addEventListener("click", function()
{
    alert("Codigo en Produccion!");
});