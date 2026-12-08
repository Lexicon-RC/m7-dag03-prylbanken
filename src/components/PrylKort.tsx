// Steg 3 · Händelser: kortet får veta om det är favorit och en funktion att anropa vid klick.
// UPPGIFT: Lägg till en favoritknapp under Låna-knappen:
//   <Button variant="sekundar" pressed={favorit} etikett={`Favorit: ${pryl.namn}`} onClick={() => onToggleFavorit(pryl.id)}>
//     {favorit ? "♥" : "♡"}
//   </Button>
import type { Pryl } from "../types.ts";
import { formatPris } from "../utils/format.ts";
import StatusBadge from "./StatusBadge.tsx";
import Button from "./Button.tsx";
import styles from "./PrylKort.module.css";

type PrylKortProps = {
  pryl: Pryl;
  favorit: boolean;
  onToggleFavorit: (id: number) => void; // tar ett id, ger inget tillbaka
};

export default function PrylKort({ pryl, favorit, onToggleFavorit }: PrylKortProps) {
  void favorit;
  void onToggleFavorit;
  return (
    <article className={styles.kort}>
      <div className={styles.bild} aria-hidden="true">
        {pryl.emoji}
      </div>
      <h3>{pryl.namn}</h3>
      <p className={styles.kategori}>{pryl.kategori}</p>
      <p className={styles.agare}>Ägare: {pryl.agare}</p>
      <p className={styles.pris}>{formatPris(pryl.prisPerDag)} per dag</p>
      <StatusBadge ledig={pryl.ledig} />
      <Button disabled={!pryl.ledig}>Låna</Button>
    </article>
  );
}
