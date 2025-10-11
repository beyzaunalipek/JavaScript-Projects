const images = document.querySelectorAll('.gallery-text img');

images.forEach(img=>{
  img.addEventListener('click',()=>{
    const overlay=document.createElement('div');
    overlay.style.position='fixed';
    overlay.style.top=0;
    overlay.style.left=0;
    overlay.style.width='100%';
    overlay.style.height='100%';
    overlay.style.background='rgba(0,0,0,0.8)';
    overlay.style.display='flex';
    overlay.style.alignItems='center';
    overlay.style.justifyContent='center';
    overlay.style.cursor='pointer';
    overlay.style.zIndex='9999';

    const enlarged=document.createElement('img');
    enlarged.src=img.src;
    enlarged.style.maxWidth='90%';
    enlarged.style.maxHeight='90%';
    enlarged.style.borderRadius='5px';

    overlay.appendChild(enlarged);

    overlay.addEventListener('click',()=>document.body.removeChild(overlay));
    document.body.appendChild(overlay);
  });
});
