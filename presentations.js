(() => {
 const media=document.getElementById('presentation-matriz-b');
 const button=media.querySelector('button');
 const labels={pt:'Reproduzir Matriz B MPAS-JEDI',en:'Play Matriz B MPAS-JEDI',es:'Reproducir Matriz B MPAS-JEDI'};
 function label(){button.setAttribute('aria-label',labels[document.documentElement.lang.slice(0,2)]||labels.pt)}
 label();document.addEventListener('gad-language-change',label);
 button.addEventListener('click',()=>{
  const frame=document.createElement('iframe');
  frame.src='https://www.youtube-nocookie.com/embed/UzCXazgydfw?autoplay=1';
  frame.title='Matriz B MPAS-JEDI';frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  frame.allowFullscreen=true;media.replaceChildren(frame);frame.focus();
 });
})();
