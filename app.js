import { mostrarSeccion } from "./inicio.js";
import { menu } from "./menu.js";
export const apiKey = 'api_key=67ac7543706924dc65ce55f18ec46ef8';
export const urlBase = 'https://api.themoviedb.org/3';
export const urlImagen = 'https://image.tmdb.org/t/p/w500';
export const urlImagenBackdrop = 'https://image.tmdb.org/t/p/w1280';
export const contenedor = document.querySelector('.content');
export const input = document.querySelector('.input-buscar');
export const navLink = document.querySelectorAll('.nav-inicio-link');
export const main = document.querySelector('.main-content');
export const seccionContent = document.querySelector('.main-inicio');
export const contenidoPeliculas = document.createElement('div');
export const seccionSerie = document.createElement('article');
export const peliculasTrending = document.createElement('div');
export const paginacion = document.createElement('div');
// export const peliculasGenero = document.createElement('div');


mostrarSeccion();
menu();

window.addEventListener('beforeunload', function (e) {
    // La mayoría de los navegadores modernos ignora la cadena personalizada
    // y solo muestra un mensaje genérico para evitar engañar al usuario.
    const mensaje = "¿Estás seguro de que quieres salir de PelículasTop?";

    // Para compatibilidad con navegadores antiguos
    e.returnValue = mensaje;

    // Para navegadores modernos (que solo necesitan que 'returnValue' esté configurado
    // o que se devuelva una cadena, aunque la cadena no se muestre)
    return mensaje;
});

// document.body.classList.add('modal-abierto');
// document.body.classList.remove('modal-abierto');

// activarBuscador();

// obtenerPeliculasPopulares();

// obtenerPeliculasEstrenos();

// obtenerPeliculasLanzamientos();

// mostrarDetalles();
// iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg
// bNKwoYqkCXfIhhr5Jz8slrsw32r.jpg