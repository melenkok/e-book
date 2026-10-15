// Ovdje promijenite sadržaj udžbenika.
const CONTENT = {
  title: "Udžbenik",
  animationCaption: "Loptica pokazuje ponavljanje: vježba, povratna informacija, napredak.",
  slides: [
    { title: "Uvod", text: "Dobrodošli u modul za učenje i savladavanje vještina." },
    { title: "Korak 1: Upoznaj", text: "Pogledaj animaciju i video kako bi razumio/la osnove." },
    { title: "Korak 2: Vježbaj", text: "Ponavljaj vještinu dok ne postane sigurna." },
    { title: "Korak 3: Provjeri", text: "Riješi memori u modulu za provjeru znanja." }
  ],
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
