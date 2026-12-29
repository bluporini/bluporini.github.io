const botones = document.querySelectorAll('[role="tab"]');

// Activa la pestaña número i y muestra su panel
function activar(i) {
    botones.forEach(function (boton, j) {
        const activo = (j === i);
        boton.setAttribute('aria-selected', activo ? 'true' : 'false');
        document.getElementById(boton.getAttribute('aria-controls')).hidden = !activo;
    });
}

// Las pestañas cambian solo al pulsarlas
botones.forEach(function (boton, i) {
    boton.addEventListener('click', function () {
        activar(i);
    });
});

// Secciones que aparecen al hacer scroll
const secciones = document.querySelectorAll('#proyectos, #contacto');

const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            observador.unobserve(entrada.target);   // ya apareció: dejar de vigilarla
        }
    });
}, { threshold: 0.15 });

secciones.forEach(function (seccion) {
    seccion.classList.add('revelar');
    observador.observe(seccion);
});