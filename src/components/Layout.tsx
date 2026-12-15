
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Layout.module.css";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link href="/" className={styles.logo}>
            🌍 Rota Mundo
          </Link>

          <nav
            className={styles.navigation}
            aria-label="Navegação principal"
          >
            <Link href="/">Início</Link>
            <Link href="/destinos">Destinos</Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Rota Mundo</p>
        <p>Projeto acadêmico — EBAC Full Stack</p>
      </footer>
    </div>
  );
}

