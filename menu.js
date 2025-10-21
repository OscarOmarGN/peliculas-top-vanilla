const menuIcon = document.querySelector('.menu-hamburguesa');
const menuContent = document.querySelector('.categorias-inicio');
const navLink = document.querySelectorAll('.nav-inicio-link');

export function menu(){
  menuIcon.addEventListener('click', (e) => {
    if(menuContent.classList.contains('mostrar-menu')){
      menuContent.classList.toggle('mostrar-menu');
      menuIcon.style.backgroundImage = 'url(assets/iconmonstr-menu-right-lined.svg)';
    } else {
      menuContent.classList.toggle('mostrar-menu');
      menuIcon.style.backgroundImage = 'url(assets/iconmonstr-x-mark-lined.svg)';
    } 
  })
  navLink.forEach(e => {
    e.addEventListener('click', () => {
      menuContent.classList.remove('mostrar-menu');
      menuIcon.style.backgroundImage = 'url(assets/iconmonstr-menu-right-lined.svg)';
    })
  })
}
