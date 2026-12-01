import { en, es } from "../../../i18n";
import { definePortfolioCase } from "../types";

const stack = ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"] as const;

export const magentaCase = definePortfolioCase({
  key: "magenta",
  portfolioOrder: 5,
  category: "web",
  cover: "/img/magenta-cover.png",
  coverAlt: {
    es: "Logo de Imprenta Magenta",
    en: "Imprenta Magenta logo",
  },
  actions: [
    {
      href: "https://www.magentauruguay.com/",
      label: {
        es: es.portfolio.magenta.link,
        en: en.portfolio.magenta.link,
      },
    },
  ],
  content: {
    es: {
      title: es.portfolio.magenta.title,
      description: es.portfolio.magenta.desc,
      tags: ["Imprenta", "Next.js"],
      details: {
        summary:
          "Magenta es una imprenta de Paysandú que trabaja con empresas, comercios y emprendimientos desde 2010. Cuando un pedido llegaba por teléfono o WhatsApp, el equipo solía reunir los datos en varios intercambios antes de poder cotizar.",
        stack,
        integrations: [
          "Cloudflare Turnstile para proteger el formulario.",
          "Resend para entregar por correo las solicitudes validadas.",
          "Enlace directo a WhatsApp.",
        ],
        challenges: [
          "Mostrar la variedad del taller y ayudar a cada cliente a explicar qué necesita. Para cotizar una bolsa de papel, por ejemplo, importan la cantidad, las medidas, el papel y la cantidad de tintas.",
        ],
        solution: [
          "Organicé el catálogo por producto, desde packaging y bolsas hasta etiquetas y papelería. El sitio adapta el contenido a celular y escritorio, presenta los servicios de impresión offset, digital y corte con plotter, e incluye testimonios.",
          "En el formulario, el cliente elige el trabajo y recibe preguntas específicas para completar su pedido.",
          "Configuré los metadatos y los datos estructurados para identificar a la imprenta y su ubicación en Paysandú.",
        ],
        impact: [
          "El sitio quedó publicado en el dominio oficial con HTTPS. Se verificó que una solicitud enviada desde el formulario llegó por correo al equipo de Magenta.",
          "Google Search Console aceptó el sitemap de seis páginas.",
        ],
      },
    },
    en: {
      title: en.portfolio.magenta.title,
      description: en.portfolio.magenta.desc,
      tags: ["Print shop", "Next.js"],
      details: {
        summary:
          "Magenta is a print shop in Paysandú, Uruguay, that has served businesses, retailers, and entrepreneurs since 2010. When a request came in by phone or WhatsApp, the team often needed several exchanges to gather the details for a quote.",
        stack,
        integrations: [
          "Cloudflare Turnstile to protect the form.",
          "Resend to deliver validated requests by email.",
          "Direct WhatsApp link.",
        ],
        challenges: [
          "Show the range of work the shop can produce and help customers describe what they need. For a paper bag, for example, the team needs the quantity, dimensions, paper stock, and number of ink colors.",
        ],
        solution: [
          "I organized the catalog by product, from packaging and paper bags to labels and stationery. The mobile and desktop layouts showcase offset and digital printing, plotter cutting, and customer testimonials.",
          "In the quote form, customers choose a job type and get questions tailored to that job.",
          "I set up metadata and structured data to identify the print shop and its location in Paysandú.",
        ],
        impact: [
          "The site went live on its official domain over HTTPS. A test submission confirmed that a quote request from the live form reached Magenta’s team by email.",
          "Google Search Console accepted the six-page sitemap.",
        ],
      },
    },
  },
});
