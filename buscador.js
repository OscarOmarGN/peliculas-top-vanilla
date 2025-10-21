import { input, urlBase, urlImagen, apiKey, contenedor } from "./app.js";

// Elimina el div de resultados si existe
function limpiarResultados() {
  const viejo = contenedor.querySelector('.resultados-busqueda');
  if (viejo) contenedor.removeChild(viejo);
}

// Función debounce para evitar muchas peticiones seguidas
function debounce(fn, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

export function activarBuscador() {
  input.addEventListener('input', debounce(async (e) => {
    const clave = e.target.value.trim().toLowerCase();
    limpiarResultados();

    if (clave.length === 0) return; // No buscar si está vacío

    // Crea el div de resultados y lo agrega como primer hijo
    const resultadosDiv = document.createElement('div');
    resultadosDiv.classList.add('resultados-busqueda');
    contenedor.insertBefore(resultadosDiv, contenedor.firstChild);

    const urlBuscar = `${urlBase}/search/movie?query=${encodeURIComponent(clave)}&${apiKey}&language=es-MX&page=1&include_adult=false`;
    try {
      const response = await fetch(urlBuscar);
      const data = await response.json();
      const filtroData = data.results;
      const filtrados = data.results.filter(pelicula =>
        pelicula.title.toLowerCase().includes(clave)
      );

      if (filtrados.length === 0) {
        const p = document.createElement('p');
        p.textContent = "No hay resultados.";
        resultadosDiv.appendChild(p);
        return;
      }

      filtrados.forEach(element => {
        const divCard = document.createElement('div');
        divCard.classList.add('busqueda-card', 'pelicula-card');
        divCard.id = `${element.id}`;
        const img = document.createElement('img');
        img.classList.add('poster-resultado');
        img.src = `${urlImagen}${element.poster_path}`;
        img.alt = `poster ${element.title}`;
        divCard.appendChild(img);
        const divInfo = document.createElement('div');
        divInfo.classList.add('info-pelicula');
        divCard.appendChild(divInfo);
        const h3 = document.createElement('h3');
        h3.classList.add('titulo-pelicula');
        h3.textContent = element.title;
        divInfo.appendChild(h3);
        const anioP = document.createElement('p');
        anioP.classList.add('anio-pelicula');
        anioP.textContent = `${element.release_date}`;
        divInfo.appendChild(anioP);
        const ratingP = document.createElement('p');
        ratingP.classList.add('calificacion-pelicula');
        ratingP.textContent = `${element.vote_average} ⭐`;
        divInfo.appendChild(ratingP);

        resultadosDiv.appendChild(divCard);
      });
    } catch (error) {
      const p = document.createElement('p');
      p.textContent = "Error en la búsqueda.";
      resultadosDiv.appendChild(p);
      console.error('Error en la búsqueda:', error);
    }
  }, 400));
}