// Dark mode : ajoute ou enleve la classe "dark"
let elements = document.querySelectorAll(".theme")

function changerTheme() {
  elements.forEach(function (element) {
    element.classList.toggle("dark")
  })
}

// Burger menu : ajoute ou enleve la classe "ouvert"
let menu = document.getElementById("menu")

function changerMenu() {
  menu.classList.toggle("ouvert")
}
