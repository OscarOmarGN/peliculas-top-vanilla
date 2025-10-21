import { contenedor, urlBase, apiKey, urlImagen } from './app.js';

async function recomendadosSerie (id, contenedorDetalles){
  try{
    const urlRecomendados = `${urlBase}/tv/${id}/recommendations?${apiKey}&language=es-MX`;
    const respuesta = await fetch(urlRecomendados);
    const datos = await respuesta.json();
    const recomendadosSeries = datos.results;
    const article = document.createElement('article');
    article.classList.add('seccion', 'seccion-recomendados-serie');
    const h2 = document.createElement('h2');
    h2.textContent = 'Recomendaciones';
    h2.classList.add('titulo-seccion-recomendado');
    article.appendChild(h2);
    const div = document.createElement('div');
    div.classList.add('series-seccion-recomendados');
    article.appendChild(div);

    recomendadosSeries.forEach(element => {
      const divCard = document.createElement('div');
      divCard.classList.add('serie-card', 'serie-card-recomendados');
      divCard.id = `${element.id}`;
      div.appendChild(divCard);
      const img = document.createElement('img');
      img.classList.add('poster-pelicula');
      img.src = `${urlImagen}${element.poster_path}`;
      img.alt = `poster ${element.name}`;
      divCard.appendChild(img);
      const divInfo = document.createElement('div');
      divInfo.classList.add('info-pelicula');
      divCard.appendChild(divInfo);
      const h3 = document.createElement('h3');
      h3.classList.add('titulo-pelicula');
      h3.textContent = element.name;
      divInfo.appendChild(h3);
      const anioP = document.createElement('p');
      anioP.classList.add('anio-pelicula');
      anioP.textContent = `${element.first_air_date}`;
      divInfo.appendChild(anioP);
      const ratingP = document.createElement('p');
      ratingP.classList.add('calificacion-pelicula');
      ratingP.textContent = `${element.vote_average} ⭐`;
      divInfo.appendChild(ratingP);
    });
    contenedor.addEventListener('click', e => {
      if(e.target.closest('.serie-card-recomendados')){
        contenedorDetalles.innerHTML = ''
        contenedorDetalles.remove();
      }
    })    
    contenedorDetalles.appendChild(article);   

  } catch (error) {
    console.error(error);
    return [];
  }
    
}


function handlerDetallesSerie(e) {
  let serieCard;
    e.target.closest('.serie-card') ?
    serieCard = e.target.closest('.serie-card'): 
    null;
  if (serieCard) {
      // Aquí tienes acceso a la tarjeta clickeada
      const id = serieCard.id;

      async function serieDetalles(){
        const urlSerieDetalles = `${urlBase}/tv/${id}?${apiKey}&language=es-MX`;

        try {
          const respuesta = await fetch(urlSerieDetalles);
          const datos = await respuesta.json();
          const detalleSeriesContent = document.createElement('div');
          detalleSeriesContent.classList.add('detalles-series-content');
          contenedor.appendChild(detalleSeriesContent)
          const iconoCerrar = document.createElement('img');
          iconoCerrar.src = './assets/iconmonstr-x-mark-lined.svg'
          iconoCerrar.alt = 'icono cerrar';
          iconoCerrar.classList.add('icono-cerrar');
          detalleSeriesContent.appendChild(iconoCerrar);
          const imgDetallesContent = document.createElement('div');
          imgDetallesContent.classList.add('img-detalles-content');
          imgDetallesContent.style.backgroundImage = `url(${urlImagen}/${datos.backdrop_path})`;
          detalleSeriesContent.appendChild(imgDetallesContent);
          // const h2 = document.createElement('h2');
          // h2.textContent = `${datos.name}`;
          // detalleSeriesContent.appendChild(h2);
          const descripcionContent = document.createElement('div');
          descripcionContent.classList.add('descripcion-content');
          detalleSeriesContent.appendChild(descripcionContent);
          const descPoster = document.createElement('div');
          descPoster.classList.add('contenedor-poster');
          descripcionContent.appendChild(descPoster);
          const imgPoster = document.createElement('img');
          imgPoster.src = `${urlImagen}${datos.poster_path}language=es-MX`
          imgPoster.alt = `poster ${datos.title}`;
          imgPoster.classList.add('descripcion-poster')
          descPoster.appendChild(imgPoster);
          const descDerecha = document.createElement('div');
          descDerecha.classList.add('descripcion-derecha');
          descripcionContent.appendChild(descDerecha);
          const tituloDesc = document.createElement('h2');
          tituloDesc.textContent = `${datos.name}`;
          descDerecha.appendChild(tituloDesc);
          const titOriginal = document.createElement('p');
          titOriginal.classList.add('tipo-descripcion');
          titOriginal.innerHTML = `Titulo original: <small>${datos.original_name}</small>`;
          descDerecha.appendChild(titOriginal);
          /** Obtener Generos **/
          const genres = datos.genres;
          const generos = [];
          for (const genero in genres) {
            generos.push(genres[genero].name);
          }
          const printGeneros = generos.join(', ');
          /** Fin Obtener Generos **/
          const genero = document.createElement('p');
          genero.classList.add('genero-descripcion');
          genero.innerHTML = `Genero: <small>${printGeneros}</small>`;
          descDerecha.appendChild(genero);
          const idiomaOrig = document.createElement('p');
          idiomaOrig.classList.add('idioma-descripcion');
          idiomaOrig.innerHTML = `Idioma original: <small>${datos.original_language}</small>`;
          descDerecha.appendChild(idiomaOrig);
          const adulto = document.createElement('p');
          adulto.classList.add('es-adulto');
          if(datos.adult === false){
            adulto.innerHTML = 'La clasificación según \"TMDB\" indica no es +18';
          } else {
            adulto.innerHTML = 'La clasificación de la película indica que si es +18';
          }
          descDerecha.appendChild(adulto);        
          const lanzamiento = document.createElement('p');
          lanzamiento.classList.add('lanzamiento-descripcion');
          lanzamiento.innerHTML = `Lanzamiento: <small>${datos.first_air_date}</small>`;
          descDerecha.appendChild(lanzamiento);
          const ultimoEpisodio = document.createElement('p');
          ultimoEpisodio.classList.add('ultimo-episodio');
          ultimoEpisodio.innerHTML = `Último episodio: <small>${datos.last_episode_to_air.name}</small> \/ <small>${datos.last_episode_to_air.air_date}</small>`;
          descDerecha.appendChild(ultimoEpisodio);
          if(datos.next_episode_to_air){
            const siguienteEpisodio = document.createElement('p');
            siguienteEpisodio.classList.add('siguiente-episodio');
            siguienteEpisodio.innerHTML = `Siguiente episodio: <small>${datos.next_episode_to_air.name}</small> \/ <small>${datos.next_episode_to_air.air_date}</small>`
            descDerecha.appendChild(siguienteEpisodio);
          } else {
            null;
          }
          const calificacion = document.createElement('p');
          calificacion.classList.add('calificacion-descripcion');
          calificacion.innerHTML = `Calificación: <small>${datos.vote_average} / 10</small>`;
          descDerecha.appendChild(calificacion);
          const descripcion = document.createElement('p');
          const desc = datos.overview;
          descripcion.classList.add('descripcion');
          desc === '' ? 
          descripcion.innerHTML = `Descripción: <small>Sin información de la descipción</small>`:
          descripcion.innerHTML = `Descripción: <small>${datos.overview}</small>` ;
          descDerecha.appendChild(descripcion);

          const videoContent = document.createElement('div');
          videoContent.classList.add('video-content');
          detalleSeriesContent.appendChild(videoContent);
          const videoContenIzq = document.createElement('div');
          videoContenIzq.classList.add('video-content-izq');
          videoContent.appendChild(videoContenIzq);
          const videoContenDer = document.createElement('div');
          videoContenDer.classList.add('video-content-der');
          videoContent.appendChild(videoContenDer)
          async function obtenerVideos(){
            const urlVideo = `${urlBase}/tv/${datos.id}/videos?${apiKey}&language=es-MX`;
            const urlVideoEn = `${urlBase}/tv/${datos.id}/videos?${apiKey}&language=en-US`;
            try{
              const videos =  await fetch(urlVideo);
              const videoResultado = await videos.json();
              const video = videoResultado.results;
              const videosEn =  await fetch(urlVideoEn);
              const videoResultadoEn = await videosEn.json();
              const videoEn = videoResultadoEn.results;
              if(video.length != 0){
                for (const index in video) {
                  const trailerContent = document.createElement('div');
                  trailerContent.classList.add('trailer-content');
                  videoContenIzq.appendChild(trailerContent);
                  const tituloTrailer = document.createElement('h2');
                  tituloTrailer.id = `${video[index].id}`;
                  tituloTrailer.classList.add('titulo-video');
                  tituloTrailer.textContent = `-- ${video[index].name}`;
                  trailerContent.appendChild(tituloTrailer);
                  const trailer = document.createElement('iframe');
                  trailer.classList.add(`a${video[index].id}`);
                  trailer.classList.add('trailer');
                  trailer.setAttribute('id2', `${video[index].id}`);
                  trailer.src = `https://www.youtube.com/embed/${video[index].key}`;
                  trailer.frameborder = '0';
                  trailer.allow = `accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;`
                  trailer.allowFullscreen = 'true';
                  trailerContent.appendChild(trailer)
                  // videoContenDer.appendChild(trailer);
                  tituloTrailer.addEventListener('click', (e) => {
                    const clickVideo = document.querySelector(`.a${e.target.id}`);
                    if(videoContenDer.children.length == 0){
                      clickVideo.classList.add('mostrar');
                      videoContenDer.appendChild(trailer);
                    } else if (e.target.id != videoContenDer.children[0].getAttribute('id2')){
                      videoContenDer.children[0].classList.remove('mostrar')
                      trailerContent.appendChild(videoContenDer.children[0]);
                      clickVideo.classList.add('mostrar');
                      videoContenDer.appendChild(trailer);
                    } else if (e.target.id == videoContenDer.children[0].getAttribute('id2')){
                      videoContenDer.children[0].classList.remove('mostrar')
                      trailerContent.appendChild(videoContenDer.children[0]);
                    }
                  })
                }
              } else if(videoEn.length != 0) {
                for (const index in videoEn) {
                  const trailerContent = document.createElement('div');
                  trailerContent.classList.add('trailer-content');
                  videoContenIzq.appendChild(trailerContent);
                  const tituloTrailer = document.createElement('h2');
                  tituloTrailer.id = `${videoEn[index].id}`;
                  tituloTrailer.classList.add('titulo-video');
                  tituloTrailer.textContent = `-- ${videoEn[index].name}`;
                  trailerContent.appendChild(tituloTrailer);
                  const trailer = document.createElement('iframe');
                  trailer.classList.add(`a${videoEn[index].id}`);
                  trailer.classList.add('trailer');
                  trailer.setAttribute('id2', `${videoEn[index].id}`);
                  trailer.src = `https://www.youtube.com/embed/${videoEn[index].key}`;
                  trailer.frameborder = '0';
                  trailer.allow = `accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;`
                  trailer.allowFullscreen = 'true';
                  trailerContent.appendChild(trailer)
                  // videoContenDer.appendChild(trailer);
                  tituloTrailer.addEventListener('click', (e) => {
                    const clickVideo = document.querySelector(`.a${e.target.id}`);
                    if(videoContenDer.children.length == 0){
                      clickVideo.classList.add('mostrar');
                      videoContenDer.appendChild(trailer);
                    } else if (e.target.id != videoContenDer.children[0].getAttribute('id2')){
                      videoContenDer.children[0].classList.remove('mostrar')
                      trailerContent.appendChild(videoContenDer.children[0]);
                      clickVideo.classList.add('mostrar');
                      videoContenDer.appendChild(trailer);
                    } else if (e.target.id == videoContenDer.children[0].getAttribute('id2')){
                      videoContenDer.children[0].classList.remove('mostrar')
                      trailerContent.appendChild(videoContenDer.children[0]);
                    }
                  })
                }              
              } else {
                const trailerVacio = document.createElement('p');
                trailerVacio.textContent = 'Sin información de trailer';
                videoContent.appendChild(trailerVacio);
              }
            } catch (error) {
              console.error(error);
              return [];
            }
          }

          obtenerVideos();
          
          if(datos.homepage){
            const pagina = document.createElement('p');
            pagina.classList.add('sitio-descripcion');
            pagina.innerHTML = `Sitio web: <small><a href=${datos.homepage} target="_blank">${datos.homepage}</a></small>`;
            descDerecha.appendChild(pagina);
          }

          detalleSeriesContent.addEventListener('click', (e) => {
            if(e.target.classList.contains('icono-cerrar')){
              detalleSeriesContent.classList.add('oculto');
            }
            detalleSeriesContent.addEventListener('transitionend', () => {
              detalleSeriesContent.remove();
            });
          });
          recomendadosSerie(id, detalleSeriesContent);
        } catch (error) {
          console.error(error);
          return [];
        }
      } 
      serieDetalles();
    }
}

export function mostrarDetallesSerie() {
  contenedor.removeEventListener('click', handlerDetallesSerie);
  contenedor.addEventListener('click', handlerDetallesSerie);
}


