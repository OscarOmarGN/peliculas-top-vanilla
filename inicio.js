import { navLink, main, contenedor, seccionContent, contenidoPeliculas, seccionSerie, peliculasTrending } from "./app.js";
import { activarBuscador } from "./buscador.js";
import { obtenerPeliculasEstrenos } from "./estrenos.js";
import { obtenerPeliculasLanzamientos } from "./lanzamientos.js";
import { mostrarDetalles } from "./peliculaDetalles.js";
import { seccionPeliculas } from "./peliculas.js";
import { obtenerPeliculasPopulares } from "./popular.js";
import { obtenerAlAire, obtenerEnVivo, obtenerMejoresSeries, obtenerSeriesPopulares } from "./series.js";



export function mostrarSeccion(){
  if(main.id === 'inicio'){
    activarBuscador();
    obtenerPeliculasPopulares();
    obtenerPeliculasEstrenos();
    obtenerPeliculasLanzamientos();
    mostrarDetalles();
  }
  navLink.forEach(e => {
    e.addEventListener('click', (e) => {
      switch (e.target.id) {
        case 'inicio':
          if(main.id === 'inicio'){
            return;
          }  
          main.id = `${e.target.id}`
          contenedor.remove();
          contenedor.innerHTML = '';
          seccionContent.appendChild(contenedor);
          activarBuscador();
          obtenerPeliculasPopulares();
          obtenerPeliculasEstrenos();
          obtenerPeliculasLanzamientos();
          break;
        case 'peliculas':
          if(main.id === 'peliculas'){
            return;
          } 
          main.id = `${e.target.id}`
          contenedor.remove();
          contenedor.innerHTML = '';
          contenidoPeliculas.innerHTML = '';
          peliculasTrending.innerHTML = '';
          seccionContent.appendChild(contenedor);
          seccionPeliculas();
          break;
        case 'series':
          if(main.id === 'series'){
            return;
          }
          main.id = `${e.target.id}`
          contenedor.remove();
          contenedor.innerHTML = '';  
          seccionSerie.innerHTML = '';        
          seccionContent.appendChild(contenedor)
          obtenerSeriesPopulares();
          obtenerAlAire();
          obtenerEnVivo();
          obtenerMejoresSeries();
          break;
      
        default:

          break;
      }
    
    })
  });
}