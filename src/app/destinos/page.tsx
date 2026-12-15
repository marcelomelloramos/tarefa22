
import type { Metadata } from "next";
import CardDestino from "../../components/CardDestino";
import { destinos } from "../../data/destinos";
import styles from "./destinos.module.css";

export const metadata: Metadata = {
  title: "Destinos | Rota Mundo",
  description:
    "Conheça os destinos turísticos do portal Rota Mundo."
};

export default function DestinosPage() {
  return (
    <section className={styles.container}>
      <div className={styles.introduction}>
        <span className={styles.tag}>
          EXPLORE O MUNDO
        </span>

        <h1>Nossos Destinos</h1>

        <p>
          Selecionamos lugares especiais para
          inspirar sua próxima aventura.
        </p>
      </div>

      <div className={styles.grid}>
        {destinos.map((destino) => (
          <CardDestino
            key={destino.id}
            destino={destino}
          />
        ))}
      </div>
    </section>
  );
}
