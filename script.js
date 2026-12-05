const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const dialog = document.querySelector(".image-dialog");
const dialogVisual = document.querySelector(".dialog-visual");
const dialogTitle = document.querySelector(".dialog-title");
const dialogDescription = document.querySelector(".dialog-description");
const dialogClose = document.querySelector(".dialog-close");

document.querySelector("#current-year").textContent = new Date().getFullYear();

// GitHub Pages serves paths case-sensitively; the uploaded files use .JPG.
document.querySelectorAll(".gallery-visual img").forEach((image) => {
  const imagePath = image.getAttribute("src");
  if (imagePath && imagePath.toLowerCase().endsWith(".jpg")) {
    image.src = imagePath.replace(/\.jpg$/i, ".JPG");
  }
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  });
});

document.querySelectorAll(".gallery-card").forEach((card) => {
  card.addEventListener("click", () => {
    const visual = card.querySelector(".gallery-visual");

    dialogVisual.replaceChildren(visual.cloneNode(true));
    dialogTitle.textContent = card.dataset.title;
    dialogDescription.textContent = card.dataset.description;

    dialog.showModal();
    dialogClose.focus();
  });
});

dialogClose.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});
