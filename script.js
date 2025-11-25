
/* script.js - Líder MotoPeças */
const WHATSAPP_NUMBER = "5511988887777";
const DEFAULT_WA_MSG = "Olá! Gostaria de um orçamento na Líder MotoPeças.";

document.addEventListener("DOMContentLoaded", () => {
  const y = new Date().getFullYear();
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = y;

  const hamburger = document.getElementById('hamburger');
  const navMobile = document.getElementById('nav-mobile');
  if (hamburger && navMobile) {
    hamburger.addEventListener('click', () => {
      const isHidden = navMobile.getAttribute('aria-hidden') === 'true';
      navMobile.setAttribute('aria-hidden', String(!isHidden));
      navMobile.style.display = isHidden ? 'block' : 'none';
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        if(navMobile && navMobile.style.display === 'block'){
          navMobile.style.display = 'none';
        }
      }
    });
  });
});

function openWhatsApp(message){
  const text = encodeURIComponent(message || DEFAULT_WA_MSG);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  window.open(url, '_blank');
}
