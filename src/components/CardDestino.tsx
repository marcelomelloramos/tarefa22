
import Image from "next/image";
import type { Destino } from "../types/Destino";
import styles from "./CardDestino.module.css";

interface CardDestinoProps {
  destino: Destino;
}

export default function CardDestino({
  destino
}: CardDestinoProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <Image
          src={destino.imagem}
          alt={`Vista turística de ${destino.nome}`}
          fill
          sizes="(max-width: 700px) 100vw, 50vw"
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <span className={styles.country}>
          {destino.pais}
        </span>

        <h2 className={styles.title}>
          {destino.nome}
        </h2>

        <p className={styles.description}>
          {destino.descricao}
        </p>
      </div>
    </article>
  );
}
