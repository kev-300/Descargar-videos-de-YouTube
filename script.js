const downloadBtn = document.getElementById('downloadBtn');
const overlay = document.getElementById('overlay');
const formato1Btn = document.getElementById('formato1'); // musica
// mostrar el panel flotante
downloadBtn.addEventListener('click', () => {
  overlay.style.display = 'flex';
});

// ocultar el panel flotante
Download1Btn.addEventListener('click', () => {
  overlay.style.display = 'none';
});

formato1Btn.addEventListener('click', () => {
  console.log('Formato seleccionado: musica');
  console.log('URL a descargar:', urlInput.value);

  overlay.style.display = 'none'; 
});