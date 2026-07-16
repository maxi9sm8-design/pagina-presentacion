// buscar por id del boton de la barra de navegacion
const botonTema = document.getElementById('toggle-tema');
const iconoTema = document.getElementById('icono-tema');
const cuerpoPagina = document.body;

const actualizarIcono = () => {
    if (iconoTema) {
        if (cuerpoPagina.classList.contains('light-mode')) {
            iconoTema.textContent = "☀️"; 
        } else {
            iconoTema.textContent = "🌙"; 
        }
    }
}; 

// Cargar preferencia guardada
const temaGuardado = localStorage.getItem('temaPreferido');

if (temaGuardado === 'light') {
    cuerpoPagina.classList.remove('dark-mode');
    cuerpoPagina.classList.add('light-mode');
} else {
    cuerpoPagina.classList.remove('light-mode');
    cuerpoPagina.classList.add('dark-mode');
}

actualizarIcono();

// Escuchador de click (Solo se ejecuta si el boton existe en la pagina)
if (botonTema) {
    botonTema.addEventListener('click', () => {
        const esModoClaro = cuerpoPagina.classList.toggle('light-mode');
        cuerpoPagina.classList.toggle('dark-mode', !esModoClaro);
        localStorage.setItem('temaPreferido', esModoClaro ? 'light' : 'dark');
        actualizarIcono();
    });
}