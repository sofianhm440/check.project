const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", function () {
  navMenu.classList.toggle("active");

  const isOpen = navMenu.classList.contains("active");

  hamburger.setAttribute("aria-expanded", isOpen);

  hamburger.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

// Tutup menu setelah link diklik
const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navMenu.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

const year = new Date().getFullYear();
document.getElementById("year").textContent = year;
