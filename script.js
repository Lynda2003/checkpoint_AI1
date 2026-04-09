// ATTENDRE QUE LE DOM SOIT ENTIÈREMENT CHARGÉ

document.addEventListener("DOMContentLoaded", function () {
  // 1. ANIMATION D'APPARITION AU SCROLL

  // Sélectionne toutes les cards et sections à animer
  const elementsToAnimate = document.querySelectorAll(
    ".about-card, .passion-item, .project-card"
  );

  // Ajoute la classe "hidden" à chaque élément au départ
  elementsToAnimate.forEach(function (el) {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  });

  // Utilise l'IntersectionObserver pour détecter quand les éléments sont visibles
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target); // arrête d'observer après l'animation
        }
      });
    },
    { threshold: 0.15 }
  ); // déclenche quand 15% de l'élément est visible

  elementsToAnimate.forEach(function (el) {
    observer.observe(el);
  });

  // 2. EFFET DE SAISIE SUR LE TITRE (TYPEWRITER)

  const subtitle = document.querySelector(".hero-subtitle");
  const originalText = subtitle.textContent;

  subtitle.textContent = "";

  let i = 0;
  function typeWriter() {
    if (i < originalText.length) {
      subtitle.textContent += originalText.charAt(i);
      i++;
      setTimeout(typeWriter, 60); // vitesse de saisie : 60ms par caractère
    }
  }

  // Lance l'effet après 500ms
  setTimeout(typeWriter, 500);

  // 3. NAVBAR : changer de style au scroll

  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.style.background = "rgba(15, 15, 15, 0.95)";
      navbar.style.backdropFilter = "blur(10px)";
      navbar.style.transition = "background 0.3s";
    } else {
      navbar.style.background = "transparent";
    }
  });

  // 4. BOUTON "Voir mes projets" — défilement fluide

  const btnProjets = document.querySelector(".btn-primary");

  btnProjets.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.getElementById("projects");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
