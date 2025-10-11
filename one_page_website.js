const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lb-image');
const lbCaption = document.getElementById('lb-caption');
const lbClose = document.getElementById('lb-close');
const lbPrev = document.getElementById('lb-prev');
const lbNext = document.getElementById('lb-next');

const images = document.querySelectorAll('.gallery-images img');
let current = 0;

function showImage(index){
  current = index;
  const img = images[current];
  lbImage.src = img.dataset.large;
  lbCaption.textContent = img.nextElementSibling.textContent;
  lightbox.style.display = 'flex';
}

function closeLightbox(){
  lightbox.style.display = 'none';
}

function nextImage(){
  current = (current +1) % images.length;
  showImage(current);
}

function prevImage(){
  current = (current -1 + images.length) % images.length;
  showImage(current);
}

// Open lightbox
images.forEach((img, i) => {
  img.addEventListener('click', () => showImage(i));
});

// Buttons
lbClose.addEventListener('click', closeLightbox);
lbNext.addEventListener('click', (e)=>{ e.stopPropagation(); nextImage(); });
lbPrev.addEventListener('click', (e)=>{ e.stopPropagation(); prevImage(); });

// Click outside image closes
lightbox.addEventListener('click', (e)=>{
  if(e.target === lightbox) closeLightbox();
});

// Keyboard support
document.addEventListener('keydown', (e)=>{
  if(lightbox.style.display !== 'flex') return;
  if(e.key === 'Escape') closeLightbox();
  if(e.key === 'ArrowRight') nextImage();
  if(e.key === 'ArrowLeft') prevImage();
});
