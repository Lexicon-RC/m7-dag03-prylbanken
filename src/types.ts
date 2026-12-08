// Typer som hela appen delar. Här beskriver vi hur en pryl ser ut.
// Kategori är en "union": värdet MÅSTE vara exakt ett av orden.
export type Kategori = "Verktyg" | "Sport" | "Fest" | "Trädgård" | "Teknik";

// En pryl i Prylbanken.
export type Pryl = {
  id: number; // unikt nummer, används som key i listor
  namn: string;
  kategori: Kategori;
  prisPerDag: number; // kronor per dag
  emoji: string; // bilden på kortet
  ledig: boolean; // true = går att låna just nu
  agare: string; // grannen som äger prylen
};
