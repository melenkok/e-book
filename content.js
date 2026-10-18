// Ovdje promijenite sadržaj udžbenika.
const CONTENT = {
  title: "Udžbenik",
  // Prezentacija: slajdovi su slike media/prezentacija/slajd-1.jpg ... slajd-13.jpg
  presentation: {
    file: "media/prezentacija.ppt",
    slides: Array.from({ length: 13 }, (_, i) => `media/prezentacija/slajd-${i + 1}.jpg`)
  },
  // Parovi memorija: kartica s pojmom + kartica sa slikom.
  // Slike stavite u mapu media/ pod navedenim imenom; dok slike ne postoje, prikazuje se emoji.
  pairs: [
    { term: "ZELENO LIŠĆE", image: "media/zeleno-lisce.svg", emoji: "🍃" },
    { term: "ŽUTO LIŠĆE", image: "media/zuto-lisce.png", emoji: "🍂" },
    { term: "CRVENO LIŠĆE", image: "media/crveno-lisce.png", emoji: "🍁" },
    { term: "KIŠA", image: "media/kisa.png", emoji: "🌧️" },
    { term: "VJETAR", image: "media/vjetar.png", emoji: "💨" },
    { term: "MAGLA", image: "media/magla.png", emoji: "🌫️" }
  ]
};
