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
    label: "LinkedIn",
    url: "https://linkedin.com/in/SEU_PERFIL",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9.5V18M6.5 6.5v.01M10.5 18v-8.5h3v1.3a3 3 0 0 1 5.5 1.7V18M10.5 13a3.5 3.5 0 0 1 7 0"/></svg>',
  },
  {
    label: "E-mail",
    url: "mailto:SEU_EMAIL",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="m4.5 7 7.5 5.5L19.5 7"/></svg>',
  },
];

const linkList = document.querySelector("#link-list");
const linkHint = document.querySelector("#link-hint");
const placeholderPattern = /SEU_|#$/i;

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
