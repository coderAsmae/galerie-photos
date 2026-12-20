"use strict";

const TEXTE_PAR_DEFAUT = "Hover over an image below to display here.";

/* Survol ou focus : affiche l'image et son texte alternatif */
function upDate(previewPic) {
  console.log("upDate appelée");
  console.log("alt :", previewPic.alt);
  console.log("src :", previewPic.src);

  const zone = document.getElementById("image");
  zone.style.backgroundImage = "url('" + previewPic.src + "')";
  zone.style.textShadow = "0 0 6px #000, 0 0 6px #000";
  zone.innerHTML = previewPic.alt;
}

/* Départ de la souris ou perte du focus : état d'origine */
function unDo() {
  console.log("unDo appelée");

  const zone = document.getElementById("image");
  zone.style.backgroundImage = "url('')";
  zone.style.textShadow = "none";
  zone.innerHTML = TEXTE_PAR_DEFAUT;
}

/* Au chargement : rend chaque image accessible au clavier */
function addTabindex() {
  console.log("Page chargée : ajout de tabindex");

  const images = document.querySelectorAll(".preview");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("tabindex ajouté à l'image " + (i + 1));
  }
}
