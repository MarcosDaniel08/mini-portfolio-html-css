const text = "Desenvolvedor Front-End";
let index = 0;

function typeEffect() {
  const typingElement = document.getElementById("typing");
  
  if (index < text.length) {
    typingElement.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}

typeEffect();
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const section = document.querySelector(link.getAttribute('href'));
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
document.getElementById("year").innerText =
  `© ${new Date().getFullYear()} Daniel Moura`;
