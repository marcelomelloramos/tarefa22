
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Layout from "../components/Layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rota Mundo | Portal de Viagens",
  description:
    "Explore destinos turísticos pelo mundo."
};

export default function RootLayout({
  children
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
