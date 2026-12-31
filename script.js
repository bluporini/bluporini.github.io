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

// Botón para copiar el mail de contacto
const direccionMail = document.getElementById('direccion-mail');
const botonCopiar = document.getElementById('copiar-mail');
const avisoCopiado = document.getElementById('aviso-copiado');
const iconoCopiar = botonCopiar.querySelector('i');
let esperaCopiar = null;

botonCopiar.addEventListener('click', async function () {
    try {
        await navigator.clipboard.writeText(direccionMail.textContent);
        iconoCopiar.className = 'fa-solid fa-check';
        avisoCopiado.textContent = 'Mail copiado';
        clearTimeout(esperaCopiar);
        esperaCopiar = setTimeout(function () {
            iconoCopiar.className = 'fa-regular fa-copy';
            avisoCopiado.textContent = '';
        }, 2000);
    } catch (error) {
        // Si el navegador no deja copiar, el texto queda seleccionado para hacerlo a mano
        window.getSelection().selectAllChildren(direccionMail);
    }
});

// Secciones que aparecen al hacer scroll
const secciones = document.querySelectorAll('#proyectos, #habilidades, #contacto');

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