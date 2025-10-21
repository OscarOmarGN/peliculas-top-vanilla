import { apiKey, urlBase, contenidoPeliculas, urlImagen, paginacion} from "./app.js";

export async function obtenerSiguientes(totalPages, urlFiltroGenero, paginaActual){
  
  const peliculasGenero = document.querySelector('.peliculas-genero');


  async function nextPage(){
    const respuesta = await fetch(`${urlFiltroGenero}&page=${paginaActual + 1}`);
    const datos = await respuesta.json();
    const filtroResultado = datos.results;
    filtroResultado.forEach(element => {
      
      const divCard = document.createElement('div');
      divCard.classList.add('pelicula-card');
      divCard.id = `${element.id}`;
      peliculasGenero.appendChild(divCard);
      const img = document.createElement('img');
      img.classList.add('poster-pelicula');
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
    });
  }

  nextPage();
}

export async function filtroGenero(id) {
  const urlFiltroGenero = `${urlBase}/discover/movie?${apiKey}&with_genres=${id}&include_adult=false&language=es-MX&sort_by=popularity.desc`;
  const peliculasGenero = document.createElement('div');
  peliculasGenero.classList.add('peliculas-genero');
  contenidoPeliculas.appendChild(peliculasGenero);
  try {
    const respuesta = await fetch(urlFiltroGenero);
    const datos = await respuesta.json();
    const filtroResultado = datos.results;    
    paginacion.classList.add('paginacion-content');
    contenidoPeliculas.appendChild(paginacion);
    
    filtroResultado.forEach(element => {
      
      const divCard = document.createElement('div');
      divCard.classList.add('pelicula-card');
      divCard.id = `${element.id}`;
      peliculasGenero.appendChild(divCard);
      const img = document.createElement('img');
      img.classList.add('poster-pelicula');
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
    });

    const totalPages = datos.total_pages;
    const cargarmas = document.createElement('button');
    cargarmas.classList.add('cargar-mas');
    cargarmas.textContent = 'Cargar más';
    contenidoPeliculas.appendChild(cargarmas);
    let paginaActual = 1;
    cargarmas.addEventListener('click', () => {
      obtenerSiguientes(totalPages, urlFiltroGenero, paginaActual);
      paginaActual++;
    })

  } catch (error) {
    console.error(error);
    return [];
  }
}