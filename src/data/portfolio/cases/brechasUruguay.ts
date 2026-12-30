import cover from "../../../assets/portfolio/brechas-uruguay/registro.webp";
import { definePortfolioCase } from "../types";

export const brechasUruguayCase = definePortfolioCase({
  key: "brechas_uruguay",
  portfolioOrder: 8,
  category: "systems",
  cover,
  coverAlt: {
    es: "Registro de Brechas Uruguay con el buscador, los filtros y la ficha de Antel TuID abierta.",
    en: "Brechas Uruguay register with search, filters, and the Antel TuID entry open.",
  },
  actions: [
    {
      href: "https://brechas-uruguay.pages.dev/",
      label: { es: "Ver registro", en: "View register" },
    },
    {
      href: "https://github.com/devrodri-com/brechas-uruguay/tree/uruguay/uruguay",
      label: { es: "Ver código en GitHub", en: "View code on GitHub" },
    },
  ],
  content: {
    es: {
      title: "Brechas Uruguay",
      description:
        "Registro público de casos documentados de exposición de datos personales en Uruguay, con fuentes para consultar qué se confirmó y cuál fue el alcance informado.",
      tags: ["Proyecto independiente", "Código abierto"],
      status: "Cobertura inicial",
      role: "Adaptación a Uruguay, desarrollo del registro y del monitor, y curaduría de casos.",
      details: {
        summary:
          "El proyecto nació como una adaptación para Uruguay de Brechas.es, creado por Miguel Ángel Durán (Midudev).",
        stack: ["HTML, CSS y JavaScript", "Python", "Cloudflare Pages"],
        integrations: [
          "Seis canales de consulta, incluidos comunicados del BCU y resoluciones de la URCDP.",
        ],
        challenges: [
          "Los comunicados, resoluciones y noticias que documentan los casos están dispersos y a veces dejan parte del alcance pendiente de confirmación.",
        ],
        solution: [
          "El sitio estático reúne fichas con sus fuentes, buscador, filtros por año y sector, y descarga en CSV.",
          "Un monitor en Python consulta las fuentes a diario y deja las novedades en una cola privada para revisión editorial antes de incorporar un caso.",
        ],
        impact: [
          "La ficha de Antel TuID muestra el acceso confirmado por la empresa y distingue la posible exposición de datos biométricos.",
        ],
      },
    },
    en: {
      title: "Brechas Uruguay",
      description:
        "A public register of documented personal data exposures in Uruguay, with sources that explain what was confirmed and the reported scope of each case.",
      tags: ["Independent project", "Open source"],
      status: "Initial coverage",
      role: "Adaptation for Uruguay, register and monitor development, and case curation.",
      details: {
        summary:
          "The project began as a Uruguayan adaptation of Brechas.es by Miguel Ángel Durán (Midudev).",
        stack: ["HTML, CSS, and JavaScript", "Python", "Cloudflare Pages"],
        integrations: [
          "Six public channels, including Central Bank of Uruguay notices and data protection authority rulings.",
        ],
        challenges: [
          "The notices, rulings, and news reports that document cases are scattered, and some leave part of an incident’s scope pending confirmation.",
        ],
        solution: [
          "The static site brings together sourced case entries, search, year and sector filters, and a CSV download.",
          "A Python monitor checks the sources daily and adds new items to a private queue for editorial review before cases are added.",
        ],
        impact: [
          "The Antel TuID entry shows the access confirmed by the company and identifies the potential exposure of biometric data separately.",
        ],
      },
    },
  },
});
