const modal     = document.getElementById("modal")
const imagenG   = document.getElementById("imagen-grande")
const cerrar    = document.getElementById("cerrar")

function abrirModalImagen(event){
    modal.style.display = "block";
    imagenG.src = event.target.src;
}

function cerrarModal(){
    modal.style.display = "none";
}

function cerrarModalAlFondo(event) {
    if(event.target === modal){
        modal.style.display = "none";
    }
}

document.querySelectorAll(".imagen-pequena").forEach(img => {
    img.addEventListener("click", abrirModalImagen);
});
cerrar.addEventListener("click", cerrarModal);
window.addEventListener("click", cerrarModalAlFondo);