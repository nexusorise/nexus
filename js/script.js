const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const subject = document.getElementById("contactSubject").value;
  const message = document.getElementById("contactMessage").value.trim();
  const note = document.getElementById("formNote");

  if (!name || !email || !message) {
    note.textContent = "Preencha o nome, o e-mail e a mensagem.";
    return;
  }

  const body = `Nome: ${name}\nE-mail de resposta: ${email}\n\nMensagem:\n${message}`;
  const mailto = `mailto:nexusrise03@gmail.com?subject=${encodeURIComponent("[Nexus Rise] " + subject)}&body=${encodeURIComponent(body)}`;

  note.textContent = "A abrir a aplicação de e-mail. Reveja a mensagem e envie-a para concluir o contacto.";
  window.location.href = mailto;
});


// Modal de contacto do SGE.
const sgeModal = document.getElementById("sgeModal");
const openSgeModal = document.getElementById("openSgeModal");
const closeSgeModal = document.getElementById("closeSgeModal");

function openSgeContact() {
  sgeModal.classList.add("open");
  sgeModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.getElementById("sgeName").focus();
}
function closeSgeContact() {
  sgeModal.classList.remove("open");
  sgeModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}
openSgeModal.addEventListener("click", openSgeContact);
closeSgeModal.addEventListener("click", closeSgeContact);
sgeModal.addEventListener("click", (event) => {
  if (event.target === sgeModal) closeSgeContact();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sgeModal.classList.contains("open")) closeSgeContact();
});

document.getElementById("sgeInterestForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("sgeName").value.trim();
  const email = document.getElementById("sgeEmail").value.trim();
  const organization = document.getElementById("sgeOrganization").value.trim();
  const subject = document.getElementById("sgeSubject").value;
  const message = document.getElementById("sgeMessage").value.trim();
  const note = document.getElementById("sgeFormNote");

  if (!name || !email || !message) {
    note.textContent = "Preencha o nome, o e-mail e os detalhes do pedido.";
    return;
  }

  const body = `Nome: ${name}\nE-mail para resposta: ${email}\nEscola/instituição: ${organization || "Não indicada"}\n\nDetalhes do pedido:\n${message}`;
  const mailto = `mailto:nexusrise03@gmail.com?subject=${encodeURIComponent("[SGE] " + subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = "A abrir a aplicação de e-mail. Reveja os dados e envie a mensagem para concluir o contacto.";
  window.location.href = mailto;
});
