const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

new Typed(".loop", {
  strings: ["Frontend Developer", "YouTuber", "Graphic Designer"],
  typeSpeed: 100,
  backSpeed: 60,
  loop: true,
});

const form = document.getElementById("contact-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Message sent successfully (Demo).");
  form.reset();
});
