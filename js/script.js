// Pastikan script jalan setelah HTML selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
  // Inisialisasi Feather Icons
  feather.replace();

  // Logic Toggle Hamburger Menu
  const navbarNav = document.querySelector(".navbar-nav");
  const hamburger = document.querySelector("#hamburger-menu");

  hamburger.onclick = () => {
    navbarNav.classList.toggle("active");
  };

  // Klik di luar menu untuk menutup nav
  document.addEventListener("click", function (e) {
    if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
      navbarNav.classList.remove("active");
    }
  });

  // Logic Sticky Navbar on Scroll
  const navbar = document.querySelector("#navbar");
  
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Logic Scroll Reveal Animation
  const revealElements = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    revealElements.forEach((reveal) => {
      const elementTop = reveal.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  // Trigger sekali saat load
  revealOnScroll();
});
