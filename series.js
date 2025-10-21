import { apiKey, urlBase, urlImagen, contenedor, seccionSerie } from "./app.js";
import { mostrarDetallesSerie } from "./seriesDetalles.js";
import { iniciarSliderSeries  } from "./sliderSeries.js";

export async function obtenerSeriesPopulares(){
  const urlEnVivo = `${urlBase}/tv/popular?${apiKey}&language=es-MX&page=1`
  try {

    const respuesta = await fetch(urlEnVivo);
    const datos = await respuesta.json();
    const seriePopular = datos.results;
    seccionSerie.classList.add('seccion-serie');
    const h2 = document.createElement('h2');
    h2.textContent = 'Series Populares';
    h2.classList.add('titulo-seccion-serie');
    seccionSerie.appendChild(h2);
    const div = document.createElement('div');
    div.classList.add('series-seccion-content');
    seccionSerie.appendChild(div);
    const botonIzquierda = document.createElement('button');
    botonIzquierda.classList.add('boton-slider', 'boton-izquierda');
    botonIzquierda.textContent = '<';
    div.appendChild(botonIzquierda);
    const botonDerecha = document.createElement('button');
    botonDerecha.classList.add('boton-slider', 'boton-derecha');
    botonDerecha.textContent = '>';
    div.appendChild(botonDerecha);

    seriePopular.forEach(element => {
      
      const divCard = document.createElement('div');
      divCard.classList.add('serie-card');
      divCard.id = `${element.id}`;
      div.appendChild(divCard);
      const img = document.createElement('img');
      img.classList.add('poster-serie');
      img.src = `${urlImagen}${element.poster_path}`;
      img.alt = `poster ${element.name}`;
      divCard.appendChild(img);
      const divInfo = document.createElement('div');
      divInfo.classList.add('info-serie');
      divCard.appendChild(divInfo);
      const h3 = document.createElement('h3');
      h3.classList.add('titulo-serie');
      h3.textContent = element.name;
      divInfo.appendChild(h3);
      const anioP = document.createElement('p');
      anioP.classList.add('anio-serie');
      anioP.textContent = `${element.first_air_date}`;
      divInfo.appendChild(anioP);
      const ratingP = document.createElement('p');
      ratingP.classList.add('calificacion-serie');
      ratingP.textContent = `${element.vote_average} ⭐`;
      divInfo.appendChild(ratingP);
      
    });
    contenedor.appendChild(seccionSerie);
    mostrarDetallesSerie();
    iniciarSliderSeries();
    
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function obtenerAlAire() {
  const urlSeries = `${urlBase}/tv/airing_today?${apiKey}&language=es-MX&page=1`
  try{
    const respuesta =  await fetch(urlSeries);
    const datos = await respuesta.json();
    const series = datos.results;

    seccionSerie.classList.add('seccion-serie');
    const h2 = document.createElement('h2');
    h2.textContent = 'Al aire el día de hoy';
    h2.classList.add('titulo-seccion-serie');
    seccionSerie.appendChild(h2);
    const div = document.createElement('div');
    div.classList.add('series-seccion-content');
    seccionSerie.appendChild(div);
    const botonIzquierda = document.createElement('button');
    botonIzquierda.classList.add('boton-slider', 'boton-izquierda');
    botonIzquierda.textContent = '<';
    div.appendChild(botonIzquierda);
    const botonDerecha = document.createElement('button');
    botonDerecha.classList.add('boton-slider', 'boton-derecha');
    botonDerecha.textContent = '>';
    div.appendChild(botonDerecha);

    series.forEach(element => {
      
      const divCard = document.createElement('div');
      divCard.classList.add('serie-card');
      divCard.id = `${element.id}`;
      div.appendChild(divCard);
      const img = document.createElement('img');
      img.classList.add('poster-serie');
      img.src = `${urlImagen}${element.poster_path}`;
      img.alt = `poster ${element.name}`;
      divCard.appendChild(img);
      const divInfo = document.createElement('div');
      divInfo.classList.add('info-serie');
      divCard.appendChild(divInfo);
      const h3 = document.createElement('h3');
      h3.classList.add('titulo-serie');
      h3.textContent = element.name;
      divInfo.appendChild(h3);
      const anioP = document.createElement('p');
      anioP.classList.add('anio-serie');
      anioP.textContent = `${element.first_air_date}`;
      divInfo.appendChild(anioP);
      const ratingP = document.createElement('p');
      ratingP.classList.add('calificacion-serie');
      ratingP.textContent = `${element.vote_average} ⭐`;
      divInfo.appendChild(ratingP);
      
    });
    contenedor.appendChild(seccionSerie);
    mostrarDetallesSerie();
    iniciarSliderSeries();
  } catch (error){
    console.error(error);
    return [];
  }
}

export async function obtenerEnVivo(){
  const urlEnVivo = `${urlBase}/tv/on_the_air?${apiKey}&language=es-MX&page=1`
  try {

    const respuesta = await fetch(urlEnVivo);
    const datos = await respuesta.json();
    const enVivo = datos.results;
    seccionSerie.classList.add('seccion-serie');
    const h2 = document.createElement('h2');
    h2.textContent = 'Próximos 7 días';
    h2.classList.add('titulo-seccion-serie');
    seccionSerie.appendChild(h2);
    const div = document.createElement('div');
    div.classList.add('series-seccion-content');
    seccionSerie.appendChild(div);
    const botonIzquierda = document.createElement('button');
    botonIzquierda.classList.add('boton-slider', 'boton-izquierda');
    botonIzquierda.textContent = '<';
    div.appendChild(botonIzquierda);
    const botonDerecha = document.createElement('button');
    botonDerecha.classList.add('boton-slider', 'boton-derecha');
    botonDerecha.textContent = '>';
    div.appendChild(botonDerecha);

    enVivo.forEach(element => {
      
      const divCard = document.createElement('div');
      divCard.classList.add('serie-card');
      divCard.id = `${element.id}`;
      div.appendChild(divCard);
      const img = document.createElement('img');
      img.classList.add('poster-serie');
      img.src = `${urlImagen}${element.poster_path}`;
      img.alt = `poster ${element.name}`;
      divCard.appendChild(img);
      const divInfo = document.createElement('div');
      divInfo.classList.add('info-serie');
      divCard.appendChild(divInfo);
      const h3 = document.createElement('h3');
      h3.classList.add('titulo-serie');
      h3.textContent = element.name;
      divInfo.appendChild(h3);
      const anioP = document.createElement('p');
      anioP.classList.add('anio-serie');
      anioP.textContent = `${element.first_air_date}`;
      divInfo.appendChild(anioP);
      const ratingP = document.createElement('p');
      ratingP.classList.add('calificacion-serie');
      ratingP.textContent = `${element.vote_average} ⭐`;
      divInfo.appendChild(ratingP);
      
    });
    contenedor.appendChild(seccionSerie);
    mostrarDetallesSerie();
    iniciarSliderSeries();
    
  } catch (error) {
    console.error(error);
    return [];
  }
}




export async function obtenerMejoresSeries(){
  const urlEnVivo = `${urlBase}/tv/top_rated?${apiKey}&language=es-MX&page=1`
  try {
    const respuesta = await fetch(urlEnVivo);
    const datos = await respuesta.json();
    const mejorCalficadas = datos.results;
    seccionSerie.classList.add('seccion-serie');
    const h2 = document.createElement('h2');
    h2.textContent = 'Mejor calificadas';
    h2.classList.add('titulo-seccion-serie');
    seccionSerie.appendChild(h2);
    const div = document.createElement('div');
    div.classList.add('series-seccion-content');
    seccionSerie.appendChild(div);
    const botonIzquierda = document.createElement('button');
    botonIzquierda.classList.add('boton-slider', 'boton-izquierda');
    botonIzquierda.textContent = '<';
    div.appendChild(botonIzquierda);
    const botonDerecha = document.createElement('button');
    botonDerecha.classList.add('boton-slider', 'boton-derecha');
    botonDerecha.textContent = '>';
    div.appendChild(botonDerecha);

    mejorCalficadas.forEach(element => {
      
      const divCard = document.createElement('div');
      divCard.classList.add('serie-card');
      divCard.id = `${element.id}`;
      div.appendChild(divCard);
      const img = document.createElement('img');
      img.classList.add('poster-serie');
      img.src = `${urlImagen}${element.poster_path}`;
      img.alt = `poster ${element.name}`;
      divCard.appendChild(img);
      const divInfo = document.createElement('div');
      divInfo.classList.add('info-serie');
      divCard.appendChild(divInfo);
      const h3 = document.createElement('h3');
      h3.classList.add('titulo-serie');
      h3.textContent = element.name;
      divInfo.appendChild(h3);
      const anioP = document.createElement('p');
      anioP.classList.add('anio-serie');
      anioP.textContent = `${element.first_air_date}`;
      divInfo.appendChild(anioP);
      const ratingP = document.createElement('p');
      ratingP.classList.add('calificacion-serie');
      ratingP.textContent = `${element.vote_average} ⭐`;
      divInfo.appendChild(ratingP);
      
    });
    contenedor.appendChild(seccionSerie);
    mostrarDetallesSerie();
    iniciarSliderSeries();
    
  } catch (error) {
    console.error(error);
    return [];
  }
}
