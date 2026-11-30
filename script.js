// Menú en celulares
const botonMenu = document.querySelector('.barra__menu');
const navegacion = document.getElementById('navegacion');

botonMenu.addEventListener('click', () => {
    const abierto = navegacion.classList.toggle('abierta');
    botonMenu.setAttribute('aria-expanded', String(abierto));
    botonMenu.querySelector('.visualmente-oculto').textContent = abierto ? 'Cerrar menú' : 'Abrir menú';
});

// Al elegir una sección en el celular, se cierra el menú
navegacion.querySelectorAll('a').forEach((enlace) => {
    enlace.addEventListener('click', () => {
        navegacion.classList.remove('abierta');
        botonMenu.setAttribute('aria-expanded', 'false');
        botonMenu.querySelector('.visualmente-oculto').textContent = 'Abrir menú';
    });
});

// Marca en el menú la sección que se está viendo
const enlacesSeccion = navegacion.querySelectorAll('a[href^="#"]');
const secciones = [...enlacesSeccion]
    .map((enlace) => document.querySelector(enlace.getAttribute('href')))
    .filter(Boolean);
// La portada también se observa: cuando se ve, no se marca ninguna sección
const portada = document.getElementById('inicio');
if (portada) secciones.push(portada);

if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            enlacesSeccion.forEach((enlace) => {
                const activo = enlace.getAttribute('href') === `#${entrada.target.id}`;
                if (activo) enlace.setAttribute('aria-current', 'true');
                else enlace.removeAttribute('aria-current');
            });
        });
    }, { rootMargin: '-40% 0px -55% 0px' });

    secciones.forEach((seccion) => observador.observe(seccion));
}

// Año del pie
document.getElementById('anio').textContent = new Date().getFullYear();

// Modo claro / oscuro
const botonTema = document.querySelector('.tema');
const metaColor = document.querySelector('meta[name="theme-color"]');

function aplicarTema(tema) {
    document.documentElement.setAttribute('data-tema', tema);
    botonTema.setAttribute('aria-pressed', String(tema === 'oscuro'));
    if (metaColor) metaColor.setAttribute('content', tema === 'oscuro' ? '#13152B' : '#1E2140');
}

aplicarTema(document.documentElement.getAttribute('data-tema') || 'claro');

botonTema.addEventListener('click', () => {
    const nuevo = document.documentElement.getAttribute('data-tema') === 'oscuro' ? 'claro' : 'oscuro';
    aplicarTema(nuevo);
    try { localStorage.setItem('tema', nuevo); } catch (e) { /* sin almacenamiento: el cambio vale solo para esta visita */ }
});

// Copiar el correo
document.querySelectorAll('[data-copiar]').forEach((boton) => {
    const textoOriginal = boton.textContent;
    boton.addEventListener('click', async () => {
        const valor = boton.getAttribute('data-copiar');
        let copiado = false;
        try {
            await navigator.clipboard.writeText(valor);
            copiado = true;
        } catch (e) {
            const campo = document.createElement('textarea');
            campo.value = valor;
            campo.setAttribute('readonly', '');
            campo.style.position = 'absolute';
            campo.style.left = '-9999px';
            document.body.appendChild(campo);
            campo.select();
            try { copiado = document.execCommand('copy'); } catch (err) { copiado = false; }
            campo.remove();
        }
        boton.textContent = copiado ? 'Correo copiado' : 'No se pudo copiar';
        boton.setAttribute('data-estado', copiado ? 'ok' : 'error');
        setTimeout(() => {
            boton.textContent = textoOriginal;
            boton.removeAttribute('data-estado');
        }, 2200);
    });
});
