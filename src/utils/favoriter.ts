// Steg 1 · En ren funktion som aldrig ändrar sin indata.
// UPPGIFT: Returnera en NY array:
//   - finns id redan i favoriter? Ta bort det (tips: filter)
//   - finns det inte? Lägg till det sist (tips: [...favoriter, id])
// Ändra aldrig favoriter direkt (inget push eller splice). Det är en regel i React.
export function toggleFavorit(favoriter: number[], id: number): number[] {
  void id;
  return favoriter;
}
