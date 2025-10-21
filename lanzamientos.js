import { apiKey, urlBase, contenedor, urlImagen } from './app.js';
import { iniciarSliderPeliculas  } from "./sliderPeliculas.js";

export async function obtenerPeliculasLanzamientos() {
  const urlLanzamientos = `${urlBase}/movie/upcoming?${apiKey}&language=es-ES&page=1`;

  try {
    const respuesta = await fetch(urlLanzamientos);
    const datos = await respuesta.json();
    const lanzamientos = datos.results;

    const article = document.createElement('article');
    article.classList.add('seccion');
    const h2 = document.createElement('h2');
    h2.textContent = 'Proximos Lanzamientos';
    h2.classList.add('titulo-seccion');
    article.appendChild(h2);
    const div = document.createElement('div');
    div.classList.add('peliculas-seccion-content');
    article.appendChild(div);
    const botonIzquierda = document.createElement('button');
    botonIzquierda.classList.add('boton-slider', 'boton-izquierda');
    botonIzquierda.textContent = '<';
    div.appendChild(botonIzquierda);
    const botonDerecha = document.createElement('button');
    botonDerecha.classList.add('boton-slider', 'boton-derecha');
    botonDerecha.textContent = '>';
    div.appendChild(botonDerecha);

    lanzamientos.forEach(element => {
      
      const divCard = document.createElement('div');
      divCard.classList.add('pelicula-card');
      divCard.id = `${element.id}`;
      div.appendChild(divCard);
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
    contenedor.appendChild(article);

    iniciarSliderPeliculas();

  } catch (error) {
    console.error(error);
    return [];
  }
}