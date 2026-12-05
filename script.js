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

// Each folder contains a set of comparative images from one dental case.
const galleryGrid = document.querySelector(".gallery-grid");
const galleryCards = [...galleryGrid.querySelectorAll(".gallery-card")];
const caseGroups = [
  {
    folder: "r",
    title: "Caso Retenedor · Comparativa del modelo",
    description: "Las siete imágenes corresponden a la misma dentadura y muestran eliminación virtual de retenedor lingual.",
  },
  {
    folder: "b",
    title: "Caso B · Rem",
    description: "Las siete imágenes corresponden a la misma dentadura y muestran eliminación virtual de brackets.",
  },
];

const caseSections = caseGroups.map((caseGroup) => {
  const section = document.createElement("section");
  section.className = "gallery-case";
  section.setAttribute("aria-label", caseGroup.title);

  const heading = document.createElement("div");
  heading.className = "gallery-case-heading";

  const title = document.createElement("h3");
  title.textContent = caseGroup.title;

  const description = document.createElement("p");
  description.textContent = caseGroup.description;

  heading.append(title, description);

  const caseGrid = document.createElement("div");
  caseGrid.className = "gallery-case-grid";

  galleryCards
    .filter((card) => {
      const imagePath = card.querySelector(".gallery-visual img")?.getAttribute("src") || "";
      return imagePath.includes(`/images/${caseGroup.folder}/`);
    })
    .forEach((card) => caseGrid.append(card));

  section.append(heading, caseGrid);
  return section;
});

galleryGrid.classList.remove("gallery-grid");
galleryGrid.classList.add("gallery-sets");
galleryGrid.replaceChildren(...caseSections);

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
