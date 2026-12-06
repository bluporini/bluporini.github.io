const botones = document.querySelectorAll('[role="tab"]');
const perfil = document.getElementById('perfil');
let actual = 0;          // índice de la pestaña activa (0, 1 o 2)
let temporizador = null;

// Activa la pestaña número i y muestra su panel
function activar(i) {
    botones.forEach(function (boton, j) {
        const activo = (j === i);
        boton.setAttribute('aria-selected', activo ? 'true' : 'false');
        document.getElementById(boton.getAttribute('aria-controls')).hidden = !activo;
    });
    actual = i;
}

// Pasa a la siguiente pestaña (después de la última vuelve a la primera)
function siguiente() {
    activar((actual + 1) % botones.length);
}

function iniciar() {
    temporizador = setInterval(siguiente, 10000);   // 10000 ms = 10 segundos
}

function detener() {
    clearInterval(temporizador);
    temporizador = null;
}

// Clic: activa esa pestaña y apaga la rotación para siempre
botones.forEach(function (boton, i) {
    boton.addEventListener('click', function () {
        activar(i);
        detener();
        perfil.dataset.detenido = 'si';
    });
});

// Pausa mientras el mouse está encima; retoma al salir (si nadie hizo clic)
perfil.addEventListener('mouseenter', detener);
perfil.addEventListener('mouseleave', function () {
    if (!perfil.dataset.detenido) iniciar();
});

// Solo arranca si la persona no pidió reducir el movimiento
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    iniciar();
}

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