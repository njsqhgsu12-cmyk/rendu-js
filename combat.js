// Les deux personnages
let joueur1 = {
  nom: "Maximus",
  pv: 100,
  attaque: 20,
  precision: 0.7,
  // Renvoie true si le coup touche
  viser: function () {
    return Math.random() < this.precision
  },
  // Enlève des points de vie à l'adversaire
  attaquer: function (adversaire) {
    adversaire.pv = adversaire.pv - this.attaque
  }
}

let joueur2 = {
  nom: "Spartacus",
  pv: 120,
  attaque: 15,
  precision: 0.8,
  viser: function () {
    return Math.random() < this.precision
  },
  attaquer: function (adversaire) {
    adversaire.pv = adversaire.pv - this.attaque
  }
}

console.log("Début du combat !")

// Le combat continue tant que les deux sont en vie
while (joueur1.pv > 0 && joueur2.pv > 0) {

  // Tour du joueur 1
  if (joueur1.viser()) {
    joueur1.attaquer(joueur2)
    console.log(joueur1.nom + " touche ! PV de " + joueur2.nom + " : " + joueur2.pv)
  } else {
    console.log(joueur1.nom + " rate son attaque")
  }

  // Tour du joueur 2, seulement s'il est encore en vie
  if (joueur2.pv > 0) {
    if (joueur2.viser()) {
      joueur2.attaquer(joueur1)
      console.log(joueur2.nom + " touche ! PV de " + joueur1.nom + " : " + joueur1.pv)
    } else {
      console.log(joueur2.nom + " rate son attaque")
    }
  }
}

// Affiche le vainqueur
if (joueur1.pv > 0) {
  console.log(joueur1.nom + " a gagné !")
} else {
  console.log(joueur2.nom + " a gagné !")
}
