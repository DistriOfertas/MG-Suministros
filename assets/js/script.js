const whatsappNumber = "573103449553";

const messages = {
  general: "Hola, quiero solicitar una cotización institucional con MG Suministros. Mi nombre es ____. Mi empresa o institución es ____. Estoy ubicado en ____. Quiero cotizar productos de ____.",
  lista: "Hola, quiero enviar una lista de productos para cotización institucional con MG Suministros. Mi nombre es ____. Mi empresa o institución es ____. Estoy ubicado en ____. Mi pedido aproximado es de $____.",
  colegio: "Hola, soy de un colegio o jardín infantil y quiero cotizar productos institucionales con MG Suministros. Necesito información sobre abarrotes, aseo y cafetería.",
  restaurante: "Hola, tengo un restaurante/casino y quiero cotizar productos de abastecimiento institucional con MG Suministros. Me interesa enviar una lista de productos.",
  empresa: "Hola, soy de una empresa y quiero cotizar productos de cafetería, aseo y consumibles con MG Suministros.",
  pasteleria: "Hola, tengo una pastelería/panadería y quiero cotizar productos de repostería y abastecimiento con MG Suministros.",
  institucion: "Hola, represento una institución/fundación/hogar y quiero cotizar productos de abastecimiento con MG Suministros."
};

function makeWhatsAppUrl(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll("[data-wa]").forEach((element) => {
  const key = element.getAttribute("data-wa");
  element.setAttribute("href", makeWhatsAppUrl(messages[key] || messages.general));
  element.setAttribute("target", "_blank");
  element.setAttribute("rel", "noopener noreferrer");
});

const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");

if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", () => {
    mobileNav.classList.toggle("active");
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mobileNav.classList.remove("active"));
  });
}

const form = document.getElementById("quoteForm");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const rawMessage =
      `Hola, quiero solicitar una cotización institucional con MG Suministros.\n\n` +
      `Nombre: ${data.get("nombre")}\n` +
      `Empresa o institución: ${data.get("empresa")}\n` +
      `Tipo de cliente: ${data.get("tipo")}\n` +
      `Zona: ${data.get("zona")}\n` +
      `WhatsApp: ${data.get("whatsapp")}\n` +
      `Productos o mensaje: ${data.get("mensaje") || "Pendiente por enviar lista"}`;

    window.open(makeWhatsAppUrl(rawMessage), "_blank", "noopener,noreferrer");
  });
}
