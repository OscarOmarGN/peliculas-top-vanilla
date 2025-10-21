import { contenedor, urlBase, apiKey, urlImagen, urlImagenBackdrop, } from './app.js';

async function recomendadosPelcula (id, contenedorDetalles){
  try{

  const urlRecomendados = `${urlBase}/movie/${id}/recommendations?${apiKey}&language=es-MX`;
  const respuesta = await fetch(urlRecomendados);
  const datos = await respuesta.json();
  const recomendados = datos.results;
  const article = document.createElement('article');
    article.classList.add('seccion', 'seccion-recomendados');
    const h2 = document.createElement('h2');
    h2.textContent = 'Recomendaciones';
    h2.classList.add('titulo-seccion-recomendado');
    article.appendChild(h2);
    const div = document.createElement('div');
    div.classList.add('peliculas-seccion-recomendados');
    article.appendChild(div);

    recomendados.forEach(element => {
      const divCard = document.createElement('div');
      divCard.classList.add('pelicula-card-recomendados', 'pelicula-card');
      divCard.id = `${element.id}`;
      div.appendChild(divCard);
      const img = document.createElement('img');
      img.classList.add('poster-pelicula');
      img.src = `${urlImagenBackdrop}${element.poster_path}`;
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
    contenedor.addEventListener('click', e => {
      if(e.target.closest('.pelicula-card-recomendados')){
        contenedorDetalles.innerHTML = ''
        contenedorDetalles.remove();
      }
    })    
    contenedorDetalles.appendChild(article);
  } catch (error) {
    console.error('Error al obtener las películas populares:', error);
    return [];
  }
    
}

function handlerDetallesPeliculas(e){
    let card;
    e.target.closest('.pelicula-card') ?
    card = e.target.closest('.pelicula-card'): 
    null;
    if (card) {
      // Aquí tienes acceso a la tarjeta clickeada
      const id = card.id;

      async function detalles(){
        const urlDetalles = `${urlBase}/movie/${id}?${apiKey}&language=es-MX`;

        try {
          document.body.classList.add('modal-abierto');
          
          const respuesta = await fetch(urlDetalles);
          const datos = await respuesta.json();
          
          const detallesContent = document.createElement('div');

          detallesContent.classList.add('detalles-content');
          contenedor.appendChild(detallesContent)
          const iconoCerrar = document.createElement('img');
          iconoCerrar.src = './assets/iconmonstr-x-mark-lined.svg'
          iconoCerrar.alt = 'icono cerrar';
          iconoCerrar.classList.add('icono-cerrar');
          detallesContent.appendChild(iconoCerrar);
          const imgDetallesContent = document.createElement('div');
          imgDetallesContent.classList.add('img-detalles-content');
          imgDetallesContent.style.backgroundImage = `url(${urlImagenBackdrop}${datos.backdrop_path}&language=es-MX)`;
          detallesContent.appendChild(imgDetallesContent);
          // const h2 = document.createElement('h2');
          // h2.textContent = `${datos.title}`;
          // detallesContent.appendChild(h2);
          const descripcionContent = document.createElement('div');
          descripcionContent.classList.add('descripcion-content');
          detallesContent.appendChild(descripcionContent);
          const descPoster = document.createElement('div');
          descPoster.classList.add('contenedor-poster');
          descripcionContent.appendChild(descPoster);
          const imgPoster = document.createElement('img');
          imgPoster.src = `${urlImagen}${datos.poster_path}`
          imgPoster.alt = `poster ${datos.title}`;
          imgPoster.classList.add('descripcion-poster')
          descPoster.appendChild(imgPoster);
          const descDerecha = document.createElement('div');
          descDerecha.classList.add('descripcion-derecha');
          descripcionContent.appendChild(descDerecha);
          const tituloDesc = document.createElement('h2');
          tituloDesc.textContent = `${datos.title}`;
          descDerecha.appendChild(tituloDesc);
          const titOriginal = document.createElement('p');
          titOriginal.classList.add('tipo-descripcion');
          titOriginal.innerHTML = `Titulo original: <small>${datos.original_title}</small>`;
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
          lanzamiento.innerHTML = `Lanzamiento: <small>${datos.release_date}</small>`;
          descDerecha.appendChild(lanzamiento);
          const duracion = document.createElement('p');
          duracion.classList.add('duracion-descripcion');
          duracion.innerHTML = `Duracion: <small>${datos.runtime} minutos</small>`;
          descDerecha.appendChild(duracion);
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
          detallesContent.appendChild(videoContent);
          const tituloRecomendados = document.createElement('h2');
          tituloRecomendados.textContent = 'Trailers';
          tituloRecomendados.classList.add('titulo-recomendados');
          videoContent.appendChild(tituloRecomendados);
          const videoContenIzq = document.createElement('div');
          videoContenIzq.classList.add('video-content-izq');
          videoContent.appendChild(videoContenIzq);
          const videoContenDer = document.createElement('div');
          videoContenDer.classList.add('video-content-der');
          videoContent.appendChild(videoContenDer)
          
          async function obtenerVideos(){
            const urlVideo = `${urlBase}/movie/${datos.id}/videos?${apiKey}&language=es-MX`;
            const urlVideoEn = `${urlBase}/movie/${datos.id}/videos?${apiKey}&language=en-US`;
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
                    const clickTitulo = document.getElementById(`${e.target.id}`)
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
            const seccionComentarios = document.createElement('div');

          async function obtenerComentarios(){
            const urlComentarios = `${urlBase}/movie/${datos.id}/reviews?${apiKey}&language=es-MX&page=1`;
            try{
              const resultadosC = await fetch(urlComentarios);
              const datosC = await resultadosC.json();
              const comentarios = datosC.results;
              if(comentarios.length != 0){
                const comentariosContent = document.createElement('div');
                comentariosContent.classList.add('comentarios-content');
                comentariosContent.id = `${datos.id}`
                
                seccionComentarios.appendChild(comentariosContent);
                comentarios.forEach(e => {
                  const comentario = document.createElement('div');
                  comentario.classList.add('comentario');
                  comentariosContent.appendChild(comentario);
                  const urlComentario = document.createElement('a');
                  urlComentario.classList.add('url-comentario');
                  urlComentario.href = e.url;
                  urlComentario.target = '_blank';
                  urlComentario.textContent = 'Visitar comentario';
                  comentario.appendChild(urlComentario);
                  const username = document.createElement('p');
                  username.classList.add('username-comentario');
                  username.textContent = `Usuario: ${e.author_details.username}`;
                  comentario.appendChild(username);
                  const calificacion = document.createElement('p');
                  calificacion.classList.add('calificacion-comentario');
                  calificacion.textContent = `Calificación: ${e.author_details.rating} / 10`;
                  comentario.appendChild(calificacion);
                  
                  const creacion = document.createElement('p');
                  creacion.classList.add('creacion-comentario');
                  creacion.textContent = `Creado: ${e.created_at}`;
                  comentario.appendChild(creacion);
                  if(e.updated_at){
                    const actualizado = document.createElement('p');
                    actualizado.classList.add('actualizado-comentario');
                    actualizado.textContent = `Actualizado: ${e.updated_at}`;
                    comentario.appendChild(actualizado);
                  }  
                  const contenido = document.createElement('p');
                  contenido.classList.add('contenido-comentario');
                  contenido.textContent = e.content;
                  comentario.appendChild(contenido);

                })
              }
            } catch (error) {
              console.error(error);
              return [];
            }
          }
            seccionComentarios.classList.add('seccion-comentarios');
            detallesContent.appendChild(seccionComentarios);
            const titComentarios = document.createElement('h2');
            titComentarios.textContent = 'Reseñas +';
            titComentarios.classList.add('titulo-seccion-comentarios');
            seccionComentarios.appendChild(titComentarios);
            const tituloResenia = document.querySelector('.titulo-seccion-comentarios');
            titComentarios.addEventListener('click', () => {
              tituloResenia.textContent = 'Reseñas +';
              if(seccionComentarios.lastElementChild.classList.contains('comentarios-content')){
                const hijos = document.querySelectorAll('.comentarios-content');
                hijos.forEach(element => {
                  element.remove();
                });
                
                return;
              }
              tituloResenia.textContent = 'Reseñas -';
              obtenerComentarios();
            })

          

          obtenerVideos();;
          
          if(datos.homepage){
            const pagina = document.createElement('p');
            pagina.classList.add('sitio-descripcion');
            pagina.innerHTML = `Sitio web: <small><a href=${datos.homepage} target="_blank">${datos.homepage}</a></small>`;
            descDerecha.appendChild(pagina);
          }

          detallesContent.addEventListener('transitionend', () => {
            // Solo elimina si está oculto (es decir, si fue cerrado por el usuario)
            if (detallesContent.classList.contains('oculto')) {
              detallesContent.remove();
              document.body.classList.remove('modal-abierto');
            }
          });

          detallesContent.addEventListener('click', (e) => {
            if(e.target.classList.contains('icono-cerrar')){
              detallesContent.classList.add('oculto');
            }            
          });
          recomendadosPelcula(datos.id, detallesContent);

        } catch (error) {
          console.error(error);
          return [];
        }
      }  
      detalles();
    }
}

export function mostrarDetalles() {
    contenedor.removeEventListener('click', handlerDetallesPeliculas);
    contenedor.addEventListener('click', handlerDetallesPeliculas);
}