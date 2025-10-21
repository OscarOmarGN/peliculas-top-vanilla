import { urlBase, apiKey, contenedor, contenidoPeliculas, urlImagen, peliculasTrending } from "./app.js"
import { filtroGenero, obtenerSiguientes } from "./generos.js";

export async function seccionPeliculas() {
  const urlGeneros = `${urlBase}/genre/movie/list?${apiKey}&include_adult=false&language=es-MX&page=1`;
  
  try {
    const seccionPeliculasContent = document.createElement('div')
    seccionPeliculasContent.classList.add('seccion-peliculas-content');
    contenedor.appendChild(seccionPeliculasContent);
    const generosContent = document.createElement('div');
    generosContent.classList.add('generos-content');
    const generosTit = document.createElement('h2');
    generosTit.classList.add('generos-titulo');
    generosTit.textContent = 'Generos';
    generosContent.appendChild(generosTit);
    seccionPeliculasContent.appendChild(generosContent);
    const ulGeneros = document.createElement('ul');
    ulGeneros.classList.add('ul-generos');
    generosContent.appendChild(ulGeneros);
    contenidoPeliculas.classList.add('contenido-peliculas');
    seccionPeliculasContent.appendChild(contenidoPeliculas);
    peliculasTrending.classList.add('peliculas-genero');
    contenidoPeliculas.appendChild(peliculasTrending);
    const generoTitulo = document.createElement('h2');
    generoTitulo.classList.add('genero-titulo');
    generoTitulo.textContent = 'Tendencias de la semana'
    peliculasTrending.appendChild(generoTitulo)

    async function trending(){
      const urlTrending = `${urlBase}/trending/movie/week?${apiKey}&language=es-MX&page=1`;
      
      try {
        const respuesta = await fetch(urlTrending);
        const datos = await respuesta.json();
        const trending = datos.results;
        trending.forEach(element => {
          contenidoPeliculas.appendChild(peliculasTrending);
          const divCard = document.createElement('div');
          divCard.classList.add('pelicula-card');
          divCard.id = `${element.id}`;
          peliculasTrending.appendChild(divCard);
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
          obtenerSiguientes(totalPages, urlTrending, paginaActual);
          paginaActual++;
        })
        
      } catch (error) {
        console.error(error);
        return [];
      }
    }
    const tradingLink = document.createElement('li')
    tradingLink.classList.add('genero-item', 'genero-selected');
    tradingLink.textContent = 'Trending';
    tradingLink.id = 'trending';
    ulGeneros.appendChild(tradingLink);
    tradingLink.addEventListener('click', (e) => {
      contenidoPeliculas.innerHTML = '';
      peliculasTrending.innerHTML = '';
      // if(e.target.id === 'trending'){
      // }
      const generoTitulo = document.createElement('h2');
      generoTitulo.classList.add('genero-titulo');
      generoTitulo.textContent = 'Tendencias de la semana'
      peliculasTrending.appendChild(generoTitulo)
      trending();
    })
    async function obtenerGeneros(){
      try{

        const respuesta = await fetch(urlGeneros);
        const datos = await respuesta.json(); 
        const generos = datos.genres;        
        generos.forEach(e => {
          const liGenero = document.createElement('li');
          liGenero.classList.add('genero-item');
          liGenero.textContent = `${e.name}`;
          liGenero.id = `${e.id}`;
          ulGeneros.appendChild(liGenero);          
          ulGeneros.addEventListener('click', (e) => {
            const elementoActivo = document.querySelector('.genero-selected');
            if(elementoActivo){
              elementoActivo.classList.remove('genero-selected');
            }
            e.target.classList.add('genero-selected');
          })
          liGenero.addEventListener('click', (e) => {
            contenidoPeliculas.innerHTML = '';
            const tituloGenero = document.createElement('h2');
            tituloGenero.classList.add('genero-titulo');
            tituloGenero.textContent = `${e.target.textContent}`;
            contenidoPeliculas.appendChild(tituloGenero);     
            filtroGenero(`${e.target.id}`);
          })
        });
      } catch (error){
        console.error(error);
        return [];
      }
      
    }
    obtenerGeneros();
    trending();
  } catch (error) {
    console.error(error);
    return [];
  }
}

