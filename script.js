// Typing animation for introduction text
new Typed("#typing", {
  strings: [
    "Bhavika Shivkumar",
    "a B.Tech IT Student",
    "a Software Development Learner",
    "a Teaching Enthusiast"
  ],
  typeSpeed: 70,
  backSpeed: 40,
  loop: true
});

// Dark / Light mode toggle
const toggleButton = document.getElementById("themeToggle");

toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  toggleButton.classList.toggle("active");
});
