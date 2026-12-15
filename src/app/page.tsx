
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <span className={styles.tag}>
          SUA PRÓXIMA AVENTURA COMEÇA AQUI
        </span>

        <h1 className={styles.title}>
          Descubra o mundo com a
          <span> Rota Mundo</span>
        </h1>

        <p className={styles.description}>
          Explore destinos incríveis, conheça novas
          culturas e encontre inspiração para sua
          próxima viagem.
        </p>

        <Link
          href="/destinos"
          className={styles.button}
        >
          Explorar destinos →
        </Link>
      </div>
    </section>
  );
}
