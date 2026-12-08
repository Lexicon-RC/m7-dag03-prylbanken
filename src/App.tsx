// Steg 5 · State bor i den komponent som ÄGER datan: favoriterna behövs av både Header och korten,
// så state ligger i App (deras gemensamma parent). Det kallas att "lyfta state".
// UPPGIFT:
//   - const [favoriter, setFavoriter] = useState<number[]>([]);
//   - function hanteraToggle(id: number) { setFavoriter(toggleFavorit(favoriter, id)); }
//   - skicka antalFavoriter={favoriter.length} till Layout
//   - skicka favoriter={favoriter} och onToggleFavorit={hanteraToggle} till Prylar
import Layout from "./components/Layout.tsx";
import Prylar from "./components/Prylar.tsx";
import Card from "./components/Card.tsx";
import { prylar } from "./data/prylar.ts";

export default function App() {
  return (
    <Layout antalFavoriter={0}>
      <Prylar prylar={prylar} favoriter={[]} onToggleFavorit={() => {}} />
      <Card rubrik="Så funkar det">
        <ol>
          <li>Hitta en pryl hos en granne.</li>
          <li>Tryck på Låna.</li>
          <li>Hämta, använd och lämna tillbaka.</li>
        </ol>
      </Card>
    </Layout>
  );
}
