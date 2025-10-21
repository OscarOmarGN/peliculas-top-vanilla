export function iniciarSliderSeries(selector = '.series-seccion-content') {
  document.querySelectorAll(selector).forEach((slider) => {
    const btnIzq = slider.querySelector('.boton-izquierda');
    const btnDer = slider.querySelector('.boton-derecha');
    const serieCards = slider.querySelectorAll('.serie-card');
    let current = 0;
    let interval;

    function getCardsPerView() {
      const sliderWidth = slider.offsetWidth;
      const cardWidth = serieCards[0].offsetWidth;
      return Math.floor(sliderWidth / cardWidth) || 1;
    }

    function getMaxIndex() {
      const cardsPerView = getCardsPerView();
      return Math.max(serieCards.length - cardsPerView, 0);
    }

    function mostrarCards(index) {
      const maxIndex = getMaxIndex();
      if (index > maxIndex) index = maxIndex;
      if (index < 0) index = 0;
      serieCards.forEach((card) => {
        card.style.transform = `translateX(-${index * serieCards[0].offsetWidth}px)`;
        card.style.transition = 'transform 0.5s';
      });
      current = index;
    }

    function siguiente() {
      const maxIndex = getMaxIndex();
      if (current < maxIndex) {
        mostrarCards(current + 1);
      } else {
        mostrarCards(0);
      }
    }

    function anterior() {
      const maxIndex = getMaxIndex();
      if (current > 0) {
        mostrarCards(current - 1);
      } else {
        mostrarCards(maxIndex);
      }
    }

    if (btnIzq) btnIzq.addEventListener('click', () => {
      anterior();
      iniciarSlider(3000); // Reinicia el intervalo a 3 segundos
    });
    if (btnDer) btnDer.addEventListener('click', () => {
      siguiente();
      iniciarSlider(3000); // Reinicia el intervalo a 3 segundos
    });

    // Reinicia el intervalo a 3 segundos al tocar cualquier tarjeta
    serieCards.forEach(card => {
      card.addEventListener('click', () => iniciarSlider(3000));
    });

    function iniciarSlider(tiempo = 3000) {
      clearInterval(interval);
      interval = setInterval(siguiente, tiempo);
    }

    slider.addEventListener('mouseenter', () => clearInterval(interval));
    slider.addEventListener('mouseleave', () => iniciarSlider());

    window.addEventListener('resize', () => mostrarCards(current));

    mostrarCards(current);
    iniciarSlider();
  });
}