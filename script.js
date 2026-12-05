const links = [
  {
    label: "WhatsApp",
    url: "https://wa.me/SEU_NUMERO_COM_DDI",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.7a8 8 0 0 1-11.8 7l-4.2 1.1 1.1-4.1A8 8 0 1 1 20 11.7Z"/><path d="M9 8.5c.2-.5.5-.5.8-.5h.3c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.6c-.2.2-.2.4-.1.6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .3-.1.8-.5 1.2-.4.4-1 .6-1.6.5-1-.1-2.2-.7-3.4-1.7-1-.9-1.8-2.1-2-3.1-.2-.9.1-1.7.4-2.2Z"/></svg>',
  },
  {
    label: "Instagram",
    url: "https://instagram.com/SEU_PERFIL",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.6 6.5h.01"/></svg>',
  },
  {
    label: "Landing page",
    url: "https://SEU_LINK_DA_LANDING_PAGE",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 8.5h17M7 6.5h.01M10 6.5h.01M7 12h10M7 15.5h7"/></svg>',
  },
  {
    label: "Localização",
    url: "https://www.google.com/maps/search/?api=1&query=SEU_ENDERECO",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  },
];

const linkList = document.querySelector("#link-list");
const linkHint = document.querySelector("#link-hint");
const placeholderPattern = /SEU_|#$/i;
document.querySelector("#copyright-year").textContent = String(new Date().getFullYear());

for (const link of links) {
  const isPlaceholder = placeholderPattern.test(link.url);
  const anchor = document.createElement("a");
  anchor.className = "link-button";
  anchor.href = isPlaceholder ? "#" : link.url;
  anchor.setAttribute("aria-label", link.label);

  if (isPlaceholder) {
    anchor.setAttribute("aria-disabled", "true");
    anchor.addEventListener("click", (event) => {
      event.preventDefault();
      linkHint.textContent = "Adicione seus endereços no arquivo script.js para ativar os botões.";
    });
  } else if (!link.url.startsWith("mailto:")) {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }

  const icon = document.createElement("span");
  icon.className = "link-icon";
  icon.innerHTML = link.icon;

  const label = document.createElement("span");
  label.className = "link-label";
  label.textContent = link.label;

  const arrow = document.createElement("span");
  arrow.className = "link-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";

  anchor.append(icon, label, arrow);
  linkList.append(anchor);
}
