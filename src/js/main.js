import { showSlides, loadHeaderFooter } from "./util.mjs";

loadHeaderFooter().then(() => {
  showSlides();
  enableCardFlip();
});

function enableCardFlip() {
  document.querySelectorAll(".card-side").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) {
        return;
      }
      card.classList.toggle("is-flipped");
    });
  });
}
