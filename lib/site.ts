/**
 * Configuração central do site — edite aqui para personalizar contatos,
 * redes sociais e o número de WhatsApp.
 */

export const site = {
  name: "Strapasson",
  tagline: "Casa de Frios",
  city: "Santa Felicidade — Curitiba, PR",

  // Telefone fixo conhecido (Google). Usado nos links tel:.
  phoneDisplay: "(41) 3272-8688",
  phoneE164: "+554132728688",

  /**
   * WhatsApp: o contato conhecido é um telefone FIXO, que normalmente não
   * tem WhatsApp. Troque pelo número real de WhatsApp da loja (formato
   * internacional, só dígitos). Enquanto isso, usamos o fixo como placeholder.
   */
  whatsapp: "554132728688",
  whatsappMessage:
    "Olá! Vim pelo site e gostaria de montar uma tábua de frios. 🧀🍷",

  address: {
    street: "R. Padre Natal Pigato, 29",
    district: "Santa Felicidade",
    cityState: "Curitiba — PR",
    cep: "82320-030",
  },

  hours: [
    { day: "Segunda a Sexta", time: "8h00 — 19h00" },
    { day: "Sábado", time: "8h00 — 19h00" },
    { day: "Domingo", time: "Fechado" },
  ],

  social: {
    instagram: "https://instagram.com/strapassoncuritiba",
    facebook:
      "https://www.facebook.com/search/top?q=Strapasson%20Com%C3%A9rcio%20de%20Frios",
  },

  rating: { score: "4,7", count: "+1.000", followers: "+2,6 mil" },
} as const;

export const mapsEmbed =
  "https://www.google.com/maps?q=R.%20Padre%20Natal%20Pigato%2C%2029%20-%20Santa%20Felicidade%2C%20Curitiba%20-%20PR%2C%2082320-030&output=embed";

export const mapsDirections =
  "https://www.google.com/maps/dir/?api=1&destination=R.+Padre+Natal+Pigato,+29+-+Santa+Felicidade,+Curitiba+-+PR,+82320-030";

/** Monta o link do WhatsApp com mensagem pré-preenchida. */
export function whatsappLink(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const telLink = `tel:${site.phoneE164}`;
