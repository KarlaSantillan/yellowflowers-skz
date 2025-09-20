onload = () => {
  document.body.classList.remove("container");

  // Collage aparecer/desaparecer
  const collage = document.querySelector('.collage');
  let visible = false;
  setInterval(() => {
    visible = !visible;
    if (visible) {
      collage.classList.add('show');
    } else {
      collage.classList.remove('show');
    }
  }, 4000); // Cambia el tiempo si quieres más rápido/lento
};