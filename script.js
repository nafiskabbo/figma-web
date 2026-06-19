const menuToggle = document.querySelector(".menu-toggle");
const primaryMenu = document.querySelector("#primary-menu");
const closeBreaking = document.querySelector(".close-breaking");
const breakingBar = document.querySelector(".breaking-bar");
const bookmarkButtons = document.querySelectorAll(".bookmark");
const newsletterForm = document.querySelector(".newsletter form");

menuToggle?.addEventListener("click", () => {
  const isOpen = primaryMenu.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

closeBreaking?.addEventListener("click", () => {
  breakingBar.hidden = true;
});

bookmarkButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isSaved = button.classList.toggle("is-saved");
    button.setAttribute("aria-label", isSaved ? "Remove saved event" : "Save event");
  });
});

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
});
