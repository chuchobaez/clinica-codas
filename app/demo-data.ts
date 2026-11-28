export const specialties = [
  "Evaluación inicial",
  "Odontología general",
  "Estética dental",
  "Implantes dentales",
  "Microendodoncia",
  "Cirugía bucal",
] as const;

const names = [
  "Lucía Valnera", "Mateo Arvendí", "Elena Cerralba", "Julián Veraluz",
  "Mara Estravén", "Nicolás Belvar", "Tomás Dalver", "Alma Serenal",
  "Bruno Solvier", "Irene Montalba", "León Valdoria", "Clara Verdanel",
  "Nora Villarén", "David Alverna", "Inés Solverde", "Gabriel Serral",
  "Eva Miravén", "Hugo Valmar", "Emilio Orval", "Sara Ventalba",
  "Andrés Salver", "Lina Marentí", "Rafael Mirell", "Vera Celvar",
];

export const roster = names.map((name, index) => ({
  name,
  initials: name.split(" ").map(part => part[0]).join(""),
  specialty: specialties[index % specialties.length],
  photo: `/equipo/persona-${index + 1}.jpg`,
}));
