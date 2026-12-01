import "./globals.css";
import "./portfolio.css";

export const metadata = {
  title: "Zola-Zéric WENDEOU — Architecture SI, AMOA & Audit du parc IT",
  description:
    "Portfolio de Zola-Zéric WENDEOU, ingénieur en architecture des systèmes d'information à Cotonou : audit du parc IT, AMOA, cybersécurité et développement web.",
  openGraph: {
    title: "Zola-Zéric WENDEOU — Architecture SI, AMOA & Audit du parc IT",
    description:
      "Audit de parc informatique, cadrage AMOA et développement d'applications web. Cotonou, Bénin.",
    type: "profile",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,600&family=JetBrains+Mono:wght@400;500;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
